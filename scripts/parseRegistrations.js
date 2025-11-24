const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

const PROJECT_ROOT = path.join(__dirname, '..');
const DATA_DIR = path.join(PROJECT_ROOT, 'data');
const PUBLIC_DATA_DIR = path.join(PROJECT_ROOT, 'public', 'data');

// Ensure data directories exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(PUBLIC_DATA_DIR)) {
  fs.mkdirSync(PUBLIC_DATA_DIR, { recursive: true });
}

/**
 * Find all .xlsx files in project root
 */
function findXLSXFiles() {
  const files = fs.readdirSync(PROJECT_ROOT);
  return files
    .filter(file => file.endsWith('.xlsx') && !file.startsWith('~'))
    .map(file => path.join(PROJECT_ROOT, file));
}

/**
 * Extract location information from property description
 */
function extractLocationFromDescription(description, officeHeader) {
  if (!description || typeof description !== 'string') {
    return null;
  }

  const desc = description.trim();
  if (!desc) return null;

  const upperDesc = desc.toUpperCase();

  // Determine province and general city from the deeds office header
  let province = '';
  let city = '';

  if (officeHeader) {
    const header = officeHeader.toUpperCase();
    if (header.includes('PRETORIA') || header.includes('SILVER LAKES')) {
      province = 'Gauteng';
      city = 'Pretoria';
    } else if (header.includes('JOHANNESBURG') || header.includes('JOBURG') || header.includes('JHB')) {
      province = 'Gauteng';
      city = 'Johannesburg';
    } else if (header.includes('CAPE TOWN') || header.includes('KAAPSTAD')) {
      province = 'Western Cape';
      city = 'Cape Town';
    } else if (header.includes('PAARL')) {
      province = 'Western Cape';
      city = 'Paarl';
    } else if (header.includes('DURBAN')) {
      province = 'KwaZulu-Natal';
      city = 'Durban';
    } else if (header.includes('BLOEMFONTEIN')) {
      province = 'Free State';
      city = 'Bloemfontein';
    } else if (header.includes('PORT ELIZABETH') || header.includes('GQEBERHA')) {
      province = 'Eastern Cape';
      city = 'Port Elizabeth';
    }
  }

  // Also check the description itself for province/city clues
  if (province === '') {
    if (upperDesc.includes('PAARL')) {
      province = 'Western Cape';
      if (city === '' || city === 'Unknown') city = 'Paarl';
    }
  }

  // Common area patterns in property descriptions
  const areaPatterns = [
    /([A-Z][A-Z\s]+?)\s+(?:TOWNSHIP|UITBREIDING|EXTENSION|GARDENS|PARK|HEIGHTS|ESTATE|RIDGE)/,
    /(?:ERF|PORTION|SECTION)\s+\d+\s+([A-Z][A-Z\s]+)/,
  ];

  for (const pattern of areaPatterns) {
    const match = upperDesc.match(pattern);
    if (match && match[1]) {
      const extractedArea = match[1].trim();
      if (extractedArea.length > 3) {  // Avoid very short matches
        city = extractedArea;
        break;
      }
    }
  }

  // Default to Gauteng if province not detected (most properties are in Gauteng/Pretoria area)
  const finalProvince = province || 'Gauteng';

  return {
    address: desc,
    city: city || 'Unknown',
    province: finalProvince,
    date: null,
    year: null,
    erfNumber: '',
    _id: `${desc}_${city}_${finalProvince}`.toLowerCase().replace(/\s+/g, '_').substring(0, 100)
  };
}

/**
 * Parse all XLSX files and merge data
 */
function parseAllXLSXFiles() {
  const xlsxFiles = findXLSXFiles();

  if (xlsxFiles.length === 0) {
    console.warn('⚠️  No .xlsx files found in project root');
    console.log('📝 Creating empty datasets for development...');
    return [];
  }

  console.log(`📊 Found ${xlsxFiles.length} XLSX file(s):`, xlsxFiles.map(f => path.basename(f)));

  const allRows = [];

  xlsxFiles.forEach(filePath => {
    try {
      const workbook = XLSX.readFile(filePath);
      const sheetName = workbook.SheetNames[0]; // Use first sheet
      const worksheet = workbook.Sheets[sheetName];

      // Get data as array of arrays to handle columnar format
      const rawData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

      console.log(`   ✓ ${path.basename(filePath)}: ${rawData.length} rows`);

      if (rawData.length < 2) {
        console.log(`   ⚠ File has insufficient data`);
        return;
      }

      // First row contains deeds office headers
      const headers = rawData[0];

      // Process each column (deeds office)
      headers.forEach((header, colIndex) => {
        if (!header) return;  // Skip empty columns

        const officeHeader = typeof header === 'string' ? header : '';

        // Process each row in this column (starting from row 1, skipping header)
        for (let rowIndex = 1; rowIndex < rawData.length; rowIndex++) {
          const row = rawData[rowIndex];
          if (!row) continue;

          const cellValue = row[colIndex];
          if (!cellValue) continue;  // Skip empty cells

          const normalized = extractLocationFromDescription(cellValue, officeHeader);
          if (normalized) {
            allRows.push(normalized);
          }
        }
      });

      console.log(`   📍 Extracted ${allRows.length} property transfers`);

    } catch (error) {
      console.error(`   ✗ Error reading ${path.basename(filePath)}:`, error.message);
    }
  });

  return allRows;
}

/**
 * Remove duplicate entries based on _id
 */
function removeDuplicates(rows) {
  const seen = new Set();
  return rows.filter(row => {
    if (seen.has(row._id)) {
      return false;
    }
    seen.add(row._id);
    return true;
  });
}

/**
 * Generate statistics from cleaned data
 */
function generateStats(registrations) {
  const stats = {
    totalTransfers: registrations.length,
    propertiesPerProvince: {},
    propertiesPerYear: {},
    propertiesPerCity: {},
    earliestTransferYear: null,
    latestTransferYear: null,
    totalCities: 0,
    totalProvinces: 0
  };

  registrations.forEach(reg => {
    // Count by province
    if (reg.province) {
      stats.propertiesPerProvince[reg.province] = (stats.propertiesPerProvince[reg.province] || 0) + 1;
    }

    // Count by year
    if (reg.year) {
      stats.propertiesPerYear[reg.year] = (stats.propertiesPerYear[reg.year] || 0) + 1;

      // Track earliest/latest year
      if (!stats.earliestTransferYear || reg.year < stats.earliestTransferYear) {
        stats.earliestTransferYear = reg.year;
      }
      if (!stats.latestTransferYear || reg.year > stats.latestTransferYear) {
        stats.latestTransferYear = reg.year;
      }
    }

    // Count by city
    if (reg.city) {
      stats.propertiesPerCity[reg.city] = (stats.propertiesPerCity[reg.city] || 0) + 1;
    }
  });

  stats.totalCities = Object.keys(stats.propertiesPerCity).length;
  stats.totalProvinces = Object.keys(stats.propertiesPerProvince).length;

  return stats;
}

/**
 * Main execution
 */
function main() {
  console.log('🔄 Parsing registration data...\n');

  // Parse all files
  const allRows = parseAllXLSXFiles();

  // Remove duplicates
  const uniqueRows = removeDuplicates(allRows);
  console.log(`\n🧹 Removed ${allRows.length - uniqueRows.length} duplicates`);

  // Clean up _id field before saving
  const registrations = uniqueRows.map(({ _id, ...rest }) => rest);

  // Generate stats
  const stats = generateStats(registrations);

  // Write registrations.json
  const registrationsPath = path.join(DATA_DIR, 'registrations.json');
  fs.writeFileSync(registrationsPath, JSON.stringify(registrations, null, 2));
  console.log(`✅ Saved ${registrations.length} registrations to data/registrations.json`);

  // Write stats.json
  const statsPath = path.join(DATA_DIR, 'stats.json');
  fs.writeFileSync(statsPath, JSON.stringify(stats, null, 2));
  console.log(`✅ Saved statistics to data/stats.json`);

  // Copy to public directory for browser access
  const publicRegistrationsPath = path.join(PUBLIC_DATA_DIR, 'registrations.json');
  const publicStatsPath = path.join(PUBLIC_DATA_DIR, 'stats.json');
  fs.copyFileSync(registrationsPath, publicRegistrationsPath);
  fs.copyFileSync(statsPath, publicStatsPath);
  console.log(`✅ Copied data files to public/data/ for browser access\n`);

  // Display summary
  console.log('📈 Summary:');
  console.log(`   Total Transfers: ${stats.totalTransfers}`);
  console.log(`   Provinces: ${stats.totalProvinces}`);
  console.log(`   Cities: ${stats.totalCities}`);
  if (stats.earliestTransferYear && stats.latestTransferYear) {
    console.log(`   Year Range: ${stats.earliestTransferYear} - ${stats.latestTransferYear}`);
  }
  console.log('');
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = { main };
