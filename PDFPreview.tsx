import { X, Download } from 'lucide-react';
import { Button } from './ui/button';

interface PDFPreviewProps {
  companyName: string;
  companyLocation: string;
  onClose: () => void;
}

interface DataField {
  name: string;
  value: string;
  source: string;
  subfield?: string;
  blockType?: 'standard' | 'enriched' | 'new';
  isHighlighted?: boolean;
  highlightColor?: 'green' | 'violet' | 'red';
  isEnriched?: boolean;
  directorName?: string;
}

// Import the company-specific data from CompanyDataBlocks
const companyIdentificationDataMap: Record<string, DataField[]> = {
  'BIM BIRLESIK MAGAZALAR A.S.': [
    { name: 'provider ID', value: '16658776', source: 'DTB' },
    { name: 'providerName', value: 'DTB', source: 'DTB' },
    { name: 'identifier', value: '1750051846', source: 'DTB' },
    { name: 'identifierType', value: 'TIN', source: 'DTB' },
    { name: 'identifier', value: '334499', source: 'DTB' },
    { name: 'identifierType', value: 'REG', source: 'DTB' },
    { name: 'identifier', value: '619025', source: 'DTB' },
    { name: 'identifierType', value: 'PROV_INT_ID', source: 'DTB' },
    { name: 'name', value: 'BIM BIRLESIK MAGAZALAR A.S.', source: 'DTB' },
    { name: 'fullName', value: 'BIM BIRLESIK MAGAZALAR A.S.', source: 'DTB' },
    { name: 'fullAddress', value: 'ABDURRAHMAN GAZI MAH. EBUBEKIR CAD. NO:73 SANCAKTEPE, 34887 ISTANBUL, TURKEY', source: 'DTB' },
    { name: 'town', value: 'ISTANBUL', source: 'DTB' },
    { name: 'postcode', value: '34887', source: 'DTB' },
    { name: 'country', value: 'TURKEY', source: 'DTB' },
    { name: 'telephone', value: '90-216-564 03 03', source: 'DTB' },
    { name: 'fax', value: '90-216-311 79 78', source: 'DTB' },
    { name: 'email', value: 'ircontact@bim.com.tr', source: 'DTB' },
    { name: 'internet', value: 'www.bim.com.tr', source: 'DTB' },
    { name: 'legalFormCode / legacyCode', value: 'A.S.', source: 'DTB' },
    { name: 'localDescription', value: '—', source: 'DTB' },
    { name: 'size', value: 'Giant', source: 'DTB' },
    { name: 'creationDate', value: '—', source: 'DTB' },
    { name: 'startOfActivityDate', value: '—', source: 'DTB' },
    { name: 'name', value: '—', source: 'DTB' },
    { name: 'type', value: '—', source: 'DTB' },
    { name: 'name', value: '—', source: 'DTB' },
    { name: 'status', value: 'LIVE', source: 'DTB' },
  ],
  'SAMSUNG SDS CO., LTD.': [
    { name: 'provider ID', value: '507', source: 'KED' },
    { name: 'providerName', value: 'KED', source: 'KED' },
    { name: 'identifier', value: '110111-0398556', source: 'KED' },
    { name: 'identifierType', value: 'REG', source: 'KED' },
    { name: 'identifier', value: '110-81-56630', source: 'KED' },
    { name: 'identifierType', value: 'TIN', source: 'KED' },
    { name: 'identifier', value: '988672', source: 'KED' },
    { name: 'identifierType', value: 'OTHE', source: 'KED' },
    { name: 'identifier', value: '6597', source: 'KED' },
    { name: 'identifierType', value: 'PROV_INT_ID', source: 'KED' },
    { name: 'name', value: 'SAMSUNG SDS CO., LTD.', source: 'KED' },
    { name: 'fullName', value: 'SAMSUNG SDS CO., LTD.', source: 'KED' },
    { name: 'fullAddress', value: '125, OLYMPIC-RO 35-GIL, SONGPA-GU, 05510 SEOUL, KOREA', source: 'KED' },
    { name: 'town', value: 'SEOUL', source: 'KED' },
    { name: 'postcode', value: '5510', source: 'KED' },
    { name: 'country', value: 'KOREA, REPUBLIC OF', source: 'KED' },
    { name: 'telephone', value: '02 61556250', source: 'KED' },
    { name: 'fax', value: '—', source: 'KED' },
    { name: 'email', value: 'vxqeblass@www.sds.samsung.co.kr', source: 'KED' },
    { name: 'internet', value: 'www.samsungsds.com', source: 'KED' },
    { name: 'legalFormCode / legacyCode', value: 'LTD / Company limited by shares (주식회사)', source: 'KED' },
    { name: 'localDescription', value: 'Large', source: 'KED' },
    { name: 'size', value: '—', source: 'KED' },
    { name: 'creationDate', value: '—', source: 'KED' },
    { name: 'startOfActivityDate', value: '—', source: 'KED' },
    { name: 'type', value: 'ORIG', source: 'KED' },
    { name: 'name', value: '삼성에스디에스(주)', source: 'KED' },
    { name: 'status', value: 'LIVE', source: 'KED' },
    // Enriched fields
    { name: 'fullName (Director)', value: 'Hwang, Seong-woo', source: 'KED', isEnriched: true },
    { name: 'dateOfBirth', value: '25-08-1962', source: 'KED', isEnriched: true },
    { name: 'nationality', value: 'KR', source: 'KED', isEnriched: true },
    { name: 'startDate', value: '17-03-2021', source: 'KED', isEnriched: true },
    { name: 'active', value: 'Y', source: 'KED', isEnriched: true },
    { name: 'owner', value: 'Y', source: 'KED', isEnriched: true },
    { name: 'address', value: 'Samsung-ro, Gangnam-gu, Seoul 06288, Korea', source: 'KED', isEnriched: true },
  ],
  'BRAEFORGE LIMITED': [
    // Section 1: Company Overview
    { name: 'Company Name', value: 'BRAEFORGE LIMITED', source: 'Creditsafe', section: 'Company Overview' },
    { name: 'Provider', value: 'CREDITSAFE - Group', source: 'Creditsafe', section: 'Company Overview' },
    { name: 'Legal Form', value: 'Private Limited with Share Capital', source: 'Creditsafe', section: 'Company Overview' },
    { name: 'Legal Code', value: 'LTD', source: 'Creditsafe', section: 'Company Overview' },
    { name: 'Legacy Code', value: 'LTD', source: 'Creditsafe', section: 'Company Overview' },
    { name: 'Date of Incorporation', value: '1997-09-22', source: 'Creditsafe', section: 'Company Overview' },
    { name: 'Ownership Type', value: 'Wholly Owned', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', section: 'Company Overview' },
    { name: 'Start of Activity', value: 'Not Available', source: 'Creditsafe', section: 'Company Overview' },
    
    // Section 2: Company Identifiers
    { name: 'GB-0-03437953', value: 'Provider Internal ID', source: 'Creditsafe', section: 'Company Identifiers' },
    { name: '3437953', value: 'Registration Number', source: 'Creditsafe', section: 'Company Identifiers' },
    { name: 'GB003/0/03437953', value: 'Other Identifier', source: 'Creditsafe', section: 'Company Identifiers' },
    { name: 'UK03095500', value: 'Other Identifier', source: 'Creditsafe', section: 'Company Identifiers' },
    
    // Section 3: Registered Address
    { name: 'Full Address', value: '82 ST JOHN STREET, LONDON, EC1M 4JN', source: 'Creditsafe', section: 'Registered Address' },
    { name: 'Address Line 1', value: '82 ST. JOHN STREET', source: 'Creditsafe', section: 'Registered Address' },
    { name: 'Address Line 2', value: 'LONDON', source: 'Creditsafe', section: 'Registered Address' },
    { name: 'Postcode', value: 'EC1M 4JN', source: 'Creditsafe', section: 'Registered Address' },
    { name: 'Area', value: 'LONDON', source: 'Creditsafe', section: 'Registered Address' },
    { name: 'Country Code', value: 'GBR', source: 'Creditsafe', section: 'Registered Address' },
    { name: 'Country', value: 'United Kingdom of Great Britain and Northern Ireland', source: 'Creditsafe', section: 'Registered Address' },
    { name: 'Telephone', value: '2380248000', source: 'Creditsafe', section: 'Registered Address' },
    { name: 'Website', value: 'http://pensworth.co.uk', source: 'Creditsafe', section: 'Registered Address' },
    
    // Section 4: Former Company Names
    { name: 'Previous Name', value: 'BRAEFORGE ENGINEERING LTD', source: 'Creditsafe', section: 'Former Company Names' },
    { name: 'Change Date', value: '2005-04-18', source: 'Creditsafe', section: 'Former Company Names' },
    { name: 'Previous Name', value: 'BRAEFORGE HOLDINGS LIMITED', source: 'Creditsafe', section: 'Former Company Names' },
    { name: 'Change Date', value: '2008-11-22', source: 'Creditsafe', section: 'Former Company Names' },
    
    // Section 5: Company Status and History
    { name: 'Current Company Status', value: 'In Administration (BKPT)', source: 'Creditsafe', section: 'Company Status and History' },
    
    // Section 6: Company Lineage Diagram (will be rendered separately)
  ],
  'BUTALI S.P.A.': [
    { name: 'provider ID', value: '24238612', source: 'CERVED' },
    { name: 'providerName', value: 'CERVED', source: 'CERVED' },
    { name: 'identifier', value: '1305510511', source: 'CERVED' },
    { name: 'identifierType', value: 'TIN', source: 'CERVED' },
    { name: 'identifier', value: 'AR/96957', source: 'CERVED' },
    { name: 'identifierType', value: 'REG', source: 'CERVED' },
    { name: 'name', value: 'BUTALI S.P.A.', source: 'CERVED' },
    { name: 'fullAddress', value: 'LOCALITA\' SAN ZENO 6/E, 52100 AREZZO, ITALY', source: 'CERVED' },
    { name: 'town', value: 'AREZZO', source: 'CERVED' },
    { name: 'postcode', value: '52100', source: 'CERVED' },
    { name: 'country', value: 'ITALY', source: 'CERVED' },
    { name: 'telephone', value: '0575/9511', source: 'CERVED' },
    { name: 'email', value: 'BUTALISPA@PEC.BUTALI.IT', source: 'CERVED' },
    { name: 'internet', value: 'www.butali.it', source: 'CERVED' },
    { name: 'creationDate', value: '20-12-1989', source: 'CERVED' },
    { name: 'status', value: 'LIVE', source: 'CERVED' },
  ],
  'Etude Orlando S.à r.l.': [
    { name: 'provider ID', value: '24283512', source: 'CREDITSAFE' },
    { name: 'providerName', value: 'CREDITSAFE - Group', source: 'CREDITSAFE' },
    { name: 'identifier', value: 'B280203', source: 'CREDITSAFE' },
    { name: 'identifierType', value: 'REG', source: 'CREDITSAFE' },
    { name: 'name', value: 'Etude Orlando S.à r.l.', source: 'CREDITSAFE' },
    { name: 'fullAddress', value: '11 BOULEVARD ROYAL, 2449 LUXEMBOURG', source: 'CREDITSAFE' },
    { name: 'town', value: 'LUXEMBOURG', source: 'CREDITSAFE' },
    { name: 'postcode', value: '2449', source: 'CREDITSAFE' },
    { name: 'country', value: 'LUXEMBOURG', source: 'CREDITSAFE' },
    { name: 'telephone', value: '3522880021', source: 'CREDITSAFE' },
    { name: 'email', value: 'claudio.orlando@barreau.lu', source: 'CREDITSAFE' },
    { name: 'creationDate', value: '07-09-2023', source: 'CREDITSAFE' },
    { name: 'status', value: 'LIVE', source: 'CREDITSAFE' },
  ],
  'BRAEFORGE LIMITED': [
    { name: 'provider', value: '24283512', source: 'Creditsafe' },
    { name: 'providerName', value: 'CREDITSAFE - Group', source: 'Creditsafe' },
    { name: 'name', value: 'BRAEFORGE LIMITED', source: 'Creditsafe' },
    { name: 'internet', value: 'http://pensworth.co.uk', source: 'Creditsafe' },
    { name: 'creationDate', value: '22/09/1997', source: 'Creditsafe' },
    { name: 'startOfActivityDate', value: 'Null', source: 'Creditsafe' },
    { name: 'status', value: 'BKPT', source: 'Creditsafe' },
  ],
  'RENAULT SAS': [
    { name: 'provider ID', value: '24238583', source: 'ELLISPHERE' },
    { name: 'providerName', value: 'ELLISPHERE - GROUP', source: 'ELLISPHERE' },
    { name: 'identifier', value: '780129987', source: 'ELLISPHERE' },
    { name: 'identifierType', value: 'REG', source: 'ELLISPHERE' },
    { name: 'identifier', value: 'FR66780129987', source: 'ELLISPHERE' },
    { name: 'identifierType', value: 'VAT', source: 'ELLISPHERE' },
    { name: 'name', value: 'RENAULT SAS', source: 'ELLISPHERE' },
    { name: 'fullAddress', value: '122–122 B AVENUE DU GENERAL LECLERC, 92100 BOULOGNE-BILLANCOURT, FRANCE', source: 'ELLISPHERE' },
    { name: 'town', value: 'BOULOGNE-BILLANCOURT', source: 'ELLISPHERE' },
    { name: 'postcode', value: '92100', source: 'ELLISPHERE' },
    { name: 'country', value: 'FRANCE', source: 'ELLISPHERE' },
    { name: 'telephone', value: '173101897', source: 'ELLISPHERE' },
    { name: 'internet', value: 'www.renault.fr', source: 'ELLISPHERE' },
    { name: 'creationDate', value: '01-06-1967', source: 'ELLISPHERE' },
    { name: 'startOfActivityDate', value: '01-01-2020', source: 'ELLISPHERE' },
    { name: 'status', value: 'LIVE', source: 'ELLISPHERE' },
    // Enriched fields
    { name: 'SIRET', value: '78012998704037', source: 'ELLISPHERE', isEnriched: true },
    { name: 'SRC', value: '780129987', source: 'ELLISPHERE', isEnriched: true },
    { name: 'IRE', value: 'A10W85D04', source: 'ELLISPHERE', isEnriched: true },
    { name: 'registrationDate', value: '24624', source: 'ELLISPHERE', isEnriched: true },
    { name: 'registryReferenceNumber', value: '2002B00920', source: 'ELLISPHERE', isEnriched: true },
  ]
};

const facilitiesDataMap: Record<string, DataField[]> = {
  'BRAEFORGE LIMITED': [
    { name: 'type', value: 'HQ', source: 'Creditsafe' },
    { name: 'fullAddress', value: '82 ST JOHN STREET, LONDON, EC1M 4JN', source: 'Creditsafe' },
    { name: 'address1', value: '82 ST. JOHN STREET', source: 'Creditsafe' },
    { name: 'town', value: 'LONDON', source: 'Creditsafe' },
    { name: 'postcode', value: 'EC1M 4JN', source: 'Creditsafe' },
    { name: 'area', value: 'LONDON', source: 'Creditsafe' },
    { name: 'code', value: 'GBR', source: 'Creditsafe' },
    { name: 'name', value: 'United Kingdom of Great Britain and Northern Ireland', source: 'Creditsafe' },
    { name: 'telephone', value: '2380248000', source: 'Creditsafe' },
    { name: 'type', value: 'Main Trading Address', source: 'Creditsafe' },
    { name: 'fullAddress', value: '82 St. John Street, LONDON, EC1M 4JN', source: 'Creditsafe' },
    { name: 'code', value: 'GBR', source: 'Creditsafe' },
    { name: 'name', value: 'United Kingdom of Great Britain and Northern Ireland', source: 'Creditsafe' },
    { name: 'telephone', value: '2380248000', source: 'Creditsafe' },
    { name: 'type', value: 'Trading Address', source: 'Creditsafe' },
    { name: 'fullAddress', value: '82 St. John Street, LONDON, EC1M 4JN', source: 'Creditsafe' },
    { name: 'code', value: 'GBR', source: 'Creditsafe' },
    { name: 'name', value: 'United Kingdom of Great Britain and Northern Ireland', source: 'Creditsafe' },
    { name: 'telephone', value: '01725 514330', source: 'Creditsafe' },
  ],
  'BIM BIRLESIK MAGAZALAR A.S.': [
    { name: 'type', value: 'HEAD_OFFICE', source: 'DTB' },
    { name: 'address1', value: 'ABDURRAHMAN GAZI MAH. EBUBEKIR CAD. NO:73', source: 'DTB' },
    { name: 'addressMisc', value: 'SANCAKTEPE', source: 'DTB' },
    { name: 'fullAddress', value: 'ABDURRAHMAN GAZI MAH. EBUBEKIR CAD. NO:73 SANCAKTEPE, 34887 ISTANBUL, TURKEY', source: 'DTB' },
    { name: 'postcode', value: '34887', source: 'DTB' },
    { name: 'area', value: 'ISTANBUL', source: 'DTB' },
    { name: 'town', value: 'ISTANBUL', source: 'DTB' },
    { name: 'atradiusId', value: '223', source: 'DTB' },
    { name: 'code', value: 'TUR', source: 'DTB' },
    { name: 'name', value: 'TURKEY', source: 'DTB' },
    { name: 'telephone', value: '90-216-564 03 03', source: 'DTB' },
    { name: 'fax', value: '90-216-311 79 78', source: 'DTB' },
    { name: 'areaDescription', value: '—', source: 'DTB' },
    { name: 'squareMeters', value: '—', source: 'DTB' },
    { name: 'region', value: 'MARMARA', source: 'DTB' },
    { name: 'status', value: 'Active', source: 'DTB' },
    { name: 'numberOfEmployees', value: '—', source: 'DTB' },
    { name: 'facilityType', value: 'Corporate Office', source: 'DTB' },
  ],
  'SAMSUNG SDS CO., LTD.': [
    // Facility 1
    { name: 'Facility Name', value: 'Facility 1', source: 'KED' },
    { name: 'type', value: 'HQ', source: 'KED' },
    { name: 'fullAddress', value: '125, OLYMPIC-RO 35-GIL, SONGPA-GU|SEOUL|05510|KOREA, REPUBLIC OF', source: 'KED' },
    { name: 'address1', value: '125, OLYMPIC-RO 35-GIL, SONGPA-GU', source: 'KED' },
    { name: 'town', value: 'SEOUL', source: 'KED' },
    { name: 'postcode', value: '05510', source: 'KED' },
    { name: 'region', value: 'Seoul', source: 'KED' },
    { name: 'code', value: 'KOR', source: 'KED' },
    { name: 'name', value: 'KOREA, REPUBLIC OF', source: 'KED' },
    { name: 'atradiusId', value: '118', source: 'KED' },
    { name: 'areaDescription', value: 'Commercial Area', source: 'KED' },
    { name: 'squareMeters', value: '74168', source: 'KED' },
    { name: 'telephone', value: '02 61556250', source: 'KED' },
    { name: 'status', value: 'Active', source: 'KED' },
    // Facility 2
    { name: 'Facility Name', value: 'Facility 2', source: 'KED' },
    { name: 'type', value: 'OVERSEAS_FACTORY', source: 'KED' },
    { name: 'fullAddress', value: '123-GIL, SAMSUNG-RO, GANGNAM-GU|SEOUL|06288|KOREA, REPUBLIC OF', source: 'KED' },
    { name: 'address1', value: '123-GIL, SAMSUNG-RO, GANGNAM-GU', source: 'KED' },
    { name: 'town', value: 'SEOUL', source: 'KED' },
    { name: 'postcode', value: '06288', source: 'KED' },
    { name: 'region', value: 'Seoul', source: 'KED' },
    { name: 'code', value: 'KOR', source: 'KED' },
    { name: 'name', value: 'KOREA, REPUBLIC OF', source: 'KED' },
    { name: 'atradiusId', value: '118', source: 'KED' },
    { name: 'areaDescription', value: 'Industrial Zone', source: 'KED' },
    { name: 'squareMeters', value: '52000', source: 'KED' },
    { name: 'telephone', value: '02 20531234', source: 'KED' },
    { name: 'status', value: 'Active', source: 'KED' },
    { name: 'startDate', value: '17-03-2021', source: 'KED', isEnriched: true },
    // Facility 3
    { name: 'Facility Name', value: 'Facility 3', source: 'KED' },
    { name: 'type', value: 'BRANCH', source: 'KED' },
    { name: 'fullAddress', value: '456, TECH-RO, BUNDANG-GU, SEONGNAM|GYEONGGI|13524|KOREA, REPUBLIC OF', source: 'KED' },
    { name: 'address1', value: '456, TECH-RO, BUNDANG-GU, SEONGNAM', source: 'KED' },
    { name: 'town', value: 'SEONGNAM', source: 'KED' },
    { name: 'postcode', value: '13524', source: 'KED' },
    { name: 'region', value: 'Gyeonggi', source: 'KED' },
    { name: 'code', value: 'KOR', source: 'KED' },
    { name: 'name', value: 'KOREA, REPUBLIC OF', source: 'KED' },
    { name: 'atradiusId', value: '118', source: 'KED' },
    { name: 'areaDescription', value: 'Technology Park', source: 'KED' },
    { name: 'squareMeters', value: '38500', source: 'KED' },
    { name: 'telephone', value: '031 7891234', source: 'KED' },
    { name: 'status', value: 'Active', source: 'KED' },
  ],
  'BUTALI S.P.A.': [
    // Facility 1
    { name: 'Facility Name', value: 'Facility 1', source: 'CERVED' },
    { name: 'Brand Name', value: 'EURONICS', source: 'CERVED', isEnriched: true },
    { name: 'Branch Opening Date', value: '12-03-2001', source: 'CERVED', isEnriched: true },
    { name: 'Activity Description', value: 'COMMERCIO AL MINUTO DI ELETTRODOMESTICI (DAL 3.12.01)', source: 'CERVED', isEnriched: true },
    { name: 'Retail Sales Surface', value: '400', source: 'CERVED', isEnriched: true },
    { name: 'Store Type', value: 'Media struttura di vendita (M)', source: 'CERVED', isEnriched: true },
    { name: 'type', value: 'NEGOZIO', source: 'CERVED' },
    { name: 'address1', value: 'LOC SAN ZENO 1STRADA/D', source: 'CERVED' },
    { name: 'addressMisc', value: '_', source: 'CERVED' },
    { name: 'fullAddress', value: 'LOC SAN ZENO 1STRADA/D||52100|AREZZO|AREZZO|ITALY', source: 'CERVED' },
    { name: 'postcode', value: '52100', source: 'CERVED' },
    { name: 'area', value: 'AREZZO', source: 'CERVED' },
    { name: 'town', value: 'AREZZO', source: 'CERVED' },
    { name: 'atradiusId', value: '108', source: 'CERVED' },
    { name: 'code', value: 'ITA', source: 'CERVED' },
    { name: 'name', value: 'ITALY', source: 'CERVED' },
    { name: 'telephone', value: '_', source: 'CERVED' },
    { name: 'fax', value: '_', source: 'CERVED' },
    { name: 'areaDescription', value: '_', source: 'CERVED' },
    { name: 'squareMeters', value: '_', source: 'CERVED' },
    { name: 'region', value: '_', source: 'CERVED' },
    { name: 'status', value: 'Open', source: 'CERVED' },
    // Facility 2
    { name: 'Facility Name', value: 'Facility 2', source: 'CERVED' },
    { name: 'Brand Name', value: 'EURONICS', source: 'CERVED', isEnriched: true },
    { name: 'Branch Opening Date', value: '12-03-2001', source: 'CERVED', isEnriched: true },
    { name: 'Fax', value: '0575/951619', source: 'CERVED', isEnriched: true },
    { name: 'Secondary Activity', value: 'Minimercati ed altri esercizi non specializzati di alimentari vari / Vendita di generi alimentari confezionati come cialde e capsule di caffè e caramelle (dal 08.12.2015)', source: 'CERVED', isEnriched: true },
    { name: 'Sales Surface', value: '1483', source: 'CERVED', isEnriched: true },
    { name: 'Store Type', value: 'Media struttura di vendita (M)', source: 'CERVED', isEnriched: true },
    { name: 'Activity Start Filing Date', value: '12-08-2015', source: 'CERVED', isEnriched: true },
    { name: 'Branch Filing Start Date', value: '12-08-2015', source: 'CERVED', isEnriched: true },
    { name: 'Event Date', value: '12-08-2015', source: 'CERVED', isEnriched: true },
    { name: 'Event Start Date', value: '12-08-2015', source: 'CERVED', isEnriched: true },
    { name: 'type', value: 'NEGOZIO', source: 'CERVED' },
    { name: 'address1', value: 'VLE AMENDOLA- SETTEPONTI 13/15', source: 'CERVED' },
    { name: 'addressMisc', value: 'LOCALE 30', source: 'CERVED' },
    { name: 'fullAddress', value: 'VLE AMENDOLA- SETTEPONTI 13/15|LOCALE 30|52100|AREZZO|AREZZO|ITALY', source: 'CERVED' },
    { name: 'postcode', value: '52100', source: 'CERVED' },
    { name: 'area', value: 'AREZZO', source: 'CERVED' },
    { name: 'town', value: 'AREZZO', source: 'CERVED' },
    { name: 'atradiusId', value: '108', source: 'CERVED' },
    { name: 'code', value: 'ITA', source: 'CERVED' },
    { name: 'name', value: 'ITALY', source: 'CERVED' },
    { name: 'telephone', value: '_', source: 'CERVED' },
    { name: 'fax', value: '_', source: 'CERVED' },
    { name: 'areaDescription', value: '_', source: 'CERVED' },
    { name: 'squareMeters', value: '_', source: 'CERVED' },
    { name: 'region', value: '_', source: 'CERVED' },
    { name: 'status', value: 'Open', source: 'CERVED' },
    // Facility 3
    { name: 'Facility Name', value: 'Facility 3', source: 'CERVED' },
    { name: 'type', value: 'DEPOSITO', source: 'CERVED' },
    { name: 'address1', value: 'LOC SAN ZENO, STRADA E 6', source: 'CERVED' },
    { name: 'addressMisc', value: '_', source: 'CERVED' },
    { name: 'fullAddress', value: 'LOC SAN ZENO, STRADA E 6||52100|AREZZO|AREZZO|ITALY', source: 'CERVED' },
    { name: 'postcode', value: '52100', source: 'CERVED' },
    { name: 'area', value: 'AREZZO', source: 'CERVED' },
    { name: 'town', value: 'AREZZO', source: 'CERVED' },
    { name: 'atradiusId', value: '108', source: 'CERVED' },
    { name: 'code', value: 'ITA', source: 'CERVED' },
    { name: 'name', value: 'ITALY', source: 'CERVED' },
    { name: 'telephone', value: '_', source: 'CERVED' },
    { name: 'fax', value: '_', source: 'CERVED' },
    { name: 'areaDescription', value: '_', source: 'CERVED' },
    { name: 'squareMeters', value: '_', source: 'CERVED' },
    { name: 'region', value: '_', source: 'CERVED' },
    { name: 'status', value: 'Open', source: 'CERVED' },
    // Facility 4
    { name: 'Facility Name', value: 'Facility 4', source: 'CERVED' },
    { name: 'type', value: 'NEGOZIO', source: 'CERVED' },
    { name: 'address1', value: 'VIA RIGNANO 10/9', source: 'CERVED' },
    { name: 'addressMisc', value: '_', source: 'CERVED' },
    { name: 'fullAddress', value: 'VIA RIGNANO 10/9||52011|BIBBIENA|AREZZO|ITALY', source: 'CERVED' },
    { name: 'postcode', value: '52011', source: 'CERVED' },
    { name: 'area', value: 'AREZZO', source: 'CERVED' },
    { name: 'town', value: 'BIBBIENA', source: 'CERVED' },
    { name: 'atradiusId', value: '108', source: 'CERVED' },
    { name: 'code', value: 'ITA', source: 'CERVED' },
    { name: 'name', value: 'ITALY', source: 'CERVED' },
    { name: 'telephone', value: '_', source: 'CERVED' },
    { name: 'fax', value: '_', source: 'CERVED' },
    { name: 'areaDescription', value: '_', source: 'CERVED' },
    { name: 'squareMeters', value: '_', source: 'CERVED' },
    { name: 'region', value: '_', source: 'CERVED' },
    { name: 'status', value: 'Open', source: 'CERVED' },
    // Facility 5
    { name: 'Facility Name', value: 'Facility 5', source: 'CERVED' },
    { name: 'type', value: 'NEGOZIO', source: 'CERVED' },
    { name: 'address1', value: 'VIA MECENATE 2/E', source: 'CERVED' },
    { name: 'addressMisc', value: '_', source: 'CERVED' },
    { name: 'fullAddress', value: 'VIA MECENATE 2/E||52100|AREZZO|AREZZO|ITALY', source: 'CERVED' },
    { name: 'postcode', value: '52100', source: 'CERVED' },
    { name: 'area', value: 'AREZZO', source: 'CERVED' },
    { name: 'town', value: 'AREZZO', source: 'CERVED' },
    { name: 'atradiusId', value: '108', source: 'CERVED' },
    { name: 'code', value: 'ITA', source: 'CERVED' },
    { name: 'name', value: 'ITALY', source: 'CERVED' },
    { name: 'telephone', value: '_', source: 'CERVED' },
    { name: 'fax', value: '_', source: 'CERVED' },
    { name: 'areaDescription', value: '_', source: 'CERVED' },
    { name: 'squareMeters', value: '_', source: 'CERVED' },
    { name: 'region', value: '_', source: 'CERVED' },
    { name: 'status', value: 'Open', source: 'CERVED' },
    // Facility 6
    { name: 'Facility Name', value: 'Facility 6', source: 'CERVED' },
    { name: 'type', value: 'DEPOSITO', source: 'CERVED' },
    { name: 'address1', value: 'LOC SAN ZENO-STRADA E 18', source: 'CERVED' },
    { name: 'addressMisc', value: '_', source: 'CERVED' },
    { name: 'fullAddress', value: 'LOC SAN ZENO-STRADA E 18||52100|AREZZO|AREZZO|ITALY', source: 'CERVED' },
    { name: 'postcode', value: '52100', source: 'CERVED' },
    { name: 'area', value: 'AREZZO', source: 'CERVED' },
    { name: 'town', value: 'AREZZO', source: 'CERVED' },
    { name: 'atradiusId', value: '108', source: 'CERVED' },
    { name: 'code', value: 'ITA', source: 'CERVED' },
    { name: 'name', value: 'ITALY', source: 'CERVED' },
    { name: 'telephone', value: '_', source: 'CERVED' },
    { name: 'fax', value: '_', source: 'CERVED' },
    { name: 'areaDescription', value: '_', source: 'CERVED' },
    { name: 'squareMeters', value: '_', source: 'CERVED' },
    { name: 'region', value: '_', source: 'CERVED' },
    { name: 'status', value: 'Open', source: 'CERVED' },
    // Facility 7
    { name: 'Facility Name', value: 'Facility 7', source: 'CERVED' },
    { name: 'type', value: 'MAGAZZINO', source: 'CERVED' },
    { name: 'address1', value: 'LOC CASE NUOVE DI CECILIANO 166/2', source: 'CERVED' },
    { name: 'addressMisc', value: '_', source: 'CERVED' },
    { name: 'fullAddress', value: 'LOC CASE NUOVE DI CECILIANO 166/2||52100|AREZZO|AREZZO|ITALY', source: 'CERVED' },
    { name: 'postcode', value: '52100', source: 'CERVED' },
    { name: 'area', value: 'AREZZO', source: 'CERVED' },
    { name: 'town', value: 'AREZZO', source: 'CERVED' },
    { name: 'atradiusId', value: '108', source: 'CERVED' },
    { name: 'code', value: 'ITA', source: 'CERVED' },
    { name: 'name', value: 'ITALY', source: 'CERVED' },
    { name: 'telephone', value: '_', source: 'CERVED' },
    { name: 'fax', value: '_', source: 'CERVED' },
    { name: 'areaDescription', value: '_', source: 'CERVED' },
    { name: 'squareMeters', value: '_', source: 'CERVED' },
    { name: 'region', value: '_', source: 'CERVED' },
    { name: 'status', value: 'Open', source: 'CERVED' },
    // Facility 8
    { name: 'Facility Name', value: 'Facility 8', source: 'CERVED' },
    { name: 'type', value: 'NEGOZIO', source: 'CERVED' },
    { name: 'address1', value: 'VLE GENERALE LUIGI CADORNA', source: 'CERVED' },
    { name: 'addressMisc', value: '_', source: 'CERVED' },
    { name: 'fullAddress', value: 'VLE GENERALE LUIGI CADORNA||52025|MONTEVARCHI|AREZZO|ITALY', source: 'CERVED' },
    { name: 'postcode', value: '52025', source: 'CERVED' },
    { name: 'area', value: 'AREZZO', source: 'CERVED' },
    { name: 'town', value: 'MONTEVARCHI', source: 'CERVED' },
    { name: 'atradiusId', value: '108', source: 'CERVED' },
    { name: 'code', value: 'ITA', source: 'CERVED' },
    { name: 'name', value: 'ITALY', source: 'CERVED' },
    { name: 'telephone', value: '_', source: 'CERVED' },
    { name: 'fax', value: '_', source: 'CERVED' },
    { name: 'areaDescription', value: '_', source: 'CERVED' },
    { name: 'squareMeters', value: '_', source: 'CERVED' },
    { name: 'region', value: '_', source: 'CERVED' },
    { name: 'status', value: 'Open', source: 'CERVED' },
    // Facility 9
    { name: 'Facility Name', value: 'Facility 9', source: 'CERVED' },
    { name: 'type', value: 'DEPOSITO', source: 'CERVED' },
    { name: 'address1', value: 'VIA ARETINA NORD 163', source: 'CERVED' },
    { name: 'addressMisc', value: '_', source: 'CERVED' },
    { name: 'fullAddress', value: 'VIA ARETINA NORD 163||52041|CIVITELLA IN VAL DI CHIANA|AREZZO|ITALY', source: 'CERVED' },
    { name: 'postcode', value: '52041', source: 'CERVED' },
    { name: 'area', value: 'AREZZO', source: 'CERVED' },
    { name: 'town', value: 'CIVITELLA IN VAL DI CHIANA', source: 'CERVED' },
    { name: 'atradiusId', value: '108', source: 'CERVED' },
    { name: 'code', value: 'ITA', source: 'CERVED' },
    { name: 'name', value: 'ITALY', source: 'CERVED' },
    { name: 'telephone', value: '_', source: 'CERVED' },
    { name: 'fax', value: '_', source: 'CERVED' },
    { name: 'areaDescription', value: '_', source: 'CERVED' },
    { name: 'squareMeters', value: '_', source: 'CERVED' },
    { name: 'region', value: '_', source: 'CERVED' },
    { name: 'status', value: 'Open', source: 'CERVED' },
    // Facility 10
    { name: 'Facility Name', value: 'Facility 10', source: 'CERVED' },
    { name: 'type', value: 'NEGOZIO', source: 'CERVED' },
    { name: 'address1', value: 'VIA SENESE ARETINA 201', source: 'CERVED' },
    { name: 'addressMisc', value: '_', source: 'CERVED' },
    { name: 'fullAddress', value: 'VIA SENESE ARETINA 201||52037|SANSEPOLCRO|AREZZO|ITALY', source: 'CERVED' },
    { name: 'postcode', value: '52037', source: 'CERVED' },
    { name: 'area', value: 'AREZZO', source: 'CERVED' },
    { name: 'town', value: 'SANSEPOLCRO', source: 'CERVED' },
    { name: 'atradiusId', value: '108', source: 'CERVED' },
    { name: 'code', value: 'ITA', source: 'CERVED' },
    { name: 'name', value: 'ITALY', source: 'CERVED' },
    { name: 'telephone', value: '_', source: 'CERVED' },
    { name: 'fax', value: '_', source: 'CERVED' },
    { name: 'areaDescription', value: '_', source: 'CERVED' },
    { name: 'squareMeters', value: '_', source: 'CERVED' },
    { name: 'region', value: '_', source: 'CERVED' },
    { name: 'status', value: 'Open', source: 'CERVED' },
  ],
  'Etude Orlando S.à r.l.': [
    { name: 'Total Facilities', value: '1', source: 'CREDITSAFE' },
    { name: 'Facility Type', value: 'Office', source: 'CREDITSAFE' },
    { name: 'Location', value: 'Luxembourg', source: 'CREDITSAFE' },
  ],
  'RENAULT SAS': [
    // Main
    { name: 'Facility Name', value: 'Main', source: 'ELLISPHERE' },
    { name: 'Trade Name', value: 'RENAULT SAS', source: 'ELLISPHERE', isEnriched: true },
    { name: 'ElliEstab ID', value: 'A10W85D0400137', source: 'ELLISPHERE', isEnriched: true },
    { name: 'Registration Authority Name', value: 'Nanterre', source: 'ELLISPHERE', isEnriched: true },
    { name: 'Registration Date', value: '01-07-2017', source: 'ELLISPHERE', isEnriched: true },
    { name: 'Primary Activity Code', value: '2910Z', source: 'ELLISPHERE', isEnriched: true },
    { name: 'Primary Activity Description', value: 'Manufacture of motor vehicles', source: 'ELLISPHERE', isEnriched: true },
    { name: 'Phone', value: '173101897', source: 'ELLISPHERE', isEnriched: true },
    { name: 'Number of Employees', value: '100', source: 'ELLISPHERE', isEnriched: true },
    // Branch 1
    { name: 'Facility Name', value: 'Branch 1', source: 'ELLISPHERE' },
    { name: 'Trade Name', value: 'RENAULT SAS', source: 'ELLISPHERE', isEnriched: true },
    { name: 'ElliEstab ID', value: 'A10W85D0400129', source: 'ELLISPHERE', isEnriched: true },
    { name: 'Registration Authority Name', value: 'Aix-en-Provence', source: 'ELLISPHERE', isEnriched: true },
    { name: 'Registration Date', value: '08-11-2007', source: 'ELLISPHERE', isEnriched: true },
    { name: 'Primary Activity Code', value: '8559A', source: 'ELLISPHERE', isEnriched: true },
    { name: 'Primary Activity Description', value: "Adults' in-service training", source: 'ELLISPHERE', isEnriched: true },
    { name: 'Phone', value: '176837150', source: 'ELLISPHERE', isEnriched: true },
    { name: 'Number of Employees', value: '6', source: 'ELLISPHERE', isEnriched: true },
    // Branch 2
    { name: 'Facility Name', value: 'Branch 2', source: 'ELLISPHERE' },
    { name: 'Trade Name', value: 'RENAULT', source: 'ELLISPHERE', isEnriched: true },
    { name: 'ElliEstab ID', value: 'A10W85D0400103', source: 'ELLISPHERE', isEnriched: true },
    { name: 'Registration Authority Name', value: 'Evreux', source: 'ELLISPHERE', isEnriched: true },
    { name: 'Registration Date', value: '11-01-1982', source: 'ELLISPHERE', isEnriched: true },
    { name: 'Primary Activity Code', value: '7120B', source: 'ELLISPHERE', isEnriched: true },
    { name: 'Primary Activity Description', value: 'Analyses, essays and technical inspections', source: 'ELLISPHERE', isEnriched: true },
    { name: 'Phone', value: '176823520', source: 'ELLISPHERE', isEnriched: true },
    { name: 'Number of Employees', value: '250', source: 'ELLISPHERE', isEnriched: true },
    // Facility 1
    { name: 'Facility Name', value: 'Facility 1', source: 'ELLISPHERE' },
    { name: 'type', value: 'HQ', source: 'ELLISPHERE' },
    { name: 'address1', value: '122 - 122 B AVENUE DU GENERAL LECLERC', source: 'ELLISPHERE' },
    { name: 'addressMisc', value: '_', source: 'ELLISPHERE' },
    { name: 'area', value: 'HAUTS-DE-SEINE', source: 'ELLISPHERE' },
    { name: 'atradiusId', value: '134336609', source: 'ELLISPHERE' },
    { name: 'fullAddress', value: '122 - 122 B AVENUE DU GENERAL LECLERC||92100|BOULOGNE BILLANCOURT|HAUTS-DE-SEINE|ÎLE-DE-FRANCE|FRANCE', source: 'ELLISPHERE' },
    { name: 'postcode', value: '92100', source: 'ELLISPHERE' },
    { name: 'region', value: 'ÎLE-DE-FRANCE', source: 'ELLISPHERE' },
    { name: 'atradiusId', value: '134219089', source: 'ELLISPHERE' },
    { name: 'town', value: 'BOULOGNE BILLANCOURT', source: 'ELLISPHERE' },
    { name: 'telephone', value: 'TRUE', source: 'ELLISPHERE' },
    { name: 'code', value: 'FRA', source: 'ELLISPHERE' },
    { name: 'name', value: 'FRANCE', source: 'ELLISPHERE' },
    { name: 'status', value: 'OPEN', source: 'ELLISPHERE' },
    { name: 'fax', value: '_', source: 'ELLISPHERE' },
    { name: 'areaDescription', value: '_', source: 'ELLISPHERE' },
    { name: 'squareMeters', value: '_', source: 'ELLISPHERE' },
    // Facility 2
    { name: 'Facility Name', value: 'Facility 2', source: 'ELLISPHERE' },
    { name: 'type', value: 'BRANCH', source: 'ELLISPHERE' },
    { name: 'address1', value: 'ZAC LA MALLE', source: 'ELLISPHERE' },
    { name: 'addressMisc', value: '_', source: 'ELLISPHERE' },
    { name: 'area', value: 'BOUCHES-DU-RHÔNE', source: 'ELLISPHERE' },
    { name: 'atradiusId', value: '134336609', source: 'ELLISPHERE' },
    { name: 'fullAddress', value: "ZAC LA MALLE||13320|BOUC-BEL-AIR|BOUCHES-DU-RHÔNE|PROVENCE-ALPES-CÔTE D'AZUR|FRANCE", source: 'ELLISPHERE' },
    { name: 'postcode', value: '13320', source: 'ELLISPHERE' },
    { name: 'region', value: "PROVENCE-ALPES-CÔTE D'AZUR", source: 'ELLISPHERE' },
    { name: 'atradiusId', value: '134219089', source: 'ELLISPHERE' },
    { name: 'town', value: 'BOUC-BEL-AIR', source: 'ELLISPHERE' },
    { name: 'telephone', value: 'TRUE', source: 'ELLISPHERE' },
    { name: 'code', value: 'FRA', source: 'ELLISPHERE' },
    { name: 'name', value: 'FRANCE', source: 'ELLISPHERE' },
    { name: 'status', value: 'OPEN', source: 'ELLISPHERE' },
    { name: 'fax', value: '_', source: 'ELLISPHERE' },
    { name: 'areaDescription', value: '_', source: 'ELLISPHERE' },
    { name: 'squareMeters', value: '_', source: 'ELLISPHERE' },
    // Facility 3
    { name: 'Facility Name', value: 'Facility 3', source: 'ELLISPHERE' },
    { name: 'type', value: 'BRANCH', source: 'ELLISPHERE' },
    { name: 'address1', value: '46 RUE DES MOTTES AUBEVOYE', source: 'ELLISPHERE' },
    { name: 'addressMisc', value: '_', source: 'ELLISPHERE' },
    { name: 'area', value: 'EURE', source: 'ELLISPHERE' },
    { name: 'atradiusId', value: '134336609', source: 'ELLISPHERE' },
    { name: 'fullAddress', value: "46 RUE DES MOTTES AUBEVOYE||27940|LE VAL D'HAZEY|EURE|NORMANDIE|FRANCE", source: 'ELLISPHERE' },
    { name: 'postcode', value: '27940', source: 'ELLISPHERE' },
    { name: 'region', value: 'NORMANDIE', source: 'ELLISPHERE' },
    { name: 'atradiusId', value: '134219089', source: 'ELLISPHERE' },
    { name: 'town', value: "LE VAL D'HAZEY", source: 'ELLISPHERE' },
    { name: 'telephone', value: 'TRUE', source: 'ELLISPHERE' },
    { name: 'code', value: 'FRA', source: 'ELLISPHERE' },
    { name: 'name', value: 'FRANCE', source: 'ELLISPHERE' },
    { name: 'status', value: 'OPEN', source: 'ELLISPHERE' },
    { name: 'fax', value: '_', source: 'ELLISPHERE' },
    { name: 'areaDescription', value: '_', source: 'ELLISPHERE' },
    { name: 'squareMeters', value: '_', source: 'ELLISPHERE' },
    // Facility 4
    { name: 'Facility Name', value: 'Facility 4', source: 'ELLISPHERE' },
    { name: 'type', value: 'BRANCH', source: 'ELLISPHERE' },
    { name: 'address1', value: 'AVENUE DE CANTERANNE', source: 'ELLISPHERE' },
    { name: 'addressMisc', value: '_', source: 'ELLISPHERE' },
    { name: 'area', value: 'GIRONDE', source: 'ELLISPHERE' },
    { name: 'atradiusId', value: '134336609', source: 'ELLISPHERE' },
    { name: 'fullAddress', value: 'AVENUE DE CANTERANNE||33600|PESSAC|GIRONDE|NOUVELLE AQUITAINE|FRANCE', source: 'ELLISPHERE' },
    { name: 'postcode', value: '33600', source: 'ELLISPHERE' },
    { name: 'region', value: 'NOUVELLE AQUITAINE', source: 'ELLISPHERE' },
    { name: 'atradiusId', value: '134219089', source: 'ELLISPHERE' },
    { name: 'town', value: 'PESSAC', source: 'ELLISPHERE' },
    { name: 'telephone', value: 'TRUE', source: 'ELLISPHERE' },
    { name: 'code', value: 'FRA', source: 'ELLISPHERE' },
    { name: 'name', value: 'FRANCE', source: 'ELLISPHERE' },
    { name: 'status', value: 'OPEN', source: 'ELLISPHERE' },
    { name: 'fax', value: '_', source: 'ELLISPHERE' },
    { name: 'areaDescription', value: '_', source: 'ELLISPHERE' },
    { name: 'squareMeters', value: '_', source: 'ELLISPHERE' },
    // Facility 5
    { name: 'Facility Name', value: 'Facility 5', source: 'ELLISPHERE' },
    { name: 'type', value: 'BRANCH', source: 'ELLISPHERE' },
    { name: 'address1', value: 'BP 4179 107 AVENUE HENRI FREVILLE', source: 'ELLISPHERE' },
    { name: 'addressMisc', value: '_', source: 'ELLISPHERE' },
    { name: 'area', value: 'ILLE-ET-VILAINE', source: 'ELLISPHERE' },
    { name: 'atradiusId', value: '134336609', source: 'ELLISPHERE' },
    { name: 'fullAddress', value: 'BP 4179 107 AVENUE HENRI FREVILLE||35041|RENNES CEDEX 02|ILLE-ET-VILAINE|BRETAGNE|FRANCE', source: 'ELLISPHERE' },
    { name: 'postcode', value: '35041', source: 'ELLISPHERE' },
    { name: 'region', value: 'BRETAGNE', source: 'ELLISPHERE' },
    { name: 'atradiusId', value: '134219089', source: 'ELLISPHERE' },
    { name: 'town', value: 'RENNES CEDEX 02', source: 'ELLISPHERE' },
    { name: 'telephone', value: 'TRUE', source: 'ELLISPHERE' },
    { name: 'code', value: 'FRA', source: 'ELLISPHERE' },
    { name: 'name', value: 'FRANCE', source: 'ELLISPHERE' },
    { name: 'status', value: 'OPEN', source: 'ELLISPHERE' },
    { name: 'fax', value: '_', source: 'ELLISPHERE' },
    { name: 'areaDescription', value: '_', source: 'ELLISPHERE' },
    { name: 'squareMeters', value: '_', source: 'ELLISPHERE' },
    // Facility 6
    { name: 'Facility Name', value: 'Facility 6', source: 'ELLISPHERE' },
    { name: 'type', value: 'BRANCH', source: 'ELLISPHERE' },
    { name: 'address1', value: 'ZAC LES TOUCHES', source: 'ELLISPHERE' },
    { name: 'addressMisc', value: '_', source: 'ELLISPHERE' },
    { name: 'area', value: 'ILLE-ET-VILAINE', source: 'ELLISPHERE' },
    { name: 'atradiusId', value: '134336609', source: 'ELLISPHERE' },
    { name: 'fullAddress', value: 'ZAC LES TOUCHES||35740|PACE|ILLE-ET-VILAINE|BRETAGNE|FRANCE', source: 'ELLISPHERE' },
    { name: 'postcode', value: '35740', source: 'ELLISPHERE' },
    { name: 'region', value: 'BRETAGNE', source: 'ELLISPHERE' },
    { name: 'atradiusId', value: '134219089', source: 'ELLISPHERE' },
    { name: 'town', value: 'PACE', source: 'ELLISPHERE' },
    { name: 'telephone', value: 'TRUE', source: 'ELLISPHERE' },
    { name: 'code', value: 'FRA', source: 'ELLISPHERE' },
    { name: 'name', value: 'FRANCE', source: 'ELLISPHERE' },
    { name: 'status', value: 'OPEN', source: 'ELLISPHERE' },
    { name: 'fax', value: '_', source: 'ELLISPHERE' },
    { name: 'areaDescription', value: '_', source: 'ELLISPHERE' },
    { name: 'squareMeters', value: '_', source: 'ELLISPHERE' },
    // Facility 7
    { name: 'Facility Name', value: 'Facility 7', source: 'ELLISPHERE' },
    { name: 'type', value: 'BRANCH', source: 'ELLISPHERE' },
    { name: 'address1', value: "ZI DE TREILS - LE PASSAGE D'AGEN CHEMIN DE MALAKOFF", source: 'ELLISPHERE' },
    { name: 'addressMisc', value: '_', source: 'ELLISPHERE' },
    { name: 'area', value: 'LOT-ET-GARONNE', source: 'ELLISPHERE' },
    { name: 'atradiusId', value: '134336609', source: 'ELLISPHERE' },
    { name: 'fullAddress', value: "ZI DE TREILS - LE PASSAGE D'AGEN CHEMIN DE MALAKOFF||47520|LE PASSAGE|LOT-ET-GARONNE|NOUVELLE AQUITAINE|FRANCE", source: 'ELLISPHERE' },
    { name: 'postcode', value: '47520', source: 'ELLISPHERE' },
    { name: 'region', value: 'NOUVELLE AQUITAINE', source: 'ELLISPHERE' },
    { name: 'atradiusId', value: '134219089', source: 'ELLISPHERE' },
    { name: 'town', value: 'LE PASSAGE', source: 'ELLISPHERE' },
    { name: 'telephone', value: 'TRUE', source: 'ELLISPHERE' },
    { name: 'code', value: 'FRA', source: 'ELLISPHERE' },
    { name: 'name', value: 'FRANCE', source: 'ELLISPHERE' },
    { name: 'status', value: 'OPEN', source: 'ELLISPHERE' },
    { name: 'fax', value: '_', source: 'ELLISPHERE' },
    { name: 'areaDescription', value: '_', source: 'ELLISPHERE' },
    { name: 'squareMeters', value: '_', source: 'ELLISPHERE' },
    // Facility 8
    { name: 'Facility Name', value: 'Facility 8', source: 'ELLISPHERE' },
    { name: 'type', value: 'BRANCH', source: 'ELLISPHERE' },
    { name: 'address1', value: '2 - 6 AVENUE DE LA RESISTANCE', source: 'ELLISPHERE' },
    { name: 'addressMisc', value: '_', source: 'ELLISPHERE' },
    { name: 'area', value: 'MEURTHE-ET-MOSELLE', source: 'ELLISPHERE' },
    { name: 'atradiusId', value: '134336609', source: 'ELLISPHERE' },
    { name: 'fullAddress', value: '2 - 6 AVENUE DE LA RESISTANCE||54520|LAXOU|MEURTHE-ET-MOSELLE|GRAND EST|FRANCE', source: 'ELLISPHERE' },
    { name: 'postcode', value: '54520', source: 'ELLISPHERE' },
    { name: 'region', value: 'GRAND EST', source: 'ELLISPHERE' },
    { name: 'atradiusId', value: '134219089', source: 'ELLISPHERE' },
    { name: 'town', value: 'LAXOU', source: 'ELLISPHERE' },
    { name: 'telephone', value: 'TRUE', source: 'ELLISPHERE' },
    { name: 'code', value: 'FRA', source: 'ELLISPHERE' },
    { name: 'name', value: 'FRANCE', source: 'ELLISPHERE' },
    { name: 'status', value: 'OPEN', source: 'ELLISPHERE' },
    { name: 'fax', value: '_', source: 'ELLISPHERE' },
    { name: 'areaDescription', value: '_', source: 'ELLISPHERE' },
    { name: 'squareMeters', value: '_', source: 'ELLISPHERE' },
  ]
};

const economicActivitiesDataMap: Record<string, DataField[]> = {
  'BIM BIRLESIK MAGAZALAR A.S.': [
    { name: 'Industry Classification 1', value: 'NACE1_1', source: 'DTB' },
    { name: 'Industry Classification 2', value: 'NACE2', source: 'DTB' },
    { name: 'Corporate Purpose', value: '—', source: 'DTB' },
    { name: 'Activity Description', value: 'Administration of hard discount stores in food and basic consumer goods at the lowest possible price and at extremely low cost. The subject has 12.046 stores and 75 regional directorates as of 30.09.2023.', source: 'DTB' },
    { name: 'investments', value: 'The company invested in 5.9 Billion TRY on a consolidated basis in the first 9 months of 2023', source: 'DTB', isEnriched: true },
  ],
  'BRAEFORGE LIMITED': [
    { name: 'activityCode', value: '46330', source: 'Creditsafe' },
    { name: 'classificationType', value: 'SIC2007', source: 'Creditsafe' },
    { name: 'type', value: 'PRMY', source: 'Creditsafe' },
    { name: 'description', value: 'Wholesale of dairy products, eggs and edible oils and fats.', source: 'Creditsafe', isEnriched: true },
    { name: 'activityCode', value: '4633', source: 'Creditsafe' },
    { name: 'classificationType', value: 'NACE2', source: 'Creditsafe' },
    { name: 'type', value: 'PRMY', source: 'Creditsafe' },
  ],
  'BRAEFORGE LIMITED - Other Relevant Assets': [
    { name: 'COUNT OF PROPERTIES', value: '12', source: 'Creditsafe' },
  ],
  'BRAEFORGE LIMITED - Share Capital': [
    { name: 'numberOfShares', value: '504050', source: 'Creditsafe' },
    { name: 'currency', value: 'GBP', source: 'Creditsafe' },
    { name: 'amount', value: '485300', source: 'Creditsafe' },
  ],
  'BRAEFORGE LIMITED - Banks': [
    { name: 'name', value: 'SANTANDER', source: 'Creditsafe' },
  ],
  'BRAEFORGE LIMITED - Parent Company': [
    { name: 'Company Name', subfield: '—', value: 'BRAEFORGE INVESTMENT LIMITED', source: 'Creditsafe' },
    { name: 'Identification', subfield: 'Registration No.', value: '7975926', source: 'Creditsafe' },
    { name: 'Identification', subfield: 'Identifier (OTHE)', value: 'GB-0-07975926', source: 'Creditsafe' },
    { name: 'Identification', subfield: 'Identifier (OTHE)', value: 'UK08224555', source: 'Creditsafe' },
    { name: 'Address', subfield: 'Full Address', value: 'UNIT 6 BOYATT WOOD INDUSTRIAL ESTATE, GOODWOOD ROAD, EASTLEIGH, SO50 4NT', source: 'Creditsafe' },
    { name: 'Address', subfield: 'Postcode', value: 'SO50 4NT', source: 'Creditsafe' },
    { name: 'Address', subfield: 'Country (Code)', value: 'United Kingdom of Great Britain and Northern Ireland (GBR)', source: 'Creditsafe' },
    { name: 'Company Type', subfield: '—', value: 'Not Set', source: 'Creditsafe' },
    { name: 'Company Status', subfield: '—', value: 'Non-Active', source: 'Creditsafe' },
  ],
  'BRAEFORGE LIMITED - Employees': [
    { name: 'current.year', value: '2021', source: 'Creditsafe', isEnriched: true },
    { name: 'totalEmployees', value: '206', source: 'Creditsafe' },
  ],
  'BRAEFORGE LIMITED - Historic Employees': [
    { name: 'totalEmployees', value: '211', source: 'Creditsafe' },
    { name: 'year', value: '2020', source: 'Creditsafe', isEnriched: true },
    { name: 'year', value: '2019', source: 'Creditsafe', isEnriched: true },
    { name: 'totalEmployees', value: '248', source: 'Creditsafe', isEnriched: true },
    { name: 'year', value: '2018', source: 'Creditsafe', isEnriched: true },
    { name: 'totalEmployees', value: '280', source: 'Creditsafe', isEnriched: true },
    { name: 'year', value: '2017', source: 'Creditsafe', isEnriched: true },
    { name: 'totalEmployees', value: '267', source: 'Creditsafe', isEnriched: true },
  ],
  'BRAEFORGE LIMITED - Bankruptcies': [
    { name: 'type', value: 'Appointment of Administrators', source: 'Creditsafe' },
    { name: 'date', value: '16/02/2023', source: 'Creditsafe' },
    { name: 'resolution', value: 'NOI1:Companies - Application - Notice of Intention to appoint an administrator', source: 'Creditsafe' },
    { name: 'bankrupcyAdministrator', value: 'Milan Vuceljic:Moorfields', source: 'Creditsafe' },
    { name: 'First Court Filing Date', value: '20/01/2023', source: 'Creditsafe', isEnriched: true },
    { name: 'First Court Case Number', value: 'CR-2023-MAN-000071', source: 'Creditsafe', isEnriched: true },
    { name: 'Second Court Filing Date', value: '03/02/2023', source: 'Creditsafe', isEnriched: true },
    { name: 'Second Court Case Number', value: 'CR-2023-MAN-000137', source: 'Creditsafe', isEnriched: true },
    { name: 'Legal Representative', value: 'Bermans', source: 'Creditsafe', isEnriched: true },
  ],
  'BRAEFORGE LIMITED - BankrupciesAsCreditor': [
    { name: 'Date', value: '13/08/2019', source: 'Creditsafe' },
    { name: 'Defendant', value: 'R K Patel & Sons (UK) Limited', source: 'Creditsafe' },
    { name: 'Currency', value: 'GBP', source: 'Creditsafe' },
    { name: 'Amount', value: '746', source: 'Creditsafe' },
    { name: 'defendantRegistrationNumber', value: '9601356', source: 'Creditsafe', isEnriched: true },
    { name: 'date', value: '20/05/2010', source: 'Creditsafe' },
    { name: 'defendant', value: 'Mochachino\'s Limited', source: 'Creditsafe' },
    { name: 'currency', value: 'GBP', source: 'Creditsafe' },
    { name: 'amount', value: '1552', source: 'Creditsafe' },
    { name: 'defendantRegistrationNumber', value: '6265408', source: 'Creditsafe', isEnriched: true },
  ],
  'BRAEFORGE LIMITED - Mortgages': [
    { name: 'outstanding', value: '1', source: 'Creditsafe' },
    { name: 'satisfied', value: '38', source: 'Creditsafe' },
  ],
  'BRAEFORGE LIMITED - Mortgage Details': [
    // Mortgage 1
    { name: 'Created', value: '2019-09-27', source: 'Creditsafe', mortgageIndex: 0 },
    { name: 'Registered', value: '2019-10-08', source: 'Creditsafe', mortgageIndex: 0 },
    { name: 'Satisfied', value: 'nan', source: 'Creditsafe', mortgageIndex: 0 },
    { name: 'Status', value: 'OUTSTANDING', source: 'Creditsafe', mortgageIndex: 0 },
    { name: 'Persons Entitled', value: 'SECURE TRUST BANK PLC', source: 'Creditsafe', mortgageIndex: 0 },
    { name: 'Details', value: '77-107 EMPRESS ROAD, SOUTHAMPTON SO14 0YD - HP395076.109-127 EMPRESS ROAD, SOUTHAMPTON SO14 0YD - HP263210.THE TRACK, IMPERIAL ROAD, SOUTHAMPTON SO14 - HP620796.CONTAINS FIXED CHARGE.CONTAINS FLOATING CHARGE.FLOATING CHARGE COVERS ALL THE PROPERTY OR UNDERTAKING OF THE COMPANY.CONTAINS NEGATIVE PLEDGE.', source: 'Creditsafe', mortgageIndex: 0 },
    
    // Mortgage 2
    { name: 'Created', value: '2017-08-09', source: 'Creditsafe', mortgageIndex: 1 },
    { name: 'Registered', value: '2017-08-11', source: 'Creditsafe', mortgageIndex: 1 },
    { name: 'Satisfied', value: '2019-12-20', source: 'Creditsafe', mortgageIndex: 1 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 1 },
    { name: 'Persons Entitled', value: 'LEUMI ABL LIMITED', source: 'Creditsafe', mortgageIndex: 1 },
    { name: 'Details', value: 'THE FREEHOLD PROPERTY KNOWN AS THE SITASITE AND BEING THE PROPERTY AT LMPERIALHOUSE, EMPRESS ROAD, SOUTHAMPTON AND WITH TITLE NUMBER HP263210CONTAINS FIXED CHARGE.CONTAINS NEGATIVE PLEDGE.', source: 'Creditsafe', mortgageIndex: 1 },
    
    // Mortgage 3
    { name: 'Created', value: '2017-08-09', source: 'Creditsafe', mortgageIndex: 2 },
    { name: 'Registered', value: '2017-08-11', source: 'Creditsafe', mortgageIndex: 2 },
    { name: 'Satisfied', value: '2019-12-20', source: 'Creditsafe', mortgageIndex: 2 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 2 },
    { name: 'Persons Entitled', value: 'LEUMI ABL LIMITED', source: 'Creditsafe', mortgageIndex: 2 },
    { name: 'Details', value: 'THE LEASEHOLD LAND AT 77-107 EMPRESS ROAD, SOUTHAMPTON SO14 0YT AND WITH TITLE NUMBER HP395076CONTAINS FIXED CHARGE.CONTAINS NEGATIVE PLEDGE.', source: 'Creditsafe', mortgageIndex: 2 },
    
    // Mortgage 4
    { name: 'Created', value: '2017-08-09', source: 'Creditsafe', mortgageIndex: 3 },
    { name: 'Registered', value: '2017-08-11', source: 'Creditsafe', mortgageIndex: 3 },
    { name: 'Satisfied', value: '2019-12-20', source: 'Creditsafe', mortgageIndex: 3 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 3 },
    { name: 'Persons Entitled', value: 'LEUMI ABL LIMITED', source: 'Creditsafe', mortgageIndex: 3 },
    { name: 'Details', value: 'THE FREEHOLD LAND BEING THE LAND ON THEEAST SIDE OF EMPRESS ROAD, SOUTHAMPTON AND WITH TITLE NUMBER HP620796.CONTAINS FIXED CHARGE.CONTAINS NEGATIVE PLEDGE.', source: 'Creditsafe', mortgageIndex: 3 },
    
    // Mortgage 5
    { name: 'Created', value: '2017-08-09', source: 'Creditsafe', mortgageIndex: 4 },
    { name: 'Registered', value: '2017-08-11', source: 'Creditsafe', mortgageIndex: 4 },
    { name: 'Satisfied', value: '2019-12-20', source: 'Creditsafe', mortgageIndex: 4 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 4 },
    { name: 'Persons Entitled', value: 'LEUMI ABL LIMITED', source: 'Creditsafe', mortgageIndex: 4 },
    { name: 'Details', value: 'CONTAINS FIXED CHARGE.CONTAINS FLOATINGCHARGE.FLOATING CHARGE COVERS ALL THE PROPERTY OR UNDERTAKING OF THE COMPANY.CONTAINS NEGATIVE PLEDGE.', source: 'Creditsafe', mortgageIndex: 4 },
    
    // Mortgage 6
    { name: 'Created', value: '2016-12-09', source: 'Creditsafe', mortgageIndex: 5 },
    { name: 'Registered', value: '2016-12-14', source: 'Creditsafe', mortgageIndex: 5 },
    { name: 'Satisfied', value: '2019-09-17', source: 'Creditsafe', mortgageIndex: 5 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 5 },
    { name: 'Persons Entitled', value: 'HSBC BANK PLC', source: 'Creditsafe', mortgageIndex: 5 },
    { name: 'Details', value: 'FREEHOLD PROPERTY KNOWN AS IMPERIAL HOUSE, EMPRESS ROAD, SOUTHAMPTON (T/NO. HP263210).CONTAINS FIXED CHARGE.CONTAINS NEGATIVE PLEDGE.', source: 'Creditsafe', mortgageIndex: 5 },
    
    // Mortgage 7
    { name: 'Created', value: '2016-11-28', source: 'Creditsafe', mortgageIndex: 6 },
    { name: 'Registered', value: '2016-11-28', source: 'Creditsafe', mortgageIndex: 6 },
    { name: 'Satisfied', value: '2019-09-17', source: 'Creditsafe', mortgageIndex: 6 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 6 },
    { name: 'Persons Entitled', value: 'HSBC BANK PLC', source: 'Creditsafe', mortgageIndex: 6 },
    { name: 'Details', value: 'A FIXED AND FLOATING CHARGE OVER ALL ASSETSCONTAINS FIXED CHARGE.CONTAINS FLOATING CHARGE.FLOATING CHARGE COVERS ALL THE PROPERTY OR UNDERTAKING OF THE COMPANY.CONTAINS NEGATIVE PLEDGE.', source: 'Creditsafe', mortgageIndex: 6 },
    
    // Mortgage 8
    { name: 'Created', value: '2016-05-23', source: 'Creditsafe', mortgageIndex: 7 },
    { name: 'Registered', value: '2016-06-03', source: 'Creditsafe', mortgageIndex: 7 },
    { name: 'Satisfied', value: '2018-11-01', source: 'Creditsafe', mortgageIndex: 7 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 7 },
    { name: 'Persons Entitled', value: 'NATIONAL WESTMINSTER BANK PLC', source: 'Creditsafe', mortgageIndex: 7 },
    { name: 'Details', value: 'CONTAINS FIXED CHARGE. CONTAINS FLOATING CHARGE. FLOATING CHARGE COVERS ALL THE PROPERTY OR UNDERTAKING OF THE COMPANY. CONTAINS NEGATIVE PLEDGE.', source: 'Creditsafe', mortgageIndex: 7 },
    
    // Continuing with remaining mortgages...
    { name: 'Created', value: '2016-03-03', source: 'Creditsafe', mortgageIndex: 8 },
    { name: 'Registered', value: '2016-03-09', source: 'Creditsafe', mortgageIndex: 8 },
    { name: 'Satisfied', value: '2018-11-01', source: 'Creditsafe', mortgageIndex: 8 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 8 },
    { name: 'Persons Entitled', value: 'RBS INVOICE FINANCE LIMITED', source: 'Creditsafe', mortgageIndex: 8 },
    { name: 'Details', value: 'THE FREEHOLD LAND ON THE EAST SIDE OF EMPRESS ROAD, SOUTHAMPTON REGISTERED IN THE LAND REGISTRY UNDER TITLE NUMBER HP620796. CONTAINS FIXED CHARGE. CONTAINS NEGATIVE PLEDGE.', source: 'Creditsafe', mortgageIndex: 8 },
    
    // Mortgage 10
    { name: 'Created', value: '2016-03-03', source: 'Creditsafe', mortgageIndex: 9 },
    { name: 'Registered', value: '2016-03-09', source: 'Creditsafe', mortgageIndex: 9 },
    { name: 'Satisfied', value: '2018-11-01', source: 'Creditsafe', mortgageIndex: 9 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 9 },
    { name: 'Persons Entitled', value: 'RBS INVOICE FINANCE LIMITED', source: 'Creditsafe', mortgageIndex: 9 },
    { name: 'Details', value: 'THE LEASEHOLD LAND AT 77-107 EMPRESS ROAD, SOUTHAMPTON SO14 0YT REGISTERED IN THE LAND REGISTRY UNDER TITLE NUMBER HP395076. CONTAINS FIXED CHARGE. CONTAINS NEGATIVE PLEDGE.', source: 'Creditsafe', mortgageIndex: 9 },
    
    // Mortgages 11-39
    { name: 'Created', value: '2016-02-22', source: 'Creditsafe', mortgageIndex: 10 },
    { name: 'Registered', value: '2016-02-29', source: 'Creditsafe', mortgageIndex: 10 },
    { name: 'Satisfied', value: '2018-11-01', source: 'Creditsafe', mortgageIndex: 10 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 10 },
    { name: 'Persons Entitled', value: 'RBS INVOICE FINANCE LIMITED', source: 'Creditsafe', mortgageIndex: 10 },
    { name: 'Details', value: 'CONTAINS FIXED CHARGE. CONTAINS NEGATIVE PLEDGE.', source: 'Creditsafe', mortgageIndex: 10 },
    
    { name: 'Created', value: '2016-02-22', source: 'Creditsafe', mortgageIndex: 11 },
    { name: 'Registered', value: '2016-02-29', source: 'Creditsafe', mortgageIndex: 11 },
    { name: 'Satisfied', value: '2018-11-01', source: 'Creditsafe', mortgageIndex: 11 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 11 },
    { name: 'Persons Entitled', value: 'RBS INVOICE FINANCE LIMITED', source: 'Creditsafe', mortgageIndex: 11 },
    { name: 'Details', value: 'CONTAINS FIXED CHARGE. CONTAINS NEGATIVE PLEDGE.', source: 'Creditsafe', mortgageIndex: 11 },
    
    { name: 'Created', value: '2016-02-22', source: 'Creditsafe', mortgageIndex: 12 },
    { name: 'Registered', value: '2016-02-29', source: 'Creditsafe', mortgageIndex: 12 },
    { name: 'Satisfied', value: '2018-11-01', source: 'Creditsafe', mortgageIndex: 12 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 12 },
    { name: 'Persons Entitled', value: 'RBS INVOICE FINANCE LIMITED', source: 'Creditsafe', mortgageIndex: 12 },
    { name: 'Details', value: 'CONTAINS FIXED CHARGE. CONTAINS FLOATING CHARGE. CONTAINS NEGATIVE PLEDGE.', source: 'Creditsafe', mortgageIndex: 12 },
    
    { name: 'Created', value: '2013-03-15', source: 'Creditsafe', mortgageIndex: 13 },
    { name: 'Registered', value: '2013-03-16', source: 'Creditsafe', mortgageIndex: 13 },
    { name: 'Satisfied', value: '2016-03-30', source: 'Creditsafe', mortgageIndex: 13 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 13 },
    { name: 'Persons Entitled', value: 'LEUMI ABL LIMITED', source: 'Creditsafe', mortgageIndex: 13 },
    { name: 'Details', value: 'CHATTELS MEANS PLANT AND EQUIPMENT LYING AT 129-155 EMPRESS ROAD BEVOIS VALLEY SOUTHAMPTON: LOCATION; SILO STORAGE, DESCRIPTION;BLACKWATER ENGINEERING 15,000 GALLON STAINLESS STEEL INSULATED ATMOSPHERIC PRESSURE WHOLE MILK STORAGE SILO,S/N7656 WITH AGITATION FOR FURTHER DETAILS OF CHATTELS CHARGED PLEASE REFER TO FORMMG01 SEE IMAGE FOR FULL DETAILS', source: 'Creditsafe', mortgageIndex: 13 },
    
    { name: 'Created', value: '2012-12-21', source: 'Creditsafe', mortgageIndex: 14 },
    { name: 'Registered', value: '2012-12-27', source: 'Creditsafe', mortgageIndex: 14 },
    { name: 'Satisfied', value: '2016-03-30', source: 'Creditsafe', mortgageIndex: 14 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 14 },
    { name: 'Persons Entitled', value: 'THE GOVERNOR & COMPANY OF THE BANK OF IRELAND', source: 'Creditsafe', mortgageIndex: 14 },
    { name: 'Details', value: 'L/H LAND BEING BURCOTT LODGE FARM, BROUGHTON LANE, BIERTON, AYLESBURY T/NO BM346448. L/H LAND BEING CHESHAM DAIRIES, BELLINGDON ROAD, CHESHAM T/NO BM346451. L/H LAND BEING UNITS F AND J, CARPENDERS PARK FARM, OXHEY LANE, WATFORD T/NO HD505015. FIXED AND FLOATING CHARGE OVER THE UNDERTAKING AND ALL PROPERTY AND ASSETS PRESENT AND FUTURE, INCLUDING GOODWILL, UNCALLED CAPITAL, BUILDINGS, FIXED PLANT& MACHINERY SEE IMAGE FOR FULL DETAILS', source: 'Creditsafe', mortgageIndex: 14 },
    
    { name: 'Created', value: '2012-12-21', source: 'Creditsafe', mortgageIndex: 15 },
    { name: 'Registered', value: '2012-12-28', source: 'Creditsafe', mortgageIndex: 15 },
    { name: 'Satisfied', value: '2016-03-30', source: 'Creditsafe', mortgageIndex: 15 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 15 },
    { name: 'Persons Entitled', value: 'LEUMI ABL LIMITED', source: 'Creditsafe', mortgageIndex: 15 },
    { name: 'Details', value: 'FIXED AND FLOATING CHARGE OVER THE UNDERTAKING AND ALL PROPERTY AND ASSETS PRESENT AND FUTURE, INCLUDING GOODWILL, BOOKDEBTS, UNCALLED CAPITAL, BUILDINGS, FIXTURES, FIXED PLANT & MACHINERY SEE IMAGEFOR FULL DETAILS', source: 'Creditsafe', mortgageIndex: 15 },
    
    { name: 'Created', value: '2011-12-23', source: 'Creditsafe', mortgageIndex: 16 },
    { name: 'Registered', value: '2012-01-06', source: 'Creditsafe', mortgageIndex: 16 },
    { name: 'Satisfied', value: '2012-12-28', source: 'Creditsafe', mortgageIndex: 16 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 16 },
    { name: 'Persons Entitled', value: 'ROBERT BENTLEY', source: 'Creditsafe', mortgageIndex: 16 },
    { name: 'Details', value: 'FIXED AND FLOATING CHARGE OVER ALL THE GOODWILL IN RELATION TO THE MILK ROUNDS AND CUSTOMERS SEE IMAGE FOR FULL DETAILS', source: 'Creditsafe', mortgageIndex: 16 },
    
    { name: 'Created', value: '2011-12-01', source: 'Creditsafe', mortgageIndex: 17 },
    { name: 'Registered', value: '2011-12-06', source: 'Creditsafe', mortgageIndex: 17 },
    { name: 'Satisfied', value: '2016-03-30', source: 'Creditsafe', mortgageIndex: 17 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 17 },
    { name: 'Persons Entitled', value: 'THE GOVERNOR AND COMPANY OF THE BANK OF IRELAND', source: 'Creditsafe', mortgageIndex: 17 },
    { name: 'Details', value: 'FOR DETAILS OF THE PROPERTIES CHARGED SEE FORM FIXED AND FLOATING CHARGE OVER THE UNDERTAKING AND ALL PROPERTY AND ASSETS PRESENT AND FUTURE, INCLUDING GOODWILL, BOOK DEBTS, UNCALLED CAPITAL, BUILDINGS, FIXTURES, FIXED PLANT & MACHINERY SEE IMAGE FOR FULL DETAILS', source: 'Creditsafe', mortgageIndex: 17 },
    
    { name: 'Created', value: '2011-07-11', source: 'Creditsafe', mortgageIndex: 18 },
    { name: 'Registered', value: '2011-07-16', source: 'Creditsafe', mortgageIndex: 18 },
    { name: 'Satisfied', value: '2013-01-16', source: 'Creditsafe', mortgageIndex: 18 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 18 },
    { name: 'Persons Entitled', value: 'BANK OF IRELAND COMMERCIAL FINANCE A TRADING NAME OF THE GOVERNOR AND COMPANY OF THE BANK OF IR', source: 'Creditsafe', mortgageIndex: 18 },
    { name: 'Details', value: '(FOR DETAILS OF ACTUAL PROPERTIES CHARGED, PLEASE REFER TO THE FORM MG01); FIXED AND FLOATING CHARGE OVER ALL PROPERTY AND ASSETS INCLUDING FIXTURES, FIXED PLANT & MACHINERY, EQUIPMENT, ALL THE ASSETS. SEE IMAGE FOR FULL DETAILS', source: 'Creditsafe', mortgageIndex: 18 },
    
    { name: 'Created', value: '2011-07-11', source: 'Creditsafe', mortgageIndex: 19 },
    { name: 'Registered', value: '2011-07-16', source: 'Creditsafe', mortgageIndex: 19 },
    { name: 'Satisfied', value: '2016-03-30', source: 'Creditsafe', mortgageIndex: 19 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 19 },
    { name: 'Persons Entitled', value: 'THE GOVERNOR AND COMPANY OF THE BANK OF IRELAND', source: 'Creditsafe', mortgageIndex: 19 },
    { name: 'Details', value: '(FOR DETAILS OF ACTUAL PROPERTIES CHARGED, PLEASE REFER TO THE FORM MG01); ALL BUILDINGS, FIXTURES, FIXED PLANT & MACHINERY, ALL THE ASSETS. SEE IMAGE FOR FULLDETAILS', source: 'Creditsafe', mortgageIndex: 19 },
    
    { name: 'Created', value: '2010-06-10', source: 'Creditsafe', mortgageIndex: 20 },
    { name: 'Registered', value: '2010-06-18', source: 'Creditsafe', mortgageIndex: 20 },
    { name: 'Satisfied', value: '2013-01-16', source: 'Creditsafe', mortgageIndex: 20 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 20 },
    { name: 'Persons Entitled', value: 'BANK OF IRELAND COMMERCIAL FINANCE', source: 'Creditsafe', mortgageIndex: 20 },
    { name: 'Details', value: 'FIXED AND FLOATING CHARGE OVER THE UNDERTAKING AND ALL PROPERTY AND ASSETS PRESENT AND FUTURE, INCLUDING GOODWILL, BOOKDEBTS, UNCALLED CAPITAL, BUILDINGS, FIXTURES, FIXED PLANT & MACHINERY SEE IMAGEFOR FULL DETAILS', source: 'Creditsafe', mortgageIndex: 20 },
    
    { name: 'Created', value: '2010-06-10', source: 'Creditsafe', mortgageIndex: 21 },
    { name: 'Registered', value: '2010-06-18', source: 'Creditsafe', mortgageIndex: 21 },
    { name: 'Satisfied', value: '2016-03-30', source: 'Creditsafe', mortgageIndex: 21 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 21 },
    { name: 'Persons Entitled', value: 'THE GOVERNOR & COMPANY OF THE BANK OF IRELAND', source: 'Creditsafe', mortgageIndex: 21 },
    { name: 'Details', value: 'FIXED AND FLOATING CHARGE OVER THE UNDERTAKING AND ALL PROPERTY AND ASSETS PRESENT AND FUTURE, INCLUDING GOODWILL, BOOKDEBTS, UNCALLED CAPITAL, BUILDINGS, FIXTURES, FIXED PLANT & MACHINERY', source: 'Creditsafe', mortgageIndex: 21 },
    
    { name: 'Created', value: '2010-06-10', source: 'Creditsafe', mortgageIndex: 22 },
    { name: 'Registered', value: '2010-06-18', source: 'Creditsafe', mortgageIndex: 22 },
    { name: 'Satisfied', value: '2016-03-30', source: 'Creditsafe', mortgageIndex: 22 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 22 },
    { name: 'Persons Entitled', value: 'THE GOVERNOR & COMPANY OF THE BANK OF IRELAND', source: 'Creditsafe', mortgageIndex: 22 },
    { name: 'Details', value: 'L/H LAND K/A 77-107 EMPRESS ROAD, SOUTHAMPTON T/NO HP395076', source: 'Creditsafe', mortgageIndex: 22 },
    
    { name: 'Created', value: '2010-06-10', source: 'Creditsafe', mortgageIndex: 23 },
    { name: 'Registered', value: '2010-06-18', source: 'Creditsafe', mortgageIndex: 23 },
    { name: 'Satisfied', value: '2016-03-30', source: 'Creditsafe', mortgageIndex: 23 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 23 },
    { name: 'Persons Entitled', value: 'THE GOVERNOR & COMPANY OF THE BANK OF IRELAND', source: 'Creditsafe', mortgageIndex: 23 },
    { name: 'Details', value: 'F/H LAND K/A LAND ON THE EAST SIDE OF EMPRESS ROAD, SOUTHAMPTON T/NO HP620796 BY WAY OF FIXED CHARGE ANY OTHER INTEREST IN THE PROPERTY, ALL RENTS RECEIVABLE & ALL PLANT MACHINERY FIXTURES FITTINGS FURNITURE EQUIPMENT IMPLEMENTS & UTENSILS. THE GOODWILL OF ANY BUSINESS CARRIEDON AT THE PROPERTY & THE PROCEEDS OF ANY INSURANCE AFFECTING THE PROPERTY OR ASSETS.', source: 'Creditsafe', mortgageIndex: 23 },
    
    { name: 'Created', value: '2009-07-27', source: 'Creditsafe', mortgageIndex: 24 },
    { name: 'Registered', value: '2009-07-31', source: 'Creditsafe', mortgageIndex: 24 },
    { name: 'Satisfied', value: '2011-04-21', source: 'Creditsafe', mortgageIndex: 24 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 24 },
    { name: 'Persons Entitled', value: 'S.A. BRAZIER LIMITED', source: 'Creditsafe', mortgageIndex: 24 },
    { name: 'Details', value: 'FIXED AND FLOATING CHARGE OVER THE GOODWILL RELATING TO THE MILK ROUNDS AND THEVEHICLES WHICH RELATE TO THE MILK ROUNDS SEE IMAGE FOR FULL DETAILS', source: 'Creditsafe', mortgageIndex: 24 },
    
    { name: 'Created', value: '2009-05-20', source: 'Creditsafe', mortgageIndex: 25 },
    { name: 'Registered', value: '2009-05-28', source: 'Creditsafe', mortgageIndex: 25 },
    { name: 'Satisfied', value: '2012-12-28', source: 'Creditsafe', mortgageIndex: 25 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 25 },
    { name: 'Persons Entitled', value: 'D.J. WRIGHT (DAIRIES) LIMITED', source: 'Creditsafe', mortgageIndex: 25 },
    { name: 'Details', value: 'FIXED CHARGE THE GOODWILL IN RELATION TO THE MILK ROUNDS WHICH RELATE TO THE SALE EACH DAY OF 1667 GALLONS OF MILK AT AVALUE OF £250,000 FLOATING CHARGE SEE IMAGE FOR FULL DETAILS', source: 'Creditsafe', mortgageIndex: 25 },
    
    { name: 'Created', value: '2008-01-31', source: 'Creditsafe', mortgageIndex: 26 },
    { name: 'Registered', value: '2008-02-02', source: 'Creditsafe', mortgageIndex: 26 },
    { name: 'Satisfied', value: '2010-06-18', source: 'Creditsafe', mortgageIndex: 26 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 26 },
    { name: 'Persons Entitled', value: 'LLOYDS TSB COMMERCIAL FINANCE LIMITED', source: 'Creditsafe', mortgageIndex: 26 },
    { name: 'Details', value: 'FIXED AND FLOATING CHARGES OVER THE UNDERTAKING AND ALL PROPERTY AND ASSETS PRESENT AND FUTURE INCLUDING GOODWILL BOOKDEBTS UNCALLED CAPITAL BUILDINGS FIXTURESFIXED PLANT AND MACHINERY SEE THE MORTGAGE CHARGE DOCUMENT FOR FULL DETAILS', source: 'Creditsafe', mortgageIndex: 26 },
    
    { name: 'Created', value: '2007-05-29', source: 'Creditsafe', mortgageIndex: 27 },
    { name: 'Registered', value: '2007-06-01', source: 'Creditsafe', mortgageIndex: 27 },
    { name: 'Satisfied', value: '2010-06-18', source: 'Creditsafe', mortgageIndex: 27 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 27 },
    { name: 'Persons Entitled', value: 'THE ROYAL BANK OF SCOTLAND PLC', source: 'Creditsafe', mortgageIndex: 27 },
    { name: 'Details', value: '77-107 EMPRESS ROAD SOUTHAMPTON BY WAY OF FIXED CHARGE THE BENEFIT OF ALL COVENANTS AND RIGHTS CONCERNING THE PROPERTY AND PLANT MACHINERY FIXTURES FITTINGS FURNITURE EQUIPMENT IMPLEMENTS AND UTENSILS THE GOODWILL OF ANY BUSINESS CARRIED ON AT THE PROPERTY AND THE PROCEEDS OF ANY INSURANCE AFFECTING THE PROPERTY OR ASSETS', source: 'Creditsafe', mortgageIndex: 27 },
    
    { name: 'Created', value: '2006-06-26', source: 'Creditsafe', mortgageIndex: 28 },
    { name: 'Registered', value: '2006-06-29', source: 'Creditsafe', mortgageIndex: 28 },
    { name: 'Satisfied', value: '2009-04-17', source: 'Creditsafe', mortgageIndex: 28 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 28 },
    { name: 'Persons Entitled', value: 'RBS INVOICE FINANCE LIMITED', source: 'Creditsafe', mortgageIndex: 28 },
    { name: 'Details', value: 'FIXED AND FLOATING CHARGES OVER THE UNDERTAKING AND ALL PROPERTY AND ASSETS PRESENT AND FUTURE INCLUDING GOODWILL BOOKDEBTS UNCALLED CAPITAL BUILDINGS FIXTURESFIXED PLANT AND MACHINERY SEE THE MORTGAGE CHARGE DOCUMENT FOR FULL DETAILS', source: 'Creditsafe', mortgageIndex: 28 },
    
    { name: 'Created', value: '2003-03-25', source: 'Creditsafe', mortgageIndex: 29 },
    { name: 'Registered', value: '2003-03-27', source: 'Creditsafe', mortgageIndex: 29 },
    { name: 'Satisfied', value: '2010-06-18', source: 'Creditsafe', mortgageIndex: 29 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 29 },
    { name: 'Persons Entitled', value: 'THE ROYAL BANK OF SCOTLAND PLC', source: 'Creditsafe', mortgageIndex: 29 },
    { name: 'Details', value: 'THE PROPERTY K/A THE LAND AT THE EAST SIDE OF EMPRESS ROAD SOUTHAMPTON BY WAY OF FIXED CHARGE THE BENEFIT OF ALL COVENANTS AND RIGHTS CONCERNING THE PROPERTY AND PLANT MACHINERY FIXTURES FITTINGS FURNITURE EQUIPMENT IMPLEMENTS AND UTENSILS THE GOODWILL OF ANY BUSINESS CARRIED ON AT THE PROPERTY AND THE PROCEEDS OF ANY INSURANCE AFFECTING THE PROPERTY OR ASSETS', source: 'Creditsafe', mortgageIndex: 29 },
    
    { name: 'Created', value: '2003-03-25', source: 'Creditsafe', mortgageIndex: 30 },
    { name: 'Registered', value: '2003-03-27', source: 'Creditsafe', mortgageIndex: 30 },
    { name: 'Satisfied', value: '2003-12-24', source: 'Creditsafe', mortgageIndex: 30 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 30 },
    { name: 'Persons Entitled', value: 'CHARLES ELLIOTT PROPERTIES LIMITED', source: 'Creditsafe', mortgageIndex: 30 },
    { name: 'Details', value: 'THE LAND AND PROPERTY K/A 109-127 EMPRESS ROAD SOUTHAMPTON T/N HP620796', source: 'Creditsafe', mortgageIndex: 30 },
    
    { name: 'Created', value: '2002-12-12', source: 'Creditsafe', mortgageIndex: 31 },
    { name: 'Registered', value: '2002-12-18', source: 'Creditsafe', mortgageIndex: 31 },
    { name: 'Satisfied', value: '2010-06-18', source: 'Creditsafe', mortgageIndex: 31 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 31 },
    { name: 'Persons Entitled', value: 'THE ROYAL BANK OF SCOTLAND PLC', source: 'Creditsafe', mortgageIndex: 31 },
    { name: 'Details', value: 'FIXED AND FLOATING CHARGES OVER THE UNDERTAKING AND ALL PROPERTY AND ASSETS PRESENT AND FUTURE INCLUDING GOODWILL BOOKDEBTS UNCALLED CAPITAL BUILDINGS FIXTURESFIXED PLANT AND MACHINERY', source: 'Creditsafe', mortgageIndex: 31 },
    
    { name: 'Created', value: '2001-08-28', source: 'Creditsafe', mortgageIndex: 32 },
    { name: 'Registered', value: '2001-09-03', source: 'Creditsafe', mortgageIndex: 32 },
    { name: 'Satisfied', value: '2002-12-23', source: 'Creditsafe', mortgageIndex: 32 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 32 },
    { name: 'Persons Entitled', value: 'BARCLAYS BANK PLC', source: 'Creditsafe', mortgageIndex: 32 },
    { name: 'Details', value: 'FIXED AND FLOATING CHARGES OVER THE UNDERTAKING AND ALL PROPERTY AND ASSETS PRESENT AND FUTURE INCLUDING GOODWILL BOOKDEBTS UNCALLED CAPITAL BUILDINGS FIXTURESFIXED PLANT AND MACHINERY', source: 'Creditsafe', mortgageIndex: 32 },
    
    { name: 'Created', value: '2000-07-20', source: 'Creditsafe', mortgageIndex: 33 },
    { name: 'Registered', value: '2000-08-09', source: 'Creditsafe', mortgageIndex: 33 },
    { name: 'Satisfied', value: '2002-12-23', source: 'Creditsafe', mortgageIndex: 33 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 33 },
    { name: 'Persons Entitled', value: 'BARCLAYS BANK PLC', source: 'Creditsafe', mortgageIndex: 33 },
    { name: 'Details', value: 'FIXED CHARGE ALL RIGHT TITLE AND INTEREST OF THE COMPANY IN OR ARISING OUT OF AFACTORING,INVOICE DISCOUNTING,OR SALES LEDGER FINANCING,AGREEMENT DATED 19 JULY2000 BETWEEN GMAC COMMERCIAL CREDIT LIMITED AND THE COMPANY AND ANY DEED AMENDING OR REPLACING THE SAME AND ALL BOOK DEBTS AND OTHER DEBTS THE SUBJECT OF THE CHARGED DEEDS. SEE THE MORTGAGE CHARGE DOCUMENT FOR FULL DETAILS', source: 'Creditsafe', mortgageIndex: 33 },
    
    { name: 'Created', value: '2000-07-19', source: 'Creditsafe', mortgageIndex: 34 },
    { name: 'Registered', value: '2000-07-26', source: 'Creditsafe', mortgageIndex: 34 },
    { name: 'Satisfied', value: '2002-12-23', source: 'Creditsafe', mortgageIndex: 34 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 34 },
    { name: 'Persons Entitled', value: 'BARCLAYS BANK PLC', source: 'Creditsafe', mortgageIndex: 34 },
    { name: 'Details', value: 'FIXED AND FLOATING CHARGES OVER THE UNDERTAKING AND ALL PROPERTY AND ASSETS PRESENT AND FUTURE INCLUDING GOODWILL BOOKDEBTS UNCALLED CAPITAL BUILDINGS FIXTURESFIXED PLANT AND MACHINERY', source: 'Creditsafe', mortgageIndex: 34 },
    
    { name: 'Created', value: '2000-07-19', source: 'Creditsafe', mortgageIndex: 35 },
    { name: 'Registered', value: '2000-07-21', source: 'Creditsafe', mortgageIndex: 35 },
    { name: 'Satisfied', value: '2006-07-29', source: 'Creditsafe', mortgageIndex: 35 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 35 },
    { name: 'Persons Entitled', value: 'GMAC COMMERCIAL CREDIT LIMITED', source: 'Creditsafe', mortgageIndex: 35 },
    { name: 'Details', value: 'FIXED AND FLOATING CHARGES OVER THE UNDERTAKING AND ALL PROPERTY AND ASSETS PRESENT AND FUTURE INCLUDING GOODWILL BOOKDEBTS UNCALLED CAPITAL BUILDINGS FIXTURESFIXED PLANT AND MACHINERY', source: 'Creditsafe', mortgageIndex: 35 },
    
    { name: 'Created', value: '2000-07-19', source: 'Creditsafe', mortgageIndex: 36 },
    { name: 'Registered', value: '2000-07-21', source: 'Creditsafe', mortgageIndex: 36 },
    { name: 'Satisfied', value: '2006-07-29', source: 'Creditsafe', mortgageIndex: 36 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 36 },
    { name: 'Persons Entitled', value: 'GMAC COMMERCIAL CREDIT LIMITED', source: 'Creditsafe', mortgageIndex: 36 },
    { name: 'Details', value: 'EQUIPMENT :- GRAYS (SOLENT) LIMITED 20 REFRIGERATED TRAILER/STORAGE BOX WITH INDEPENDENT REFRIGERATION UNITS AND SWING TYPE DOORS ; 2 COMPARTMENT COLD STORAGE LOCKER FOR DOOR STEP DELIVERIES POWERED BY SINGLE REFRIGERATION UNIT (BUILDINGS)AND LRI WALK IN REFRIGERATION BOX MODULAR CONSTRUCTION 2 COMPARTMENTS LARGE COMPARTMENT DIMENSIONS APPROX 5M X 3M SMALLCOMPARTMENT FOR EGG STORAGE APPROX 2M X3M WITH FRIGA BOHN REFIGERATION UNITS AND RELATED EQUIPMENT ALL RIGHT TITLE ANDINTEREST IN INSURANCES AND WARRANTIES ETC SEE THE MORTGAGE CHARGE DOCUMENT FOR FULL DETAILS', source: 'Creditsafe', mortgageIndex: 36 },
    
    { name: 'Created', value: '1998-03-16', source: 'Creditsafe', mortgageIndex: 37 },
    { name: 'Registered', value: '1998-04-02', source: 'Creditsafe', mortgageIndex: 37 },
    { name: 'Satisfied', value: '2000-08-18', source: 'Creditsafe', mortgageIndex: 37 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 37 },
    { name: 'Persons Entitled', value: 'CONFIDENTIAL INVOICE DISCOUNTING LIMITED', source: 'Creditsafe', mortgageIndex: 37 },
    { name: 'Details', value: 'FIXED AND FLOATING CHARGES OVER THE UNDERTAKING AND ALL PROPERTY AND ASSETS PRESENT AND FUTURE INCLUDING GOODWILL BOOKDETS UNCALLED CAPITAL PLANT AND MACHINERY. SEE THE MORTGAGE CHARGE DOCUMENT FOR FULL DETAILS', source: 'Creditsafe', mortgageIndex: 37 },
    
    { name: 'Created', value: '1998-03-16', source: 'Creditsafe', mortgageIndex: 38 },
    { name: 'Registered', value: '1998-03-21', source: 'Creditsafe', mortgageIndex: 38 },
    { name: 'Satisfied', value: '2000-08-18', source: 'Creditsafe', mortgageIndex: 38 },
    { name: 'Status', value: 'SATISFIED', source: 'Creditsafe', mortgageIndex: 38 },
    { name: 'Persons Entitled', value: 'VINES MODEL DAIRIES LIMITED', source: 'Creditsafe', mortgageIndex: 38 },
    { name: 'Details', value: 'FIXED AND FLOATING CHARGES OVER THE UNDERTAKING AND ALL PROPERTY AND ASSETS PRESENT AND FUTURE INCLUDING GOODWILL BOOKDEBTS UNCALLED CAPITAL BUILDINGS FIXTURESFIXED PLANT AND MACHINERY SEE THE MORTGAGE CHARGE DOCUMENT FOR FULL DETAILS', source: 'Creditsafe', mortgageIndex: 38 },
  ],
  'BRAEFORGE LIMITED - Board Composition': [
    // Mr Arthur Eugene Dunne
    { name: 'Start Date', value: '07/09/2020', source: 'Creditsafe', directorName: 'Mr Arthur Eugene Dunne' },
    { name: 'End Date', value: '-', source: 'Creditsafe', directorName: 'Mr Arthur Eugene Dunne' },
    { name: 'Position', value: 'DIRECTOR', source: 'Creditsafe', directorName: 'Mr Arthur Eugene Dunne' },
    { name: 'Gender', value: 'Male', source: 'Creditsafe', directorName: 'Mr Arthur Eugene Dunne' },
    { name: 'Date of Birth', value: '01/12/1956', source: 'Creditsafe', directorName: 'Mr Arthur Eugene Dunne' },
    { name: 'Nationality', value: 'British', source: 'Creditsafe', directorName: 'Mr Arthur Eugene Dunne' },
    { name: 'Occupation', value: 'DIRECTOR', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Mr Arthur Eugene Dunne' },
    { name: 'Present Appointments', value: '3', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Mr Arthur Eugene Dunne' },
    { name: 'Previous Appointments', value: '-', source: 'Creditsafe', isHighlighted: false, highlightColor: 'green', directorName: 'Mr Arthur Eugene Dunne' },
    { name: 'Dissolved Appointments', value: '-', source: 'Creditsafe', isHighlighted: false, highlightColor: 'green', directorName: 'Mr Arthur Eugene Dunne' },
    { name: 'Disqualified', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Mr Arthur Eugene Dunne' },
    { name: 'Disqualification Exception', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Mr Arthur Eugene Dunne' },
    { name: 'Address', value: '82 St John Street, London, EC1M 4JN', source: 'Creditsafe', directorName: 'Mr Arthur Eugene Dunne' },
    
    // CBW AUDIT LIMITED
    { name: 'Start Date', value: '-', source: 'Creditsafe', directorName: 'CBW AUDIT LIMITED' },
    { name: 'End Date', value: '-', source: 'Creditsafe', directorName: 'CBW AUDIT LIMITED' },
    { name: 'Position', value: 'Auditor', source: 'Creditsafe', directorName: 'CBW AUDIT LIMITED' },
    { name: 'Gender', value: 'Unknown', source: 'Creditsafe', directorName: 'CBW AUDIT LIMITED' },
    { name: 'Date of Birth', value: '-', source: 'Creditsafe', directorName: 'CBW AUDIT LIMITED' },
    { name: 'Nationality', value: 'United Kingdom', source: 'Creditsafe', directorName: 'CBW AUDIT LIMITED' },
    { name: 'Occupation', value: 'Auditor', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'CBW AUDIT LIMITED' },
    { name: 'Present Appointments', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'CBW AUDIT LIMITED' },
    { name: 'Previous Appointments', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'CBW AUDIT LIMITED' },
    { name: 'Dissolved Appointments', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'CBW AUDIT LIMITED' },
    { name: 'Disqualified', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'CBW AUDIT LIMITED' },
    { name: 'Disqualification Exception', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'CBW AUDIT LIMITED' },
    { name: 'Address', value: '7 The Courtyard, 707 Warwick Road, Solihull, West Midlands, B91 3DA', source: 'Creditsafe', directorName: 'CBW AUDIT LIMITED' },
    
    // David Roy Terry
    { name: 'Start Date', value: '01/03/2017', source: 'Creditsafe', directorName: 'David Roy Terry' },
    { name: 'End Date', value: '22/05/2021', source: 'Creditsafe', directorName: 'David Roy Terry' },
    { name: 'Position', value: 'OPERATIONS DIRECTOR', source: 'Creditsafe', directorName: 'David Roy Terry' },
    { name: 'Gender', value: 'Male', source: 'Creditsafe', directorName: 'David Roy Terry' },
    { name: 'Date of Birth', value: '01/05/1968', source: 'Creditsafe', directorName: 'David Roy Terry' },
    { name: 'Nationality', value: 'England', source: 'Creditsafe', directorName: 'David Roy Terry' },
    { name: 'Occupation', value: 'OPERATIONS DIRECTOR', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'David Roy Terry' },
    { name: 'Present Appointments', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'David Roy Terry' },
    { name: 'Previous Appointments', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'David Roy Terry' },
    { name: 'Dissolved Appointments', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'David Roy Terry' },
    { name: 'Disqualified', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'David Roy Terry' },
    { name: 'Disqualification Exception', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'David Roy Terry' },
    { name: 'Address', value: '129-155 Empress Road, Southampton, SO14 0JW', source: 'Creditsafe', directorName: 'David Roy Terry' },
    
    // Graham Andrew Frank Smith
    { name: 'Start Date', value: '21/10/2014', source: 'Creditsafe', directorName: 'Graham Andrew Frank Smith' },
    { name: 'End Date', value: '27/10/2020', source: 'Creditsafe', directorName: 'Graham Andrew Frank Smith' },
    { name: 'Position', value: 'DIRECTOR', source: 'Creditsafe', directorName: 'Graham Andrew Frank Smith' },
    { name: 'Gender', value: 'Male', source: 'Creditsafe', directorName: 'Graham Andrew Frank Smith' },
    { name: 'Date of Birth', value: '01/03/1967', source: 'Creditsafe', directorName: 'Graham Andrew Frank Smith' },
    { name: 'Nationality', value: 'United Kingdom', source: 'Creditsafe', directorName: 'Graham Andrew Frank Smith' },
    { name: 'Occupation', value: 'DIRECTOR', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Graham Andrew Frank Smith' },
    { name: 'Present Appointments', value: '7', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Graham Andrew Frank Smith' },
    { name: 'Previous Appointments', value: '4', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Graham Andrew Frank Smith' },
    { name: 'Dissolved Appointments', value: '7', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Graham Andrew Frank Smith' },
    { name: 'Disqualified', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Graham Andrew Frank Smith' },
    { name: 'Disqualification Exception', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Graham Andrew Frank Smith' },
    { name: 'Address', value: '82 St John Street, London, EC1M 4JN', source: 'Creditsafe', directorName: 'Graham Andrew Frank Smith' },
    
    // Robert Paul Bentley
    { name: 'Start Date', value: '23/05/2012', source: 'Creditsafe', directorName: 'Robert Paul Bentley' },
    { name: 'End Date', value: '30/12/2016', source: 'Creditsafe', directorName: 'Robert Paul Bentley' },
    { name: 'Position', value: 'FINANCIAL DIRECTOR', source: 'Creditsafe', directorName: 'Robert Paul Bentley' },
    { name: 'Gender', value: 'Male', source: 'Creditsafe', directorName: 'Robert Paul Bentley' },
    { name: 'Date of Birth', value: '01/01/1968', source: 'Creditsafe', directorName: 'Robert Paul Bentley' },
    { name: 'Nationality', value: 'British', source: 'Creditsafe', directorName: 'Robert Paul Bentley' },
    { name: 'Occupation', value: 'FINANCIAL DIRECTOR', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Robert Paul Bentley' },
    { name: 'Present Appointments', value: '4', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Robert Paul Bentley' },
    { name: 'Previous Appointments', value: '2', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Robert Paul Bentley' },
    { name: 'Dissolved Appointments', value: '5', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Robert Paul Bentley' },
    { name: 'Disqualified', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Robert Paul Bentley' },
    { name: 'Disqualification Exception', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Robert Paul Bentley' },
    { name: 'Address', value: 'Beech Tree Cottage, Greenway Lane, Stockton, Warwickshire, CV47 8JW', source: 'Creditsafe', directorName: 'Robert Paul Bentley' },
    
    // Bernard William Plumb
    { name: 'Start Date', value: '04/05/2012', source: 'Creditsafe', directorName: 'Bernard William Plumb' },
    { name: 'End Date', value: '09/05/2012', source: 'Creditsafe', directorName: 'Bernard William Plumb' },
    { name: 'Position', value: 'DIRECTOR', source: 'Creditsafe', directorName: 'Bernard William Plumb' },
    { name: 'Gender', value: 'Male', source: 'Creditsafe', directorName: 'Bernard William Plumb' },
    { name: 'Date of Birth', value: '01/01/1945', source: 'Creditsafe', directorName: 'Bernard William Plumb' },
    { name: 'Nationality', value: 'British', source: 'Creditsafe', directorName: 'Bernard William Plumb' },
    { name: 'Occupation', value: 'DIRECTOR', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Bernard William Plumb' },
    { name: 'Present Appointments', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Bernard William Plumb' },
    { name: 'Previous Appointments', value: '3', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Bernard William Plumb' },
    { name: 'Dissolved Appointments', value: '9', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Bernard William Plumb' },
    { name: 'Disqualified', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Bernard William Plumb' },
    { name: 'Disqualification Exception', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Bernard William Plumb' },
    { name: 'Address', value: '82 St John Street, London, EC1M 4JN', source: 'Creditsafe', directorName: 'Bernard William Plumb' },
    
    // AED CONSULTANCY LIMITED
    { name: 'Start Date', value: '26/04/2012', source: 'Creditsafe', directorName: 'AED CONSULTANCY LIMITED' },
    { name: 'End Date', value: '09/09/2020', source: 'Creditsafe', directorName: 'AED CONSULTANCY LIMITED' },
    { name: 'Position', value: 'DIRECTOR', source: 'Creditsafe', directorName: 'AED CONSULTANCY LIMITED' },
    { name: 'Gender', value: 'Unknown', source: 'Creditsafe', directorName: 'AED CONSULTANCY LIMITED' },
    { name: 'Date of Birth', value: '-', source: 'Creditsafe', directorName: 'AED CONSULTANCY LIMITED' },
    { name: 'Nationality', value: 'United Kingdom', source: 'Creditsafe', directorName: 'AED CONSULTANCY LIMITED' },
    { name: 'Occupation', value: 'DIRECTOR', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'AED CONSULTANCY LIMITED' },
    { name: 'Present Appointments', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'AED CONSULTANCY LIMITED' },
    { name: 'Previous Appointments', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'AED CONSULTANCY LIMITED' },
    { name: 'Dissolved Appointments', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'AED CONSULTANCY LIMITED' },
    { name: 'Disqualified', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'AED CONSULTANCY LIMITED' },
    { name: 'Disqualification Exception', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'AED CONSULTANCY LIMITED' },
    { name: 'Address', value: '82 St John Street, London, EC1M 4JN', source: 'Creditsafe', directorName: 'AED CONSULTANCY LIMITED' },
    
    // Daniel Charles Bishop
    { name: 'Start Date', value: '19/07/2000', source: 'Creditsafe', directorName: 'Daniel Charles Bishop' },
    { name: 'End Date', value: '24/06/2002', source: 'Creditsafe', directorName: 'Daniel Charles Bishop' },
    { name: 'Position', value: 'MANAGING DIRECTOR', source: 'Creditsafe', directorName: 'Daniel Charles Bishop' },
    { name: 'Gender', value: 'Male', source: 'Creditsafe', directorName: 'Daniel Charles Bishop' },
    { name: 'Date of Birth', value: '01/03/1967', source: 'Creditsafe', directorName: 'Daniel Charles Bishop' },
    { name: 'Nationality', value: 'British', source: 'Creditsafe', directorName: 'Daniel Charles Bishop' },
    { name: 'Occupation', value: 'MANAGING DIRECTOR', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Daniel Charles Bishop' },
    { name: 'Present Appointments', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Daniel Charles Bishop' },
    { name: 'Previous Appointments', value: '2', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Daniel Charles Bishop' },
    { name: 'Dissolved Appointments', value: '4', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Daniel Charles Bishop' },
    { name: 'Disqualified', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Daniel Charles Bishop' },
    { name: 'Disqualification Exception', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Daniel Charles Bishop' },
    { name: 'Address', value: 'Lover Cottage, School Road Lover, Salisbury, Wiltshire, SP5 2PW', source: 'Creditsafe', directorName: 'Daniel Charles Bishop' },
    
    // TORRIDGE VALE LTD
    { name: 'Start Date', value: '19/07/2000', source: 'Creditsafe', directorName: 'TORRIDGE VALE LTD' },
    { name: 'End Date', value: '15/11/2019', source: 'Creditsafe', directorName: 'TORRIDGE VALE LTD' },
    { name: 'Position', value: 'CORPORATE BODY', source: 'Creditsafe', directorName: 'TORRIDGE VALE LTD' },
    { name: 'Gender', value: 'Unknown', source: 'Creditsafe', directorName: 'TORRIDGE VALE LTD' },
    { name: 'Date of Birth', value: '-', source: 'Creditsafe', directorName: 'TORRIDGE VALE LTD' },
    { name: 'Nationality', value: 'United Kingdom', source: 'Creditsafe', directorName: 'TORRIDGE VALE LTD' },
    { name: 'Occupation', value: 'CORPORATE BODY', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'TORRIDGE VALE LTD' },
    { name: 'Present Appointments', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'TORRIDGE VALE LTD' },
    { name: 'Previous Appointments', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'TORRIDGE VALE LTD' },
    { name: 'Dissolved Appointments', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'TORRIDGE VALE LTD' },
    { name: 'Disqualified', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'TORRIDGE VALE LTD' },
    { name: 'Disqualification Exception', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'TORRIDGE VALE LTD' },
    { name: 'Address', value: 'Middle Barlington Farm, Roborough, Winkleigh, Devon, EX19 8AG', source: 'Creditsafe', directorName: 'TORRIDGE VALE LTD' },
    
    // Gideon James Bishop
    { name: 'Start Date', value: '16/03/1998', source: 'Creditsafe', directorName: 'Gideon James Bishop' },
    { name: 'End Date', value: '09/02/2001', source: 'Creditsafe', directorName: 'Gideon James Bishop' },
    { name: 'Position', value: 'SALES DIRECTOR', source: 'Creditsafe', directorName: 'Gideon James Bishop' },
    { name: 'Gender', value: 'Male', source: 'Creditsafe', directorName: 'Gideon James Bishop' },
    { name: 'Date of Birth', value: '01/06/1970', source: 'Creditsafe', directorName: 'Gideon James Bishop' },
    { name: 'Nationality', value: 'British', source: 'Creditsafe', directorName: 'Gideon James Bishop' },
    { name: 'Occupation', value: 'SALES DIRECTOR', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Gideon James Bishop' },
    { name: 'Present Appointments', value: '2', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Gideon James Bishop' },
    { name: 'Previous Appointments', value: '4', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Gideon James Bishop' },
    { name: 'Dissolved Appointments', value: '3', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Gideon James Bishop' },
    { name: 'Disqualified', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Gideon James Bishop' },
    { name: 'Disqualification Exception', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Gideon James Bishop' },
    { name: 'Address', value: 'School Road, Lover, Salisbury, Wiltshire, SP5 2PW', source: 'Creditsafe', directorName: 'Gideon James Bishop' },
    
    // Ian Peter Vine
    { name: 'Start Date', value: '16/03/1998', source: 'Creditsafe', directorName: 'Ian Peter Vine' },
    { name: 'End Date', value: '24/06/2002', source: 'Creditsafe', directorName: 'Ian Peter Vine' },
    { name: 'Position', value: 'DIRECTOR', source: 'Creditsafe', directorName: 'Ian Peter Vine' },
    { name: 'Gender', value: 'Male', source: 'Creditsafe', directorName: 'Ian Peter Vine' },
    { name: 'Date of Birth', value: '01/07/1964', source: 'Creditsafe', directorName: 'Ian Peter Vine' },
    { name: 'Nationality', value: 'British', source: 'Creditsafe', directorName: 'Ian Peter Vine' },
    { name: 'Occupation', value: 'DIRECTOR', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Ian Peter Vine' },
    { name: 'Present Appointments', value: '2', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Ian Peter Vine' },
    { name: 'Previous Appointments', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Ian Peter Vine' },
    { name: 'Dissolved Appointments', value: '4', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Ian Peter Vine' },
    { name: 'Disqualified', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Ian Peter Vine' },
    { name: 'Disqualification Exception', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Ian Peter Vine' },
    { name: 'Address', value: 'High Hopes, School Road, Lover, Salisbury, Wiltshire, SP5 2PW', source: 'Creditsafe', directorName: 'Ian Peter Vine' },
    
    // Roger Charles Bishop
    { name: 'Start Date', value: '16/03/1998', source: 'Creditsafe', directorName: 'Roger Charles Bishop' },
    { name: 'End Date', value: '09/02/2001', source: 'Creditsafe', directorName: 'Roger Charles Bishop' },
    { name: 'Position', value: 'MANAGING DIRECTOR', source: 'Creditsafe', directorName: 'Roger Charles Bishop' },
    { name: 'Gender', value: 'Male', source: 'Creditsafe', directorName: 'Roger Charles Bishop' },
    { name: 'Date of Birth', value: '01/12/1939', source: 'Creditsafe', directorName: 'Roger Charles Bishop' },
    { name: 'Nationality', value: 'British', source: 'Creditsafe', directorName: 'Roger Charles Bishop' },
    { name: 'Occupation', value: 'MANAGING DIRECTOR', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Roger Charles Bishop' },
    { name: 'Present Appointments', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Roger Charles Bishop' },
    { name: 'Previous Appointments', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Roger Charles Bishop' },
    { name: 'Dissolved Appointments', value: '3', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Roger Charles Bishop' },
    { name: 'Disqualified', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Roger Charles Bishop' },
    { name: 'Disqualification Exception', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Roger Charles Bishop' },
    { name: 'Address', value: 'Lover Cottage, School Road, Lover, Salisbury, Wiltshire, SP5 2PW', source: 'Creditsafe', directorName: 'Roger Charles Bishop' },
    
    // Michael John Mitchell
    { name: 'Start Date', value: '22/09/1997', source: 'Creditsafe', directorName: 'Michael John Mitchell' },
    { name: 'End Date', value: '22/04/2020', source: 'Creditsafe', directorName: 'Michael John Mitchell' },
    { name: 'Position', value: 'SECRETARY', source: 'Creditsafe', directorName: 'Michael John Mitchell' },
    { name: 'Gender', value: 'Male', source: 'Creditsafe', directorName: 'Michael John Mitchell' },
    { name: 'Date of Birth', value: '01/09/1970', source: 'Creditsafe', directorName: 'Michael John Mitchell' },
    { name: 'Nationality', value: 'British', source: 'Creditsafe', directorName: 'Michael John Mitchell' },
    { name: 'Occupation', value: 'SECRETARY', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Michael John Mitchell' },
    { name: 'Present Appointments', value: '3', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Michael John Mitchell' },
    { name: 'Previous Appointments', value: '2', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Michael John Mitchell' },
    { name: 'Dissolved Appointments', value: '5', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Michael John Mitchell' },
    { name: 'Disqualified', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Michael John Mitchell' },
    { name: 'Disqualification Exception', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'Michael John Mitchell' },
    { name: 'Address', value: '82 St John Street, London, EC1M 4JN', source: 'Creditsafe', directorName: 'Michael John Mitchell' },
    
    // LONDON LAW SERVICES LIMITED
    { name: 'Start Date', value: '19/03/2020', source: 'Creditsafe', directorName: 'LONDON LAW SERVICES LIMITED' },
    { name: 'End Date', value: '22/04/2020', source: 'Creditsafe', directorName: 'LONDON LAW SERVICES LIMITED' },
    { name: 'Position', value: 'SECRETARY', source: 'Creditsafe', directorName: 'LONDON LAW SERVICES LIMITED' },
    { name: 'Gender', value: 'Unknown', source: 'Creditsafe', directorName: 'LONDON LAW SERVICES LIMITED' },
    { name: 'Date of Birth', value: '-', source: 'Creditsafe', directorName: 'LONDON LAW SERVICES LIMITED' },
    { name: 'Nationality', value: 'United Kingdom', source: 'Creditsafe', directorName: 'LONDON LAW SERVICES LIMITED' },
    { name: 'Occupation', value: 'SECRETARY', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'LONDON LAW SERVICES LIMITED' },
    { name: 'Present Appointments', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'LONDON LAW SERVICES LIMITED' },
    { name: 'Previous Appointments', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'LONDON LAW SERVICES LIMITED' },
    { name: 'Dissolved Appointments', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'LONDON LAW SERVICES LIMITED' },
    { name: 'Disqualified', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'LONDON LAW SERVICES LIMITED' },
    { name: 'Disqualification Exception', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'LONDON LAW SERVICES LIMITED' },
    { name: 'Address', value: '82 St John Street, London, EC1M 4JN', source: 'Creditsafe', directorName: 'LONDON LAW SERVICES LIMITED' },
    
    // LONDON LAW SECRETARIAL LIMITED
    { name: 'Start Date', value: '22/04/2020', source: 'Creditsafe', directorName: 'LONDON LAW SECRETARIAL LIMITED' },
    { name: 'End Date', value: '-', source: 'Creditsafe', directorName: 'LONDON LAW SECRETARIAL LIMITED' },
    { name: 'Position', value: 'SECRETARY', source: 'Creditsafe', directorName: 'LONDON LAW SECRETARIAL LIMITED' },
    { name: 'Gender', value: 'Unknown', source: 'Creditsafe', directorName: 'LONDON LAW SECRETARIAL LIMITED' },
    { name: 'Date of Birth', value: '-', source: 'Creditsafe', directorName: 'LONDON LAW SECRETARIAL LIMITED' },
    { name: 'Nationality', value: 'United Kingdom', source: 'Creditsafe', directorName: 'LONDON LAW SECRETARIAL LIMITED' },
    { name: 'Occupation', value: 'SECRETARY', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'LONDON LAW SECRETARIAL LIMITED' },
    { name: 'Present Appointments', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'LONDON LAW SECRETARIAL LIMITED' },
    { name: 'Previous Appointments', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'LONDON LAW SECRETARIAL LIMITED' },
    { name: 'Dissolved Appointments', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'LONDON LAW SECRETARIAL LIMITED' },
    { name: 'Disqualified', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'LONDON LAW SECRETARIAL LIMITED' },
    { name: 'Disqualification Exception', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green', directorName: 'LONDON LAW SECRETARIAL LIMITED' },
    { name: 'Address', value: '82 St John Street, London, EC1M 4JN', source: 'Creditsafe', directorName: 'LONDON LAW SECRETARIAL LIMITED' },
  ],
  'BRAEFORGE LIMITED - Identification Number': [
    { name: 'identifier', value: 'GB-0-03437953', source: 'Creditsafe' },
    { name: 'identifierType', value: 'PROV_INT_ID', source: 'Creditsafe' },
    { name: 'identifier', value: '3437953', source: 'Creditsafe' },
    { name: 'identifierType', value: 'REG', source: 'Creditsafe' },
    { name: 'identifier', value: 'GB003/0/03437953', source: 'Creditsafe' },
    { name: 'identifierType', value: 'OTHE', source: 'Creditsafe' },
    { name: 'identifier', value: 'UK03095500', source: 'Creditsafe' },
    { name: 'identifierType', value: 'OTHE', source: 'Creditsafe' },
  ],
  'BRAEFORGE LIMITED - Legal Form': [
    { name: 'code', value: 'LTD', source: 'Creditsafe' },
    { name: 'legacyCode', value: 'LTD', source: 'Creditsafe' },
    { name: 'localDescription', value: 'Private limited with Share Capital', source: 'Creditsafe' },
  ],
  'BRAEFORGE LIMITED - Registration Data': [
    { name: 'inscriptionDate', value: '22/09/1997', source: 'Creditsafe' },
  ],
  'BRAEFORGE LIMITED - Annual Accounts': [
    { name: 'year', value: '2022', source: 'Creditsafe' },
    { name: 'date', value: '20/09/2022', source: 'Creditsafe' },
  ],
  'BRAEFORGE LIMITED - Next Accounts Due Date': [
    { name: 'year', value: '2023', source: 'Creditsafe' },
    { name: 'date', value: '28/03/2023', source: 'Creditsafe' },
  ],
  'SAMSUNG SDS CO., LTD.': [
    { name: 'Industry Classification', value: 'NACE2', source: 'KED' },
    { name: 'Corporate Purpose', value: '—', source: 'KED' },
    { name: 'Activity Description', value: 'Computer system consultancy activities', source: 'KED' },
    { name: 'SIC CODE', value: '7373', source: 'KED', isEnriched: true },
    // Affiliated Company 1
    { name: 'Company Name', value: 'SAMSUNG ELECTRONICS CO., LTD.', source: 'KED', isEnriched: true },
    { name: 'Representative Name', value: 'Ki, Heon-jae', source: 'KED', isEnriched: true },
    { name: 'Business Number', value: '124-81-00998', source: 'KED', isEnriched: true },
    { name: 'Industry Description', value: 'Manufacture of Mobile Phone', source: 'KED', isEnriched: true },
    { name: 'Account Date', value: '31-12-2021', source: 'KED', isEnriched: true },
    { name: 'Total Assets', value: '25,11,12,184', source: 'KED', isEnriched: true },
    { name: 'Capital', value: '19,31,93,732', source: 'KED', isEnriched: true },
    { name: 'Sales Amount', value: '19,97,44,705', source: 'KED', isEnriched: true },
    { name: 'Net Profit', value: '3,09,70,954', source: 'KED', isEnriched: true },
    // Affiliated Company 2
    { name: 'Company Name', value: 'SAMSUNG DISPLAY CO., LTD.', source: 'KED', isEnriched: true },
    { name: 'Representative Name', value: 'Ye, Ui-sang', source: 'KED', isEnriched: true },
    { name: 'Business Number', value: '142-81-45237', source: 'KED', isEnriched: true },
    { name: 'Industry Description', value: 'Manufacture of liquid crystal Flat Display Boards', source: 'KED', isEnriched: true },
    { name: 'Account Date', value: '31-12-2021', source: 'KED', isEnriched: true },
    { name: 'Total Assets', value: '5,49,67,156', source: 'KED', isEnriched: true },
    { name: 'Capital', value: '4,58,85,419', source: 'KED', isEnriched: true },
    { name: 'Sales Amount', value: '2,87,55,975', source: 'KED', isEnriched: true },
    { name: 'Net Profit', value: '27,70,060', source: 'KED', isEnriched: true },
    // Affiliated Company 3
    { name: 'Company Name', value: 'SAMSUNG C&T CORPORATION', source: 'KED', isEnriched: true },
    { name: 'Representative Name', value: 'Koo, Jae-jin', source: 'KED', isEnriched: true },
    { name: 'Business Number', value: '202-81-91237', source: 'KED', isEnriched: true },
    { name: 'Industry Description', value: 'Industrial and Similar Industrial Building Construction', source: 'KED', isEnriched: true },
    { name: 'Account Date', value: '31-12-2021', source: 'KED', isEnriched: true },
    { name: 'Total Assets', value: '4,41,80,918', source: 'KED', isEnriched: true },
    { name: 'Capital', value: '2,84,08,025', source: 'KED', isEnriched: true },
    { name: 'Sales Amount', value: '2,11,20,591', source: 'KED', isEnriched: true },
    { name: 'Net Profit', value: '19,16,891', source: 'KED', isEnriched: true },
  ],
  'BUTALI S.P.A.': [
    { name: 'Industry Classification 1', value: 'NACE2', source: 'CERVED' },
    { name: 'Industry Classification 2', value: 'ATECO', source: 'CERVED' },
    { name: 'Corporate Purpose', value: 'LA SOCIETA\' HA PER OGGETTO LE SEGUENTI ATTIVITA\':, - LA PRODUZIONE E LA COMPRAVENDITA ALL\'INGROSSO ED AL MINUTO DI, ELETTRODOMESTICI, MOBILI COMPONIBILI, ARREDI PER LA CASA O UFFICI, CASALINGHI E, OGNI ARTICOLO PER LA CASA, STUFE A GAS E KEROSENE, RADIO, TELEVISORI, MONITOR,, VIDEOREGISTRATORI, ELETTRONICA DI CONSUMO (HI-FI, AUTORADIO, ECC.) TELEFONIA E, RELATIVI ACCESSORI, COMPUTERS, MATERIALE ACCESSORIO E PROGRAMMI DI INFORMATICA,, CASSETTE AUDIO E VIDEO, COMPACT DISC E DVD, VIDEOCAMERE, APPARECCHI FOTOGRAFICI, E ACCESSORI ED OGNI APPARECCHIATURA CONNESSA ALL\'ELETTRICITA\' ED ELETTRONICA,, ARTICOLI DA REGALO, ARTICOLI DI ABBIGLIAMENTO ED ACCESSORI, ARTICOLI DI, CARTOLERIA, PRODOTTI DI EDITORIA IN GENERE; SERVIZI E PRESTAZIONI DI ASSISTENZA, ALLA CLIENTELA COMUNQUE INERENTI E/O CONSEGUENTI ALLO SVOLGIMENTO DELLE, PREDETTE ATTIVITA\';, - LA COMPRAVENDITA ALL\'INGROSSO ED AL MINUTO DI PRODOTTI ALIMENTARI IN GENERE E, DI CARBURANTI E LUBRIFICANTI;, - LA GESTIONE DI AZIENDE AVENTI L\'OGGETTO DI CUI SOPRA., LA SOCIETA\' PUO\' APRIRE E GESTIRE NEGOZI IN ITALIA PER LA VENDITA DEGLI, ARTICOLI DI CUI SOPRA MUNENDOSI DELLE NECESSARIE LICENZE ED AUTORIZZAZIONI., LA SOCIETA\' POTRA\' ALTRESI\' ASSUMERE PARTECIPAZIONI DI ALTRE SOCIETA\' DI, QUALUNQUE FORMA, ANCHE CONSORTILI, AVENTI OGGETTO COMPLEMENTARE, STRUMENTALE,, AFFINE O ANALOGO AL PROPRIO, EFFETTUARE FINANZIAMENTI ALLE STESSE SOCIETA\',, PARTECIPARE ED ACCORDARE FIDEJUSSIONI ED AVALLI NELL\'INTERESSE DELLE MEDESIME., LA SOCIETA\' POTRA\' SVOLGERE L\'ATTIVITA\' DI COORDINAMENTO TECNICO-FINANZIARIO ED, AMMINISTRATIVO DELLE SOCIETA\', ENTI, IMPRESE, CONSORZI ED ASSOCIAZIONI NELLE, QUALI PARTECIPA O E\' INTERESSATA DIRETTAMENTE OD INDIRETTAMENTE ANCHE TRAMITE, PROPRIE PARTECIPATE., LA SOCIETA\' POTRA\' EROGARE FINANZIAMENTI ESCLUSIVAMENTE A SOCIETA\', ENTI,, IMPRESE, CONSORZI ED ASSOCIAZIONI NELLE QUALI PARTECIPA O E\' INTERESSATA, DIRETTAMENTE OD INDIRETTAMENTE ANCHE TRAMITE PROPRIE PARTECIPATE., LA SOCIETA\' POTRA\' CONCEDERE FIDEIUSSIONI, PRESTARE AVALLI OD OGNI ALTRA, GARANZIA IN GENERE, ANCHE SU BENI SOCIETARI, MA SOLO A FAVORE DI SOCIETA\', CONTROLLATE, COME DEFINITE AI SENSI DELL\'ARTICOLO 2359 N. 1 DEL C.C, O, COLLEGATE., LA SOCIETA\' POTRA\' COMPIERE COMUNQUE TUTTE LE OPERAZIONI FINANZIARIE,, MOBILIARI, IMMOBILIARI NECESSARIE OD UTILI, STRUMENTALI O CONNESSE, PER IL, RAGGIUNGIMENTO DEI FINI SOCIALI COMPRESA L\'ASSUNZIONE DI PARTECIPAZIONI OD, INTERESSENZE IN SOCIETA\', ENTI, IMPRESE, CONSORZI O ASSOCIAZIONI, AVENTI, OGGETTO SOCIALE AFFINE, COMPLEMENTARE O STRATEGICAMENTE UTILE., SONO SPECIFICATAMENTE ESCLUSE DALL\'ATTIVITA\' SOCIALE TUTTE QUELLE RISERVATE AI, SENSI DELLA LEGGE 1/91, LEGGE 197/91 E DEL D.LGS. 385/93 E SUCCESSIVE, MODIFICAZIONI E COMUNQUE OGNI OPERAZIONE FINANZIARIA NEI CONFRONTI DEL, PUBBLICO.', source: 'CERVED' },
    { name: 'Activity Description', value: 'Commercio al dettaglio in esercizi non specializzati di computer, periferiche, attrezzature per le telecomunicazioni, elettronica di consumo audio e video, elettrodomestici', source: 'CERVED' },
  ],
  'Etude Orlando S.à r.l.': [
    { name: 'Industry Classification 1', value: 'NACELUX', source: 'CREDITSAFE' },
    { name: 'Industry Classification 2', value: 'NACE2', source: 'CREDITSAFE' },
    { name: 'Corporate Purpose', value: '—', source: 'CREDITSAFE' },
    { name: 'Activity Description', value: '—', source: 'CREDITSAFE' },
    { name: 'activityDescription', value: 'Barristers and Solicitors', source: 'CREDITSAFE', isEnriched: true },
  ],
  'RENAULT SAS': [
    { name: 'Industry Classification 1', value: 'NACE2', source: 'ELLISPHERE' },
    { name: 'Industry Classification 2', value: 'APE2008', source: 'ELLISPHERE' },
    { name: 'Corporate Purpose', value: 'L\'industrie, le commerce automobile, tous services S\'y rapportant, soit directement, soit par l\'intermédiaire de toutes sociétés, la gestion de valeurs mobilières (titres de participation et de placement) et toutes opérations financières, immobilières et commerciales s\'y rattachant. Commissionnaire de transport', source: 'ELLISPHERE' },
    { name: 'Activity Description', value: 'Activity carried: La société est spécialisée dans la vente de véhicules automobiles et des pièces détachées ainsi que la réparation, l\'entretien, la maintenance des véhicules automobiles à savoir le changement de pare brise, contrôle technique, peinture, réparation de carrosserie...', source: 'ELLISPHERE' },
    { name: 'industryAgreement', value: 'Convention collective nationale des ingénieurs et cadres de la métallurgie', source: 'ELLISPHERE', isEnriched: true },
    { name: 'secondaryActivityCode1', value: '8559A', source: 'ELLISPHERE', isEnriched: true },
    { name: 'secondaryActivityDescription1', value: 'Adults\' in-service training', source: 'ELLISPHERE', isEnriched: true },
    { name: 'secondaryActivityCode2', value: '4511Z', source: 'ELLISPHERE', isEnriched: true },
    { name: 'secondaryActivityDescription2', value: 'Sale of cars and light motor vehicles', source: 'ELLISPHERE', isEnriched: true },
    { name: 'secondaryActivityCode3', value: '7120B', source: 'ELLISPHERE', isEnriched: true },
    { name: 'secondaryActivityDescription3', value: 'Analyses, essays and technical inspections', source: 'ELLISPHERE', isEnriched: true },
    { name: 'secondaryActivityCode4', value: '8211Z', source: 'ELLISPHERE', isEnriched: true },
    { name: 'secondaryActivityDescription4', value: 'Combined office administrative service activities', source: 'ELLISPHERE', isEnriched: true },
    { name: 'secondaryActivityCode5', value: '4532Z', source: 'ELLISPHERE', isEnriched: true },
    { name: 'secondaryActivityDescription5', value: 'Retail trade of motor vehicle parts and accessories', source: 'ELLISPHERE', isEnriched: true },
  ]
};

interface Subsection {
  title: string;
  data: DataField[];
}

interface BoardDirector {
  name: string;
  startDate: string;
  endDate: string;
  position: string;
  gender: string;
  dob: string;
  nationality: string;
  occupation: string;
  presentAppts: string;
  previousAppts: string;
  dissolvedAppts: string;
  disqualified: string;
  disqualException: string;
  address: string;
}

interface BankruptcyAsCreditor {
  date: string;
  defendant: string;
  regNo: string;
  currency: string;
  amount: string;
}

interface GroupCompany {
  companyName: string;
  registrationNumber: string;
  country: string;
  ownershipPercentage: string;
  ownershipType: string;
}

interface EmployeeData {
  year: string;
  totalEmployees: string;
  type: string;
}

interface ShareholderData {
  basicInfo: DataField[];
  shareInfo: {
    sectionName: string;
    fields: DataField[];
  };
}

interface ShareholdingCompany {
  name: string;
  registrationNumber: string;
  identifier1: string;
  identifier2: string;
  fullAddress: string;
  postcode: string;
  countryCode: string;
  countryName: string;
}

interface ExternalEvent {
  sno: string;
  eventType: string;
  description: string;
}

interface SectionProps {
  title: string;
  data: DataField[];
  pageNumber: number;
  totalPages: number;
  subsections?: Subsection[];
  summary?: string[];
  companyName?: string;
  boardDirectors?: BoardDirector[];
  boardInsight?: string;
  bankruptciesAsCreditorData?: BankruptcyAsCreditor[];
  ultimateParentData?: GroupCompany[];
  groupCompaniesData?: GroupCompany[];
  employeesData?: EmployeeData[];
  mortgageDetailsData?: DataField[];
  shareholdersData?: ShareholderData[];
  shareholdingCompanies?: ShareholdingCompany[];
  insight?: string;
  externalEventsData?: ExternalEvent[];
}

function Section({ title, data, pageNumber, totalPages, subsections, summary, companyName, boardDirectors, boardInsight, bankruptciesAsCreditorData, ultimateParentData, groupCompaniesData, employeesData, mortgageDetailsData, shareholdersData, shareholdingCompanies, insight, externalEventsData }: SectionProps) {
  // Calculate enriched fields count from data and subsections
  let enrichedFieldsCount = data.filter(field => field.isEnriched || (field.isHighlighted && field.highlightColor === 'green')).length;
  if (subsections) {
    subsections.forEach(sub => {
      enrichedFieldsCount += sub.data.filter(field => field.isEnriched || (field.isHighlighted && field.highlightColor === 'green')).length;
    });
  }
  const hasEnrichedFields = enrichedFieldsCount > 0;
  
  // Determine indicator color
  const indicatorColor = hasEnrichedFields ? 'bg-green-600' : 'bg-blue-600';
  
  return (
    <div className="pdf-page">
      <div className="pdf-page-content">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3 flex-1">
            <div className={`w-4 h-4 ${indicatorColor} rounded-full flex-shrink-0`}></div>
            <div className="flex items-center gap-3">
              <h3 className="text-gray-900" style={{ fontSize: '20px', fontWeight: '600' }}>
                {title}
              </h3>
              {title === 'BoardComposition' && companyName === 'BRAEFORGE LIMITED' && (
                <span className="text-green-600" style={{ fontSize: '14px' }}>
                  +182 new fields
                </span>
              )}
              {title !== 'BoardComposition' && enrichedFieldsCount > 0 && (
                <span className="text-green-600" style={{ fontSize: '14px' }}>
                  +{enrichedFieldsCount} new fields
                </span>
              )}
            </div>
          </div>
        </div>
        
        {/* Board Composition section - Special rendering with director names as headings */}
        {title === 'BoardComposition' && data.length > 0 && (() => {
          // Group data by director name
          const directorGroups: { [key: string]: any[] } = {};
          const directorOrder = [
            'Mr Arthur Eugene Dunne',
            'CBW AUDIT LIMITED',
            'David Roy Terry',
            'Graham Andrew Frank Smith',
            'Robert Paul Bentley',
            'Bernard William Plumb',
            'AED CONSULTANCY LIMITED',
            'Daniel Charles Bishop',
            'TORRIDGE VALE LTD',
            'Gideon James Bishop',
            'Ian Peter Vine',
            'Roger Charles Bishop',
            'Michael John Mitchell',
            'LONDON LAW SERVICES LIMITED',
            'LONDON LAW SECRETARIAL LIMITED'
          ];

          data.forEach((field: any) => {
            if (field.directorName) {
              if (!directorGroups[field.directorName]) {
                directorGroups[field.directorName] = [];
              }
              directorGroups[field.directorName].push(field);
            }
          });

          return (
            <div className="space-y-6">
              {directorOrder.map((directorName) => {
                const directorData = directorGroups[directorName];
                if (!directorData || directorData.length === 0) return null;

                return (
                  <div key={directorName} className="mb-6">
                    {/* Director Name Heading */}
                    <h4 className="text-gray-900 mb-3 bg-gray-50 px-4 py-3 border border-gray-300 rounded" style={{ fontSize: '16px', fontWeight: '600' }}>
                      {directorName}
                    </h4>
                    
                    {/* Director Data Table */}
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Field Name</th>
                          <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Value</th>
                          <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Source</th>
                        </tr>
                      </thead>
                      <tbody>
                        {directorData.map((field, index) => {
                          const shouldHighlight = field.isEnriched || (field.isHighlighted && field.highlightColor === 'green');
                          return (
                            <tr key={index} className="hover:bg-gray-50">
                              <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                                {shouldHighlight ? (
                                  <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0"></div>
                                    <span className="text-green-600">{field.name}</span>
                                  </div>
                                ) : (
                                  <span className="text-gray-800">{field.name}</span>
                                )}
                              </td>
                              <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px', fontWeight: '500' }}>
                                <span className={shouldHighlight ? 'text-green-600' : 'text-gray-900'}>
                                  {field.value}
                                </span>
                              </td>
                              <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                                <span className={shouldHighlight ? 'text-green-600' : 'text-gray-600'}>
                                  {field.source}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>
          );
        })()}

        {/* Bankruptcies section - Special rendering for BRAEFORGE LIMITED */}
        {title === 'Bankruptcies' && companyName === 'BRAEFORGE LIMITED' && data.length > 0 && (() => {
          return (
            <>
              {/* Main Bankruptcies Table */}
              <div className="mb-6">
                <h3 className="mb-4" style={{ fontSize: '18px', fontWeight: '600', color: '#000000' }}>
                  Bankruptcy Analysis
                </h3>
                <div style={{ backgroundColor: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', border: '1px solid #E5E7EB' }}>
                  <table className="w-full border-collapse">
                      <thead style={{ backgroundColor: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                        <tr>
                          <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Field Name</th>
                          <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Value</th>
                          <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Source</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.map((field, index) => {
                          const shouldHighlight = field.isEnriched || (field.isHighlighted && field.highlightColor === 'green');
                          return (
                            <tr key={index} style={{ borderBottom: index < data.length - 1 ? '1px solid #E5E7EB' : 'none' }} className="hover:bg-gray-50">
                              <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                {shouldHighlight ? (
                                  <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0"></div>
                                    <span className="text-green-600">{field.name}</span>
                                  </div>
                                ) : (
                                  <span className="text-gray-800">{field.name}</span>
                                )}
                              </td>
                              <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                <span className={shouldHighlight ? 'text-green-600' : 'text-gray-900'}>
                                  {field.value}
                                </span>
                              </td>
                              <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                <span className={shouldHighlight ? 'text-green-600' : 'text-gray-600'}>
                                  {field.source}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
              </div>

              {/* Insight Section */}
              <div className="mb-6" style={{ backgroundColor: '#E8F5E9', borderRadius: '8px', overflow: 'hidden' }}>
                <div className="p-6">
                  <h3 className="mb-4" style={{ fontSize: '18px', fontWeight: '600', color: '#2E7D32' }}>
                    Insight
                  </h3>
                  <h4 className="mb-4" style={{ fontSize: '14px', fontWeight: '600', color: '#2E7D32' }}>
                    COURT FILINGS TIMELINE
                  </h4>
                  <div className="space-y-3" style={{ fontSize: '14px', color: '#2E7D32' }}>
                    <p style={{ lineHeight: '1.6' }}>
                      <strong>First Filing:</strong> January 20, 2023 (Case: CR-2023-MAN-000071)
                    </p>
                    <p style={{ lineHeight: '1.6' }}>
                      <strong>Second Filing:</strong> February 3, 2023 (Case: CR-2023-MAN-000137)
                    </p>
                    <p style={{ lineHeight: '1.6' }}>
                      <strong>Administrator Appointed:</strong> February 16, 2023
                    </p>
                    <p style={{ lineHeight: '1.6', marginTop: '1rem' }}>
                      <strong>Timeline:</strong> 27 days from first filing to appointment
                    </p>
                    <p style={{ lineHeight: '1.6' }}>
                      <strong>Pattern:</strong> Two filings within 14 days indicate escalating proceedings
                    </p>
                    <p style={{ lineHeight: '1.6', marginTop: '1rem' }}>
                      <strong>Key Insight:</strong> Multiple court filings suggest contested or complex 
                      insolvency rather than straightforward administration. Extended 
                      timeline provided 27-day early warning period before formal 
                      appointment.
                    </p>
                  </div>
                </div>
              </div>
            </>
          );
        })()}

        {/* Bankruptcies as Creditor section - Special rendering for BRAEFORGE LIMITED */}
        {title === 'BankruptciesAsCreditor' && companyName === 'BRAEFORGE LIMITED' && (() => {
          return (
            <>
              {/* Main Bankruptcies as Creditor Table */}
              <div className="mb-6">
                <h3 className="mb-4" style={{ fontSize: '18px', fontWeight: '600', color: '#000000' }}>
                  Bankruptcies as Creditor
                </h3>
                <div style={{ backgroundColor: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', border: '1px solid #E5E7EB' }}>
                  <table className="w-full border-collapse">
                      <thead style={{ backgroundColor: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                        <tr>
                          <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Date</th>
                          <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Defendant</th>
                          <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Reg. No.</th>
                          <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Currency</th>
                          <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid #E5E7EB' }} className="hover:bg-gray-50">
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-900">13/08/2019</span>
                          </td>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-900">R K Patel & Sons (UK) Limited</span>
                          </td>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-green-600">9601356</span>
                          </td>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-900">GBP</span>
                          </td>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-900">746</span>
                          </td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-900">20/05/2010</span>
                          </td>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-900">Mochachino's Limited</span>
                          </td>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-green-600">6265408</span>
                          </td>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-900">GBP</span>
                          </td>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-900">1552</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
              </div>

              {/* Insight Section */}
              <div className="mb-6" style={{ backgroundColor: '#E8F5E9', borderRadius: '8px', overflow: 'hidden' }}>
                <div className="p-6">
                  <p style={{ fontSize: '14px', color: '#2E7D32', lineHeight: '1.6' }}>
                    <strong>Insight :</strong> Two cases — one in 2019 (£746) against R K Patel & Sons (UK) Ltd, and one in 2010 (£1,552) against Mochachino's Ltd. Helps to Look up details in UK Companies House. Without reg number, there can be potential duplicates
                  </p>
                </div>
              </div>
            </>
          );
        })()}

        {/* Bankruptcies as Creditor section - Special rendering for SPEYMALT WHISKY DISTRIBUTORS LIMITED */}
        {title === 'BankruptciesAsCreditor' && companyName !== 'BRAEFORGE LIMITED' && (() => {
          // Use prop data if available, otherwise use hardcoded fallback data
          const bankruptcyData = (bankruptciesAsCreditorData && bankruptciesAsCreditorData.length > 0) 
            ? bankruptciesAsCreditorData 
            : [{ date: '08/03/2016', defendant: 'Gifts 2 Drink Limited', regNo: '6951324', currency: 'GBP', amount: '24,283' }];
          
          const insightText = insight || 'Helps to Look up details in UK Companies House. Without reg number, there can be potential duplicates';
          
          return (
            <>
              {/* Main Bankruptcies as Creditor Table */}
              <div className="mb-6">
                <h3 className="mb-4" style={{ fontSize: '18px', fontWeight: '600', color: '#000000' }}>
                  Bankruptcies as Creditor
                </h3>
                <div style={{ backgroundColor: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', border: '1px solid #E5E7EB' }}>
                  <table className="w-full border-collapse">
                      <thead style={{ backgroundColor: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                        <tr>
                          <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Date</th>
                          <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Defendant</th>
                          <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Reg. No.</th>
                          <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Currency</th>
                          <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bankruptcyData.map((item, index) => (
                          <tr key={index} className="hover:bg-gray-50">
                            <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                              <span className="text-gray-900">{item.date}</span>
                            </td>
                            <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                              <span className="text-gray-900">{item.defendant}</span>
                            </td>
                            <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                              <span className="text-green-600">{item.regNo}</span>
                            </td>
                            <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                              <span className="text-gray-900">{item.currency}</span>
                            </td>
                            <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                              <span className="text-gray-900">{item.amount}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
              </div>

              {/* Insight Section */}
              <div className="mb-6" style={{ backgroundColor: '#E8F5E9', borderRadius: '8px', overflow: 'hidden' }}>
                <div className="p-6">
                  <p style={{ fontSize: '14px', color: '#2E7D32', lineHeight: '1.6' }}>
                    <strong>Insight :</strong> {insightText}
                  </p>
                </div>
              </div>
            </>
          );
        })()}

        {/* External Events section - Special rendering for SPEYMALT WHISKY DISTRIBUTORS LIMITED */}
        {title === 'ExternalEvents' && companyName === 'SPEYMALT WHISKY DISTRIBUTORS LIMITED' && externalEventsData && externalEventsData.length > 0 && (() => {
          return (
            <>
              {/* External Events Table */}
              <div className="mb-6">
                <div style={{ backgroundColor: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', border: '1px solid #E5E7EB' }}>
                  <table className="w-full border-collapse">
                    <thead style={{ backgroundColor: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                      <tr>
                        <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600', width: '10%' }}>S.No</th>
                        <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600', width: '30%' }}>Event Type</th>
                        <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600', width: '60%' }}>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {externalEventsData.map((event, index) => (
                        <tr key={index} className="hover:bg-gray-50" style={{ borderBottom: index < externalEventsData.length - 1 ? '1px solid #E5E7EB' : 'none' }}>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-900">{event.sno}</span>
                          </td>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-900">{event.eventType}</span>
                          </td>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-900">{event.description}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          );
        })()}

        {/* Mortgages section - Special rendering for SPEYMALT WHISKY DISTRIBUTORS LIMITED */}
        {title === 'Mortgages' && companyName === 'SPEYMALT WHISKY DISTRIBUTORS LIMITED' && (() => {
          // Mortgage details data
          const mortgagesData = mortgageDetailsData || [
            { created: '2020-07-09', registered: '2020-07-22', satisfied: 'nan', status: 'OUTSTANDING', personsEntitled: 'BARCLAYS BANK PLC', details: 'CONTAINS FIXED CHARGE.CONTAINS FLOATINGCHARGE.CONTAINS NEGATIVE PLEDGE.' },
            { created: '2020-07-02', registered: '2020-07-03', satisfied: 'nan', status: 'OUTSTANDING', personsEntitled: 'BARCLAYS BANK PLC', details: 'CONTAINS FLOATING CHARGE.FLOATING CHARGE COVERS ALL THE PROPERTY OR UNDERTAKINGOF THE COMPANY.CONTAINS NEGATIVE PLEDGE.' },
            { created: '2014-08-25', registered: '2014-09-06', satisfied: '2020-06-24', status: 'SATISFIED', personsEntitled: 'CLYDESDALE BANK PLC', details: 'CONTAINS FLOATING CHARGE.FLOATING CHARGE COVERS ALL THE PROPERTY OR UNDERTAKINGOF THE COMPANY.CONTAINS NEGATIVE PLEDGE.' },
            { created: '1978-02-07', registered: '1978-02-16', satisfied: '2004-08-24', status: 'SATISFIED', personsEntitled: 'CLYDESDALE BANK PUBLIC LIMITED COMPANY', details: 'FACTORY SUBJECTS AT BLACKFRIARS ROAD, ELGIN' },
            { created: '1978-01-30', registered: '1978-02-13', satisfied: '2004-08-24', status: 'SATISFIED', personsEntitled: 'CLYDESDALE BANK PUBLIC LIMITED COMPANY', details: 'SUBJECTS IN BLACKFRIARS ROAD AND BOROUGH BRIGGS ROAD, ELGIN' },
            { created: '1978-01-30', registered: '1978-02-13', satisfied: '2004-08-24', status: 'SATISFIED', personsEntitled: 'CLYDESDALE BANK PUBLIC LIMITED COMPANY', details: '58-60 SOUTH STREET ELGIN2 CULBARD STREET, ELGIN' },
            { created: '1977-09-01', registered: '1977-09-12', satisfied: '2020-06-24', status: 'SATISFIED', personsEntitled: 'CLYDESDALE BANK PUBLIC LIMITED COMPANY', details: 'UNDERTAKING AND ALL PROPERTY AND ASSETSPRESENT AND FUTURE OF THE COMPANY INCLUDING UNCALLED CAPITAL' }
          ];

          const summaryData = summary || ['Outstanding: 2', 'Satisfied: 5'];
          const insightText = insight || 'The mortgage/charge data reveals the company\'s secured financing arrangements over time. With 2 outstanding mortgages held by BARCLAYS BANK PLC (both created in 2020) and 5 satisfied mortgages (primarily with CLYDESDALE BANK), the company maintains active secured debt facilities while demonstrating a history of successfully satisfying past obligations. The charges cover various company assets including fixed and floating charges over property and undertakings.';
          
          return (
            <>
              {/* Summary Section */}
              <div className="mb-6">
                <h3 className="mb-4" style={{ fontSize: '18px', fontWeight: '600', color: '#000000' }}>
                  Summary
                </h3>
                <div style={{ backgroundColor: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', border: '1px solid #E5E7EB' }}>
                  <table className="w-full border-collapse">
                    <tbody>
                      <tr className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-4 py-3" style={{ fontSize: '14px', width: '50%' }}>
                          <span className="text-gray-700">outstanding</span>
                        </td>
                        <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-900">2</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-700">satisfied</span>
                        </td>
                        <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-900">5</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Mortgage / Charge Details Section */}
              <div className="mb-6">
                <h3 className="mb-4" style={{ fontSize: '18px', fontWeight: '600', color: '#000000' }}>
                  Mortgage / Charge Details
                </h3>
                <div style={{ backgroundColor: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', border: '1px solid #E5E7EB' }}>
                  <table className="w-full border-collapse">
                    <thead style={{ backgroundColor: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                      <tr>
                        <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Created</th>
                        <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Registered</th>
                        <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Satisfied</th>
                        <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Status</th>
                        <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Persons Entitled</th>
                        <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mortgagesData.map((mortgage: any, index: number) => (
                        <tr key={index} className="hover:bg-gray-50" style={{ borderBottom: index < mortgagesData.length - 1 ? '1px solid #E5E7EB' : 'none' }}>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-700">{mortgage.created}</span>
                          </td>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-900">{mortgage.registered}</span>
                          </td>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-900">{mortgage.satisfied}</span>
                          </td>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-900">{mortgage.status}</span>
                          </td>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-900">{mortgage.personsEntitled}</span>
                          </td>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-900">{mortgage.details}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Insight Section */}
              <div className="border border-green-600 rounded-lg p-6 mb-6" style={{ backgroundColor: '#D1FAE5' }}>
                <div className="flex items-start gap-3">
                  <div className="text-green-600 mt-1">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-green-800 mb-2" style={{ fontSize: '16px', fontWeight: '600' }}>Insight</h3>
                    <p className="text-green-800" style={{ fontSize: '14px', lineHeight: '1.6' }}>
                      {insightText}
                    </p>
                  </div>
                </div>
              </div>
            </>
          );
        })()}

        {/* Employees section - Special rendering for BRAEFORGE LIMITED */}
        {title === 'Employees' && companyName === 'BRAEFORGE LIMITED' && (() => {
          // Employee data for years 2021-2017
          const employeeData = [
            { year: '2021', totalEmployees: '206', type: 'Current' },
            { year: '2020', totalEmployees: '211', type: 'Historic' },
            { year: '2019', totalEmployees: '248', type: 'Historic' },
            { year: '2018', totalEmployees: '280', type: 'Historic' },
            { year: '2017', totalEmployees: '267', type: 'Historic' }
          ];
          
          const insightText = "Employee strength declined from 280 (2018) to 206 (2021) — a reduction of about 26% over 4 years, reflecting possible operational downsizing or efficiency restructuring.";
          
          return (
            <>
              {/* Employees Data Table */}
              <div className="mb-6">
                <div style={{ backgroundColor: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', border: '1px solid #E5E7EB' }}>
                  <table className="w-full border-collapse">
                    <thead style={{ backgroundColor: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                      <tr>
                        <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>year</th>
                        <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Total Employees</th>
                        <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Type</th>
                      </tr>
                    </thead>
                    <tbody>
                      {employeeData.map((row, index) => (
                        <tr key={index} className="hover:bg-gray-50" style={{ borderBottom: index < employeeData.length - 1 ? '1px solid #E5E7EB' : 'none' }}>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-green-600">{row.year}</span>
                          </td>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            {(row.totalEmployees === '248' || row.totalEmployees === '280' || row.totalEmployees === '267') ? (
                              <span className="text-green-600">{row.totalEmployees}</span>
                            ) : (
                              <span className="text-gray-900">{row.totalEmployees}</span>
                            )}
                          </td>
                          <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-900">{row.type}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Insight Section */}
              <div className="mb-6" style={{ backgroundColor: '#E8F5E9', borderRadius: '8px', overflow: 'hidden' }}>
                <div className="p-6">
                  <p style={{ fontSize: '14px', color: '#2E7D32', lineHeight: '1.6' }}>
                    <strong>Insight :</strong> {insightText}
                  </p>
                </div>
              </div>
            </>
          );
        })()}

        {/* Group section - Special rendering for Ultimate Parent and Group Companies */}
        {title === 'Group' && (ultimateParentData || groupCompaniesData) && (() => {
          // Check if this is SPEYMALT (new structure) or other companies (old structure)
          const isSpeymalt = companyName === 'SPEYMALT WHISKY DISTRIBUTORS LIMITED';
          
          return (
            <>
              {/* Ultimate Parent Subsection */}
              {ultimateParentData && ultimateParentData.length > 0 && (
                <div className="mb-6">
                  <h3 className="mb-4" style={{ fontSize: '18px', fontWeight: '600', color: '#000000' }}>
                    Ultimate Parent
                  </h3>
                  <div style={{ backgroundColor: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', border: '1px solid #E5E7EB' }}>
                    <table className="w-full border-collapse">
                      <thead style={{ backgroundColor: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                        <tr>
                          {isSpeymalt ? (
                            <>
                              <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>ultimateParent</th>
                              <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>fullAddress</th>
                              <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>postcode</th>
                            </>
                          ) : (
                            <>
                              <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Company Name</th>
                              <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Registration Number</th>
                              <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Country</th>
                              <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Ownership %</th>
                              <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Ownership Type</th>
                            </>
                          )}
                        </tr>
                      </thead>
                      <tbody>
                        {ultimateParentData.map((company, index) => (
                          <tr key={index} className="hover:bg-gray-50" style={{ borderBottom: index < ultimateParentData.length - 1 ? '1px solid #E5E7EB' : 'none' }}>
                            {isSpeymalt ? (
                              <>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-gray-900">{company.ultimateParent}</span>
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-gray-900">{company.fullAddress}</span>
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-gray-900">{company.postcode}</span>
                                </td>
                              </>
                            ) : (
                              <>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-gray-900">{company.companyName}</span>
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-gray-900">{company.registrationNumber}</span>
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-gray-900">{company.country}</span>
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-green-600">{company.ownershipPercentage}</span>
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-green-600">{company.ownershipType}</span>
                                </td>
                              </>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Group Companies Subsection */}
              {groupCompaniesData && groupCompaniesData.length > 0 && (
                <>
                {isSpeymalt ? (
                  /* Vertical table format with horizontal scroll for SPEYMALT */
                  <>
                  <div className="mb-6">
                    <h3 className="mb-4" style={{ fontSize: '18px', fontWeight: '600', color: '#000000' }}>
                      Group Companies
                    </h3>

                    {/* Vertical table for each company */}
                    {groupCompaniesData.map((company, index) => (
                      <div key={index} className="mb-6">
                        <div className="mb-3 p-3 bg-gray-100 border border-gray-300 rounded">
                          <p style={{ fontSize: '14px', color: '#1F2937' }}><strong>Source:</strong> Creditsafe</p>
                        </div>
                        
                        <div style={{ backgroundColor: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', border: '1px solid #E5E7EB' }}>
                          <table className="w-full border-collapse">
                            <tbody>
                              <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                                <td className="px-4 py-3 bg-gray-50" style={{ fontSize: '14px', fontWeight: '600', width: '40%' }}>
                                  groupCompany Type
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-gray-900">{company.groupCompanyType}</span>
                                </td>
                              </tr>
                              <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                                <td className="px-4 py-3 bg-gray-50" style={{ fontSize: '14px', fontWeight: '600', width: '40%' }}>
                                  name
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-gray-900">{company.name}</span>
                                </td>
                              </tr>
                              <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                                <td className="px-4 py-3 bg-gray-50" style={{ fontSize: '14px', fontWeight: '600', width: '40%' }}>
                                  Level
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-green-600">{company.level}</span>
                                </td>
                              </tr>
                              <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                                <td className="px-4 py-3 bg-gray-50" style={{ fontSize: '14px', fontWeight: '600', width: '40%' }}>
                                  Status
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-green-600">{company.status}</span>
                                </td>
                              </tr>
                              <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                                <td className="px-4 py-3 bg-gray-50" style={{ fontSize: '14px', fontWeight: '600', width: '40%' }}>
                                  identificationNumber
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-gray-900">{company.identificationNumber}</span>
                                </td>
                              </tr>
                              <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                                <td className="px-4 py-3 bg-gray-50" style={{ fontSize: '14px', fontWeight: '600', width: '40%' }}>
                                  identifierType
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-gray-900">{company.identifierType1}</span>
                                </td>
                              </tr>
                              <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                                <td className="px-4 py-3 bg-gray-50" style={{ fontSize: '14px', fontWeight: '600', width: '40%' }}>
                                  identifier
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-gray-900">{company.identifier1}</span>
                                </td>
                              </tr>
                              <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                                <td className="px-4 py-3 bg-gray-50" style={{ fontSize: '14px', fontWeight: '600', width: '40%' }}>
                                  identifierType
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-gray-900">{company.identifierType2}</span>
                                </td>
                              </tr>
                              <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                                <td className="px-4 py-3 bg-gray-50" style={{ fontSize: '14px', fontWeight: '600', width: '40%' }}>
                                  identifier
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-gray-900">{company.identifier2}</span>
                                </td>
                              </tr>
                              <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                                <td className="px-4 py-3 bg-gray-50" style={{ fontSize: '14px', fontWeight: '600', width: '40%' }}>
                                  identifierType
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-gray-900">{company.identifierType3}</span>
                                </td>
                              </tr>
                              <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                                <td className="px-4 py-3 bg-gray-50" style={{ fontSize: '14px', fontWeight: '600', width: '40%' }}>
                                  fullAddress
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-gray-900">{company.fullAddress}</span>
                                </td>
                              </tr>
                              <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                                <td className="px-4 py-3 bg-gray-50" style={{ fontSize: '14px', fontWeight: '600', width: '40%' }}>
                                  postcode
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-gray-900">{company.postcode}</span>
                                </td>
                              </tr>
                              <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                                <td className="px-4 py-3 bg-gray-50" style={{ fontSize: '14px', fontWeight: '600', width: '40%' }}>
                                  country
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-gray-900">{company.country}</span>
                                </td>
                              </tr>
                              <tr>
                                <td className="px-4 py-3 bg-gray-50" style={{ fontSize: '14px', fontWeight: '600', width: '40%' }}>
                                  name
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-gray-900">{company.countryName}</span>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                  </div>
                
                  {/* Group Insight and Note - only for SPEYMALT */}
                  <div className="border border-green-600 rounded-lg p-6 mb-4" style={{ backgroundColor: '#D1FAE5' }}>
                    <div className="flex items-start gap-3">
                      <div className="text-green-600 mt-1">
                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-green-800 mb-2" style={{ fontSize: '16px', fontWeight: '600' }}>Insight</h3>
                        <p className="text-green-800" style={{ fontSize: '14px', lineHeight: '1.6' }}>
                          The group being at <span style={{ fontWeight: '600' }}>level: 1</span> and <span style={{ fontWeight: '600' }}>status: Active</span> indicates that this entity is a direct subsidiary or first-tier company within the corporate hierarchy and is currently operational. For underwriters, this suggests the company is actively trading under a parent's control, potentially benefiting from group financial support and ongoing business stability, reducing standalone default risk.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <p className="text-gray-700" style={{ fontSize: '14px', lineHeight: '1.6' }}>
                      <span style={{ fontWeight: '600' }}>Note:</span> Total: 10 unique companies, each listed 2 times = 20 total entries<br />
                      First occurrence: Type = "Subsidiary" (in groupCompany sections)<br />
                      Second occurrence: Type = "Other" (in later sections)
                    </p>
                  </div>
                  </>
                ) : (
                  /* Original horizontal table format for BRAEFORGE */
                  <div className="mb-6">
                    <h3 className="mb-4" style={{ fontSize: '18px', fontWeight: '600', color: '#000000' }}>
                      Group Companies
                    </h3>
                    <div style={{ backgroundColor: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', border: '1px solid #E5E7EB' }}>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                        <thead style={{ backgroundColor: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                          <tr>
                            <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Company Name</th>
                            <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Registration Number</th>
                            <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Country</th>
                            <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Ownership %</th>
                            <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Ownership Type</th>
                          </tr>
                        </thead>
                        <tbody>
                          {groupCompaniesData.map((company, index) => (
                            <tr key={index} className="hover:bg-gray-50" style={{ borderBottom: index < groupCompaniesData.length - 1 ? '1px solid #E5E7EB' : 'none' }}>
                              <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                <span className="text-gray-900">{company.companyName}</span>
                              </td>
                              <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                <span className="text-gray-900">{company.registrationNumber}</span>
                              </td>
                              <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                <span className="text-gray-900">{company.country}</span>
                              </td>
                              <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                <span className="text-green-600">{company.ownershipPercentage}</span>
                              </td>
                              <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                <span className="text-green-600">{company.ownershipType}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      </div>
                    </div>
                  </div>
                )}
                </>
              )}

              {/* Insight Section */}
              {insight && (
                <div className="mb-6" style={{ backgroundColor: '#E8F5E9', borderRadius: '8px', overflow: 'hidden' }}>

                </div>
              )}
            </>
          );
        })()}

        {/* Mortgages section - Special rendering for BRAEFORGE LIMITED */}
        {title === 'Mortgages' && companyName === 'BRAEFORGE LIMITED' && data.length > 0 && (() => {
          return (
            <>
              {/* Main Mortgages Table */}
              <div className="mb-6">
                <div style={{ backgroundColor: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', border: '1px solid #E5E7EB' }}>
                  <table className="w-full border-collapse">
                      <thead style={{ backgroundColor: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                        <tr>
                          <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Field Name</th>
                          <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Value</th>
                          <th className="text-left px-4 py-3 text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Source</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.map((field, index) => {
                          return (
                            <tr key={index} style={{ borderBottom: index < data.length - 1 ? '1px solid #E5E7EB' : 'none' }} className="hover:bg-gray-50">
                              <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                <span className="text-gray-800">{field.name}</span>
                              </td>
                              <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                <span className="text-gray-900">{field.value}</span>
                              </td>
                              <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                <span className="text-gray-600">{field.source}</span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
              </div>
            </>
          );
        })()}

        {/* Mortgage Details section - Special rendering for BRAEFORGE LIMITED */}
        {title === 'Mortgage Details' && companyName === 'BRAEFORGE LIMITED' && mortgageDetailsData && mortgageDetailsData.length > 0 && (() => {
          // Group mortgage data by mortgageIndex to display each mortgage separately
          const mortgageGroups: { [key: number]: typeof mortgageDetailsData } = {};
          mortgageDetailsData.forEach((field) => {
            const index = (field as any).mortgageIndex || 0;
            if (!mortgageGroups[index]) {
              mortgageGroups[index] = [];
            }
            mortgageGroups[index].push(field);
          });

          return (
            <>
              <div className="mb-6">
                <h3 className="mb-4" style={{ fontSize: '18px', fontWeight: '600', color: '#000000' }}>
                  Mortgage / Charge Details
                </h3>

                {/* Vertical table for each mortgage */}
                {Object.keys(mortgageGroups).map((key) => {
                  const mortgageIndex = parseInt(key);
                  const mortgageFields = mortgageGroups[mortgageIndex];
                  
                  return (
                    <div key={mortgageIndex} className="mb-6">
                      <div className="mb-3 p-3 bg-gray-100 border border-gray-300 rounded">
                        <p style={{ fontSize: '14px', color: '#1F2937' }}><strong>Source:</strong> Creditsafe</p>
                      </div>
                      
                      <div style={{ backgroundColor: '#FFFFFF', borderRadius: '8px', overflow: 'hidden', border: '1px solid #E5E7EB' }}>
                        <table className="w-full border-collapse">
                          <tbody>
                            {mortgageFields.map((field, fieldIndex) => (
                              <tr key={fieldIndex} style={{ borderBottom: fieldIndex < mortgageFields.length - 1 ? '1px solid #E5E7EB' : 'none' }}>
                                <td className="px-4 py-3 bg-gray-50" style={{ fontSize: '14px', fontWeight: '600', width: '40%' }}>
                                  {field.name}
                                </td>
                                <td className="px-4 py-3" style={{ fontSize: '14px' }}>
                                  <span className="text-gray-900">{field.value}</span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                })}
              </div>


            </>
          );
        })()}

        {/* Employees section - Special table structure for SPEYMALT WHISKY DISTRIBUTORS LIMITED */}
        {title === 'Employees' && employeesData && employeesData.length > 0 && (() => {
          return (
            <>
              <table className="w-full border-collapse mb-6">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Year</th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Total Employees</th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Type</th>
                  </tr>
                </thead>
                <tbody>
                  {employeesData.map((employee, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                        <span className="text-green-600">{employee.year}</span>
                      </td>
                      <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                        <span className={employee.totalEmployees === '144' || employee.totalEmployees === '165' || employee.totalEmployees === '162' ? 'text-green-600' : 'text-gray-900'}>
                          {employee.totalEmployees}
                        </span>
                      </td>
                      <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                        <span className="text-gray-900">{employee.type}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Insight Section */}
              {insight && (
                <div className="border border-green-600 rounded-lg p-6 mb-6" style={{ backgroundColor: '#D1FAE5' }}>
                  <div className="flex items-start gap-3">
                    <div className="text-green-600 mt-1">
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-green-800 mb-2" style={{ fontSize: '16px', fontWeight: '600' }}>Insight</h3>
                      <p className="text-green-800" style={{ fontSize: '14px', lineHeight: '1.6' }}>
                        {insight}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </>
          );
        })()}

        {/* Shareholders section - Special structure for SPEYMALT WHISKY DISTRIBUTORS LIMITED */}
        {title === 'Shareholders' && shareholdersData && shareholdersData.length > 0 && (() => {
          return (
            <>
              {shareholdersData.map((shareholder, shareholderIndex) => (
                <div key={shareholderIndex} className="mb-6">
                  {/* Basic Shareholder Information */}
                  <h3 className="text-gray-900 mb-3" style={{ fontSize: '16px', fontWeight: '600' }}>
                    Basic Shareholder {shareholderIndex + 1} Information
                  </h3>
                  <table className="w-full border-collapse mb-4">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Field Name</th>
                        <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Value</th>
                        <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Source</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shareholder.basicInfo.map((field, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-700">{field.name}</span>
                          </td>
                          <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-900">{field.value}</span>
                          </td>
                          <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-600">{field.source}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {/* Preference Shares */}
                  <h3 className="text-gray-900 mb-3" style={{ fontSize: '16px', fontWeight: '600' }}>
                    {shareholder.shareInfo.sectionName}
                  </h3>
                  <table className="w-full border-collapse mb-4">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Field Name</th>
                        <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Value</th>
                        <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Source</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shareholder.shareInfo.fields.map((field, index) => {
                        const shouldHighlight = field.isHighlighted && field.highlightColor === 'green';
                        return (
                          <tr key={index} className="hover:bg-gray-50">
                            <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                              <span className={shouldHighlight ? 'text-green-600' : 'text-gray-700'}>{field.name}</span>
                            </td>
                            <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                              <span className={shouldHighlight ? 'text-green-600' : 'text-gray-900'}>{field.value}</span>
                            </td>
                            <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                              <span className={shouldHighlight ? 'text-green-600' : 'text-gray-600'}>{field.source}</span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ))}

              {/* Insight Section */}
              {insight && (
                <div className="border border-green-600 rounded-lg p-6 mb-6" style={{ backgroundColor: '#D1FAE5' }}>
                  <div className="flex items-start gap-3">
                    <div className="text-green-600 mt-1">
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-green-800 mb-2" style={{ fontSize: '16px', fontWeight: '600' }}>Insight</h3>
                      <p className="text-green-800" style={{ fontSize: '14px', lineHeight: '1.6' }}>
                        {insight}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </>
          );
        })()}

        {/* Shareholding section - Special structure for SPEYMALT WHISKY DISTRIBUTORS LIMITED */}
        {title === 'Shareholding' && shareholdingCompanies && shareholdingCompanies.length > 0 && (() => {
          return (
            <>
              {shareholdingCompanies.map((company, companyIndex) => (
                <div key={companyIndex} className="mb-6">
                  {/* Company Header */}
                  <h3 className="text-gray-900 mb-3 bg-gray-50 px-4 py-2 rounded" style={{ fontSize: '16px', fontWeight: '600' }}>
                    Source: Creditsafe
                  </h3>
                  <h4 className="text-gray-900 mb-3" style={{ fontSize: '15px', fontWeight: '600' }}>
                    {company.name}
                  </h4>
                  
                  {/* Company Details Table */}
                  <table className="w-full border-collapse mb-4">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Field</th>
                        <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-700">Company Number (REG)</span>
                        </td>
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-900">{company.registrationNumber}</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-700">Other Identifier (OTHE)</span>
                        </td>
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-900">{company.identifier1}</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-700">Other Identifier (OTHE)</span>
                        </td>
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-900">{company.identifier2}</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-700">Full Address</span>
                        </td>
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-900">{company.fullAddress}</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-700">Postcode</span>
                        </td>
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-900">{company.postcode}</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-700">Country Code</span>
                        </td>
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-900">{company.countryCode}</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-700">Country Name</span>
                        </td>
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-900">{company.countryName}</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              ))}

              {/* Insight Section */}
              {insight && (
                <div className="border border-green-600 rounded-lg p-6 mb-6" style={{ backgroundColor: '#D1FAE5' }}>
                  <div className="flex items-start gap-3">
                    <div className="text-green-600 mt-1">
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-green-800 mb-2" style={{ fontSize: '16px', fontWeight: '600' }}>Insight</h3>
                      <p className="text-green-800" style={{ fontSize: '14px', lineHeight: '1.6' }}>
                        {insight}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </>
          );
        })()}

        {/* Parent Company section - Special three-column structure with grouped fields */}
        {title === 'ParentCompany' && data.length > 0 && (() => {
          // Group data by field name to enable rowspan
          const groupedData: { fieldName: string; rows: typeof data }[] = [];
          data.forEach((field) => {
            const lastGroup = groupedData[groupedData.length - 1];
            if (lastGroup && lastGroup.fieldName === field.name) {
              lastGroup.rows.push(field);
            } else {
              groupedData.push({ fieldName: field.name, rows: [field] });
            }
          });

          return (
            <table className="w-full border-collapse mb-6">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Field Name</th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Sub Field</th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Value</th>
                </tr>
              </thead>
              <tbody>
                {groupedData.map((group, groupIndex) => 
                  group.rows.map((field, rowIndex) => {
                    const shouldHighlight = field.isEnriched || (field.isHighlighted && field.highlightColor === 'green');
                    return (
                      <tr key={`${groupIndex}-${rowIndex}`} className="hover:bg-gray-50">
                        {rowIndex === 0 && (
                          <td 
                            className="border border-gray-300 px-4 py-3" 
                            style={{ fontSize: '14px' }}
                            rowSpan={group.rows.length}
                          >
                            {shouldHighlight ? (
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0"></div>
                                <span className="text-green-600">{field.name}</span>
                              </div>
                            ) : (
                              <span className="text-gray-800">{field.name}</span>
                            )}
                          </td>
                        )}
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-900">{field.subfield || '—'}</span>
                        </td>
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px', fontWeight: '500' }}>
                          <span className={shouldHighlight ? 'text-green-600' : 'text-gray-900'}>
                            {field.value}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          );
        })()}

        {/* BoardComposition section with boardDirectors prop - Special rendering for SPEYMALT */}
        {title === 'BoardComposition' && boardDirectors && boardDirectors.length > 0 && (() => {
          // Helper function to determine if value should be green
          const shouldHighlightGreen = (fieldName: string, value: string) => {
            const greenFields = ['Occupation', 'Present Appointments', 'Previous Appointments', 'Dissolved Appointments', 'Disqualified', 'Disqualification Exception'];
            return greenFields.includes(fieldName) && value && value !== '-' && value !== '—' && value.trim() !== '';
          };
          
          return (
            <div className="space-y-6">
              {boardDirectors.map((director, directorIndex) => {
                // Create field rows for each director
                const fieldRows = [
                  { name: 'Start Date', value: director.startDate },
                  { name: 'End Date', value: director.endDate },
                  { name: 'Position', value: director.position },
                  { name: 'Gender', value: director.gender },
                  { name: 'Date of Birth', value: director.dob },
                  { name: 'Nationality', value: director.nationality },
                  { name: 'Occupation', value: director.occupation },
                  { name: 'Present Appointments', value: director.presentAppts },
                  { name: 'Previous Appointments', value: director.previousAppts },
                  { name: 'Dissolved Appointments', value: director.dissolvedAppts },
                  { name: 'Disqualified', value: director.disqualified },
                  { name: 'Disqualification Exception', value: director.disqualException },
                  { name: 'Address', value: director.address },
                ];

                return (
                  <div key={directorIndex} className="mb-6">
                    {/* Director Name Heading */}
                    <h4 className="text-gray-900 mb-3 bg-gray-50 px-4 py-3 border border-gray-300 rounded" style={{ fontSize: '16px', fontWeight: '600' }}>
                      {director.name}
                    </h4>
                    
                    {/* Director Data Table */}
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Field Name</th>
                          <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Value</th>
                          <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Source</th>
                        </tr>
                      </thead>
                      <tbody>
                        {fieldRows.map((field, fieldIndex) => {
                          const shouldHighlight = shouldHighlightGreen(field.name, field.value);
                          return (
                            <tr key={fieldIndex} className="hover:bg-gray-50">
                              <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                                {shouldHighlight ? (
                                  <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0"></div>
                                    <span className="text-green-600">{field.name}</span>
                                  </div>
                                ) : (
                                  <span className="text-gray-800">{field.name}</span>
                                )}
                              </td>
                              <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px', fontWeight: '500' }}>
                                <span className={shouldHighlight ? 'text-green-600' : 'text-gray-900'}>
                                  {field.value}
                                </span>
                              </td>
                              <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                                <span className={shouldHighlight ? 'text-green-600' : 'text-gray-600'}>
                                  Creditsafe
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                );
              })}
              
              {/* Insight Section */}
              <div className="border border-green-600 rounded-lg p-6 mb-4" style={{ backgroundColor: '#D1FAE5' }}>
                <div className="flex items-start gap-3">
                  <div className="text-green-600 mt-1">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-green-800 mb-2" style={{ fontSize: '16px', fontWeight: '600' }}>Insight:</h3>
                    <p className="text-green-800" style={{ fontSize: '14px', lineHeight: '1.6' }}>
                      These fields provide insight into a director's professional background and reliability. They help assess the individual's management experience, track record with past companies, and any history of disqualification.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* Facilities section - Special table structure for BRAEFORGE LIMITED */}
        {title === 'Facilities' && companyName === 'BRAEFORGE LIMITED' && data.length > 0 && (
          <table className="w-full border-collapse mb-6">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Address Type</th>
                <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Full Address</th>
                <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Telephone</th>
                <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Country</th>
              </tr>
            </thead>
            <tbody>
              {/* Headquarters Row */}
              <tr className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-800">Headquarters</span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px', fontWeight: '500' }}>
                  <span className="text-gray-900">
                    82 ST JOHN STREET, LONDON, EC1M 4JN
                  </span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-600">2380248000</span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-600">United Kingdom of Great Britain and Northern Ireland</span>
                </td>
              </tr>
              {/* Main Trading Address Row */}
              <tr className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-800">Main Trading Address</span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px', fontWeight: '500' }}>
                  <span className="text-gray-900">
                    82 St. John Street, LONDON, EC1M 4JN
                  </span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-600">2380248000</span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-600">United Kingdom of Great Britain and Northern Ireland</span>
                </td>
              </tr>
              {/* Trading Address Row */}
              <tr className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-800">Trading Address</span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px', fontWeight: '500' }}>
                  <span className="text-gray-900">
                    82 St. John Street, LONDON, EC1M 4JN
                  </span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-600">01725 514330</span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-600">United Kingdom of Great Britain and Northern Ireland</span>
                </td>
              </tr>
            </tbody>
          </table>
        )}
        
        {/* Facilities section - Special table structure for SPEYMALT WHISKY DISTRIBUTORS LIMITED */}
        {title === 'Facilities' && companyName === 'SPEYMALT WHISKY DISTRIBUTORS LIMITED' && (
          <table className="w-full border-collapse mb-6">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Address Type</th>
                <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Full Address</th>
                <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Town / Area</th>
                <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Postcode</th>
                <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Country (Code)</th>
                <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>Telephone</th>
              </tr>
            </thead>
            <tbody>
              {/* Headquarters Row */}
              <tr className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-800">Headquarters (HQ)</span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px', fontWeight: '500' }}>
                  <span className="text-gray-900">
                    GEORGE HOUSE, BOROUGHBRIGGS ROAD, ELGIN, IV30 1JY
                  </span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-600">ELGIN / MORAYSHIRE</span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-600">IV30 1JY</span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-600">United Kingdom of Great Britain and Northern Ireland (GBR)</span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-600">1343545111</span>
                </td>
              </tr>
              {/* Main Trading Address Row */}
              <tr className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-800">Main Trading Address</span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px', fontWeight: '500' }}>
                  <span className="text-gray-900">
                    GEORGE HOUSE, BOROUGHBRIGGS ROAD, ELGIN, MORAYSHIRE, IV30 1JY
                  </span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-600">ELGIN / MORAYSHIRE</span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-600">IV30 1JY</span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-600">United Kingdom of Great Britain and Northern Ireland (GBR)</span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-600">1343545111</span>
                </td>
              </tr>
              {/* Trading Address Row */}
              <tr className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-800">Trading Address</span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px', fontWeight: '500' }}>
                  <span className="text-gray-900">
                    GEORGE HOUSE, BOROUGHBRIGGS ROAD, ELGIN, MORAYSHIRE, IV30 1JY
                  </span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-600">ELGIN / MORAYSHIRE</span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-600">IV30 1JY</span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-600">United Kingdom of Great Britain and Northern Ireland (GBR)</span>
                </td>
                <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                  <span className="text-gray-600">01343 545111</span>
                </td>
              </tr>
            </tbody>
          </table>
        )}

        {/* Subsections */}
        {subsections && subsections.map((subsection, subIndex) => (
          <div key={subIndex} className="mb-6">
            {subsection.title === 'Facilities Table' ? (
              null
            ) : subsection.title === 'Insight' && title !== 'Shareholders' ? (
              null
            ) : subsection.title === 'Board Directors' ? (
              null
            ) : subsection.title === 'Bankruptcies as Creditor' ? (
              null
            ) : subsection.title === 'Ultimate Parent' ? (
              null
            ) : subsection.title === 'Group Companies' ? (
              null
            ) : subsection.title === 'Credit Score Summary' || subsection.title === 'Credit Score and Rating History Summary' ? (
              <>
                <h4 className="text-gray-900 mb-3 bg-gray-50 px-4 py-3 border border-gray-300" style={{ fontSize: '16px', fontWeight: '600' }}>
                  {subsection.title}
                </h4>
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Date
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Field Name
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Type
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Score
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Description
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Source
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {subsection.data.map((field, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-800">{field.date || field.name}</span>
                        </td>
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-800">{field.fieldName || 'RATING HISTORY'}</span>
                        </td>
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-800">{field.type || '-'}</span>
                        </td>
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-800">{field.score || field.value}</span>
                        </td>
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-800">{field.description || field.source}</span>
                        </td>
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-600">Creditsafe</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            ) : subsection.title === 'Credit Limit Summary' ? (
              <>
                <h4 className="text-gray-900 mb-3 bg-gray-50 px-4 py-3 border border-gray-300" style={{ fontSize: '16px', fontWeight: '600' }}>
                  {subsection.title}
                </h4>
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Field Name
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Type
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Amount
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Currency
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Additional Info
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Source
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {subsection.data.map((field, index) => {
                      const shouldHighlight = field.isHighlighted && field.highlightColor === 'green';
                      return (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-800">{field.name}</span>
                          </td>
                          <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-800">{field.type}</span>
                          </td>
                          <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-800">{field.amount}</span>
                          </td>
                          <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-800">{field.currency}</span>
                          </td>
                          <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className={shouldHighlight ? 'text-green-600' : 'text-gray-800'}>
                              {field.additionalInfo}
                            </span>
                          </td>
                          <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-600">{field.source}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </>
            ) : subsection.title === 'Company History & Events' ? (
              <>
                <h4 className="text-gray-900 mb-3 bg-gray-50 px-4 py-3 border border-gray-300" style={{ fontSize: '16px', fontWeight: '600' }}>
                  {subsection.title}
                </h4>
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Date
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Event Description
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {subsection.data.map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-800">{item.date}</span>
                        </td>
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-900">{item.event}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            ) : subsection.title === 'Company Filing & Registration Details' ? (
              <>
                <h4 className="text-gray-900 mb-3 bg-gray-50 px-4 py-3 border border-gray-300" style={{ fontSize: '16px', fontWeight: '600' }}>
                  {subsection.title}
                </h4>
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Field
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {subsection.data.map((field, index) => {
                      const shouldHighlight = field.isHighlighted && field.highlightColor === 'green';
                      return (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className={shouldHighlight ? 'text-green-600' : 'text-gray-800'}>{field.name}</span>
                          </td>
                          <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px', fontWeight: '500' }}>
                            <span className={shouldHighlight ? 'text-green-600' : 'text-gray-900'}>{field.value}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </>
            ) : subsection.title === 'Activity Description' ? (
              <>
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Field Name
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Value
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Source
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {subsection.data.map((field, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-800">{field.name}</span>
                        </td>
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-900">{field.value}</span>
                        </td>
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-600">{field.source}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            ) : subsection.title === 'Economic Activities Table' ? (
              <>
                <h4 className="text-gray-900 mb-3 bg-gray-50 px-4 py-3 border border-gray-300" style={{ fontSize: '16px', fontWeight: '600' }}>
                  {subsection.title}
                </h4>
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Classification System
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Code
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Type
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Description / Activity
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {subsection.data.map((row, index) => {
                      const shouldHighlight = row.isHighlighted && row.highlightColor === 'green';
                      return (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-800">{row.classificationSystem}</span>
                          </td>
                          <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-800">{row.code}</span>
                          </td>
                          <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className="text-gray-800">{row.type}</span>
                          </td>
                          <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className={shouldHighlight ? 'text-green-600' : 'text-gray-800'}>
                              {row.description}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </>
            ) : subsection.title === 'Insight' ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-green-900" style={{ fontSize: '14px', lineHeight: '1.6' }}>
                      {subsection.data.map((item, index) => (
                        <span key={index}>
                          <span style={{ fontWeight: '600' }}>{item.name}:</span> {item.value}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              </div>
            ) : subsection.title === 'Payment Information' || subsection.title === 'Historic Credit Limit Timeline' || subsection.title === 'Rating History Summary' || subsection.title === 'Additional Data - Rating History' || subsection.title === 'Additional Insights' ? (
              <>
                <h4 className="text-gray-900 mb-3 bg-gray-50 px-4 py-3 border border-gray-300" style={{ fontSize: '16px', fontWeight: '600' }}>
                  {subsection.title}
                </h4>
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        {subsection.title === 'Additional Insights' || subsection.title === 'Payment Information' ? 'Field Name' : 'Date'}
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Value
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        Source
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {subsection.data.map((field, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-800">{field.name}</span>
                        </td>
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px', fontWeight: '500' }}>
                          <span className="text-gray-900">{field.value}</span>
                        </td>
                        <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                          <span className="text-gray-600">{field.source}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            ) : (
              <>
                <h4 className="text-gray-900 mb-3" style={{ fontSize: '16px', fontWeight: '600' }}>
                  {subsection.title}
                </h4>
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        {subsection.title === 'Company Identifiers' ? 'Registration / Identifier' : 
                         subsection.title === 'Former Company Names' ? 'Previous Name' :
                         subsection.title === 'Company Status and History' ? 'Category' :
                         subsection.title === 'sharesIssued' || subsection.title === 'paidUpCapital' ? 'Subfield' :
                         subsection.title === 'Basic Shareholder Information' || subsection.title === 'Preference Shares' || subsection.title === 'Ordinary B Shares' ? 'Field Name' : 'Field'}
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        {subsection.title === 'Company Identifiers' ? 'Type' : 
                         subsection.title === 'Former Company Names' ? 'Type' :
                         subsection.title === 'Company Status and History' ? 'Description' :
                         subsection.title === 'Basic Shareholder Information' || subsection.title === 'Preference Shares' || subsection.title === 'Ordinary B Shares' ? 'Value' : 'Details'}
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                        {subsection.title === 'Former Company Names' ? (
                          <span className="text-green-600">Changed Date</span>
                        ) : subsection.title === 'Company Status and History' ? 'Date' : 'Source'}
                      </th>
                      {subsection.title === 'Company Status and History' && (
                        <th className="border border-gray-300 px-4 py-3 text-left text-gray-700" style={{ fontSize: '15px', fontWeight: '600' }}>
                          Source
                        </th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {subsection.data.map((field, index) => {
                      const shouldHighlight = field.isEnriched || (field.isHighlighted && field.highlightColor === 'green');
                      // Special handling for Former Company Names - only highlight the date (source column)
                      const isFormerCompanyNames = subsection.title === 'Former Company Names';
                      const shouldHighlightDate = isFormerCompanyNames && shouldHighlight;
                      const shouldHighlightRow = !isFormerCompanyNames && shouldHighlight;
                      
                      return (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                            {shouldHighlightRow ? (
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0"></div>
                                <span className="text-green-600">{field.name}</span>
                              </div>
                            ) : (
                              <span className="text-gray-800">{field.name}</span>
                            )}
                          </td>
                          <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px', fontWeight: '500' }}>
                            <span className={shouldHighlightRow ? 'text-green-600' : 'text-gray-900'}>
                              {field.value}
                            </span>
                          </td>
                          <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                            <span className={(shouldHighlightDate || shouldHighlightRow) ? 'text-green-600' : 'text-gray-600'}>
                              {field.source}
                            </span>
                          </td>
                          {subsection.title === 'Company Status and History' && (
                            <td className="border border-gray-300 px-4 py-3" style={{ fontSize: '14px' }}>
                              <span className="text-gray-600">
                                Creditsafe
                              </span>
                            </td>
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </>
            )}
          </div>
        ))}

        {/* Insight Section */}
        {summary && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="text-green-800 mb-2" style={{ fontSize: '16px', fontWeight: '600' }}>
                  Insight
                </h4>
                <p className="text-green-900" style={{ fontSize: '14px', lineHeight: '1.6' }}>
                  {summary.map((item, index) => (
                    <span key={index}>
                      {item}
                      {index < summary.length - 1 && ' '}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer with Page Number */}
      <div className="pdf-page-footer">
        <p className="text-gray-500" style={{ fontSize: '12px' }}>
          Page {pageNumber} of {totalPages}
        </p>
      </div>
    </div>
  );
}

export default function PDFPreview({ companyName, companyLocation, onClose }: PDFPreviewProps) {
  const handlePrint = () => {
    window.print();
  };

  // Get company-specific data
  const companyIdData = companyIdentificationDataMap[companyName] || [];
  const facilitiesData = facilitiesDataMap[companyName] || [];
  const economicActivitiesData = economicActivitiesDataMap[companyName] || [];

  // Calculate statistics
  let allSections = [
    { title: 'Company Identification', data: companyIdData },
    { title: 'Facilities', data: facilitiesData },
    { title: 'Economic Activities', data: economicActivitiesData },
  ];
  
  // Add BRAEFORGE LIMITED specific data blocks with sections  
  if (companyName === 'BRAEFORGE LIMITED') {
    // Create all 6 subsections for Company Identification
    const companyIdSubsections = [
      {
        title: 'Company Overview',
        data: [
          { name: 'Company Name', value: 'BRAEFORGE LIMITED', source: 'Creditsafe' },
          { name: 'Provider', value: 'CREDITSAFE - Group', source: 'Creditsafe' },
          { name: 'Legal Form', value: 'Private Limited with Share Capital', source: 'Creditsafe' },
          { name: 'Legal Code', value: 'LTD', source: 'Creditsafe' },
          { name: 'Legacy Code', value: 'LTD', source: 'Creditsafe' },
          { name: 'Date of Incorporation', value: '1997-09-22', source: 'Creditsafe' },
          { name: 'Ownership Type', value: 'Wholly Owned', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Start of Activity', value: 'Not Available', source: 'Creditsafe' },
        ]
      },
      {
        title: 'Company Identifiers',
        data: [
          { name: 'GB-0-03437953', value: 'Provider Internal ID', source: 'Creditsafe' },
          { name: '3437953', value: 'Registration Number', source: 'Creditsafe' },
          { name: 'GB003/0/03437953', value: 'Other Identifier', source: 'Creditsafe' },
          { name: 'UK03095500', value: 'Other Identifier', source: 'Creditsafe' },
        ]
      },
      {
        title: 'Registered Address',
        data: [
          { name: 'Full Address', value: '82 ST JOHN STREET, LONDON, EC1M 4JN', source: 'Creditsafe' },
          { name: 'Address Line 1', value: '82 ST. JOHN STREET', source: 'Creditsafe' },
          { name: 'Address Line 2', value: 'LONDON', source: 'Creditsafe' },
          { name: 'Postcode', value: 'EC1M 4JN', source: 'Creditsafe' },
          { name: 'Area', value: 'LONDON', source: 'Creditsafe' },
          { name: 'Country Code', value: 'GBR', source: 'Creditsafe' },
          { name: 'Country', value: 'United Kingdom of Great Britain and Northern Ireland', source: 'Creditsafe' },
          { name: 'Telephone', value: '2380248000', source: 'Creditsafe' },
          { name: 'Website', value: 'http://pensworth.co.uk', source: 'Creditsafe' },
        ]
      },
      {
        title: 'Former Company Names',
        data: [
          { name: 'MILKHILLS LIMITED', value: 'Formation Name', source: '27/03/1998', isHighlighted: true, highlightColor: 'green' },
          { name: 'CENTGREEN LIMITED', value: 'Formation Name', source: '06/11/1997', isHighlighted: true, highlightColor: 'green' },
        ]
      },
      {
        title: 'Company Status and History',
        data: [
          { name: 'Local Status', value: 'Not Scored – In Administration', source: '02/03/2023' },
          { name: 'Status Change', value: 'Appointment of Administrator', source: '27/02/2023' },
          { name: 'Status Change', value: 'Administrator Appointment (Gazette Notice)', source: '23/02/2023' },
          { name: 'Status Change', value: 'Administration Order', source: '04/02/2023' },
          { name: 'Status Change', value: 'Notice of Intention to Appoint Administrator', source: '21/01/2023' },
        ]
      },
      {
        title: 'Company Lineage Diagram',
        data: [
          { name: 'Timeline Entry 1', value: '1997-09-22: GENTGREEN LIMITED', source: 'Creditsafe' },
          { name: 'Timeline Entry 2', value: '1997-11-06: MILKHILLS LIMITED (45 days later)', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Timeline Entry 3', value: '1998-03-27: BRAEFORGE LIMITED (141 days later)', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Timeline Entry 4', value: '2024-11-20: BRAEFORGE LIMITED (9735 days later, 26+ years stable)', source: 'Creditsafe' },
          { name: 'Company Type', value: 'Wholly owned subsidiary', source: 'Creditsafe' },
          { name: 'Name Changes', value: '2 name changes in first year, then stable', source: 'Creditsafe' },
          { name: 'Underwriting Impact', value: 'Positive underwriting impact', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
        ]
      }
    ];
    
    // Create ScoreRatingsPaymentsOpinions subsections
    const scoreRatingsSubsections = [
      {
        title: 'Credit Score and Rating History Summary',
        data: [
          { date: '01/03/2023', fieldName: 'Score', type: 'CRED', score: 'E', description: 'Not Scored', source: 'Creditsafe' },
          { date: '01/03/2023', fieldName: 'Score', type: 'CRED', score: 'No credit score', description: 'In Administration', source: 'Creditsafe' },
          { date: '-', fieldName: 'Historic Score', type: 'CRED', score: 'D', description: 'High Risk', source: 'Creditsafe' },
          { date: '-', fieldName: 'Historic Score', type: 'CRED', score: '0', description: 'High Risk', source: 'Creditsafe' },
        ]
      },
      {
        title: 'Additional Data - Rating History',
        data: [
          { name: '01/03/2023', value: 'RATING HISTORY: -21 - In Administration', source: 'Creditsafe' },
          { name: '27-02-2023', value: 'RATING HISTORY: -28 - Administrator Appointed', source: 'Creditsafe' },
          { name: '23-02-2023', value: 'RATING HISTORY: -11 - Administration Order', source: 'Creditsafe' },
          { name: '27-01-2023', value: 'RATING HISTORY: -50 - Score Suspended - Negative Press Event', source: 'Creditsafe' },
          { name: '21-01-2023', value: 'RATING HISTORY: 29 - High Risk', source: 'Creditsafe' },
          { name: '24/09/2022', value: 'RATING HISTORY: 49 - Moderate Risk', source: 'Creditsafe' },
          { name: '19/09/2021', value: 'RATING HISTORY: 72 - Very Low Risk', source: 'Creditsafe' },
          { name: '29/10/2020', value: 'RATING HISTORY: 74 - Very Low Risk', source: 'Creditsafe' },
          { name: '08/09/2020', value: 'RATING HISTORY: 67 - Low Risk', source: 'Creditsafe' },
          { name: '04/09/2020', value: 'RATING HISTORY: 78 - Very Low Risk', source: 'Creditsafe' },
          { name: '15/07/2020', value: 'RATING HISTORY: -18 - Financial Statements too old', source: 'Creditsafe' },
          { name: '21-12-2019', value: 'RATING HISTORY: 78 - Very Low Risk', source: 'Creditsafe' },
          { name: '06/12/2019', value: 'RATING HISTORY: 86 - Very Low Risk', source: 'Creditsafe' },
          { name: '15/10/2019', value: 'RATING HISTORY: 66 - Low Risk', source: 'Creditsafe' },
          { name: '08/04/2019', value: 'RATING HISTORY: 62 - Low Risk', source: 'Creditsafe' },
          { name: '05/04/2019', value: 'RATING HISTORY: 44 - Moderate Risk', source: 'Creditsafe' },
          { name: '01/04/2019', value: 'RATING HISTORY: -18 - Financial Statements too old', source: 'Creditsafe' },
          { name: '23-03-2019', value: 'RATING HISTORY: 44 - Moderate Risk', source: 'Creditsafe' },
          { name: '19/03/2019', value: 'RATING HISTORY: 50 - Moderate Risk', source: 'Creditsafe' },
          { name: '07/02/2019', value: 'RATING HISTORY: 44 - Moderate Risk', source: 'Creditsafe' },
          { name: '21/12/2017', value: 'RATING HISTORY: 50 - Moderate Risk', source: 'Creditsafe' },
          { name: '30/12/2016', value: 'RATING HISTORY: 62 - Low Risk', source: 'Creditsafe' },
          { name: '23/07/2016', value: 'RATING HISTORY: 62 - Low Risk', source: 'Creditsafe' },
          { name: '08/07/2016', value: 'RATING HISTORY: 56 - Low Risk', source: 'Creditsafe' },
          { name: '24/05/2016', value: 'RATING HISTORY: 62 - Low Risk', source: 'Creditsafe' },
          { name: '29/12/2015', value: 'RATING HISTORY: 56 - Low Risk', source: 'Creditsafe' },
          { name: '24/12/2015', value: 'RATING HISTORY: 56 - Low Risk', source: 'Creditsafe' },
          { name: '23/09/2015', value: 'RATING HISTORY: 55 - Low Risk', source: 'Creditsafe' },
          { name: '04/09/2015', value: 'RATING HISTORY: 56 - Low Risk', source: 'Creditsafe' },
          { name: '17/01/2015', value: 'RATING HISTORY: 55 - Low Risk', source: 'Creditsafe' },
          { name: '15/01/2015', value: 'RATING HISTORY: 55 - Low Risk', source: 'Creditsafe' },
          { name: '05/01/2015', value: 'RATING HISTORY: -18 - Financial Statements too old', source: 'Creditsafe' },
          { name: '24-08-2014', value: 'RATING HISTORY: 55 - Low Risk', source: 'Creditsafe' },
          { name: '10/04/2014', value: 'RATING HISTORY: 69 - Low Risk', source: 'Creditsafe' },
          { name: '27/03/2014', value: 'RATING HISTORY: 58 - Low Risk', source: 'Creditsafe' },
          { name: '22/11/2013', value: 'RATING HISTORY: 69 - Low Risk', source: 'Creditsafe' },
          { name: '08/10/2013', value: 'RATING HISTORY: 46 - Moderate Risk', source: 'Creditsafe' },
          { name: '20/02/2013', value: 'RATING HISTORY: 37 - Moderate Risk', source: 'Creditsafe' },
          { name: '14/02/2013', value: 'RATING HISTORY: 24 - High Risk', source: 'Creditsafe' },
          { name: '15/01/2013', value: 'RATING HISTORY: 37 - Moderate Risk', source: 'Creditsafe' },
          { name: '10/01/2013', value: 'RATING HISTORY: 49 - Moderate Risk', source: 'Creditsafe' },
          { name: '05/01/2013', value: 'RATING HISTORY: -18 - Financial Statements too old', source: 'Creditsafe' },
          { name: '23-05-2012', value: 'RATING HISTORY: 49 - Moderate Risk', source: 'Creditsafe' },
          { name: '04/05/2012', value: 'RATING HISTORY: 60 - Low Risk', source: 'Creditsafe' },
          { name: '02/05/2012', value: 'RATING HISTORY: 69 - Low Risk', source: 'Creditsafe' },
          { name: '01/05/2012', value: 'RATING HISTORY: 67 - Low Risk', source: 'Creditsafe' },
          { name: '02/07/2011', value: 'RATING HISTORY: -18 - Financial Statements too old', source: 'Creditsafe' },
          { name: '16-09-2010', value: 'RATING HISTORY: 67 - Low Risk', source: 'Creditsafe' },
          { name: '21/10/2009', value: 'RATING HISTORY: 69 - Low Risk', source: 'Creditsafe' },
          { name: '23/07/2009', value: 'RATING HISTORY: 64 - Low Risk', source: 'Creditsafe' },
          { name: '21/07/2009', value: 'RATING HISTORY: 78 - Very Low Risk', source: 'Creditsafe' },
          { name: '03/06/2009', value: 'RATING HISTORY: 87 - Very Low Risk', source: 'Creditsafe' },
          { name: '24/04/2009', value: 'RATING HISTORY: 78 - Very Low Risk', source: 'Creditsafe' },
          { name: '02/03/2009', value: 'RATING HISTORY: 81 - Very Low Risk', source: 'Creditsafe' },
          { name: '22/07/2008', value: 'RATING HISTORY: 63 - Low Risk', source: 'Creditsafe' },
          { name: '23/07/2007', value: 'RATING HISTORY: 68 - Low Risk', source: 'Creditsafe' },
          { name: '15/08/2005', value: 'RATING HISTORY: 73 - Very Low Risk', source: 'Creditsafe' },
          { name: '27/06/2003', value: 'RATING HISTORY: 69 - Low Risk', source: 'Creditsafe' },
          { name: '04/06/2003', value: 'RATING HISTORY: 64 - Low Risk', source: 'Creditsafe' },
          { name: '04/09/2002', value: 'RATING HISTORY: 82 - Very Low Risk', source: 'Creditsafe' },
          { name: '15/05/2002', value: 'RATING HISTORY: 55 - Low Risk', source: 'Creditsafe' },
          { name: '17/12/2001', value: 'RATING HISTORY: 30 - Moderate Risk', source: 'Creditsafe' },
          { name: '09/12/2001', value: 'RATING HISTORY: 30 - Moderate Risk', source: 'Creditsafe' },
          { name: '15/11/2001', value: 'RATING HISTORY: 30 - Moderate Risk', source: 'Creditsafe' },
          { name: '10/11/2001', value: 'RATING HISTORY: 30 - Moderate Risk', source: 'Creditsafe' },
          { name: '08/09/2001', value: 'RATING HISTORY: 24 - High Risk', source: 'Creditsafe' },
          { name: '07/09/2001', value: 'RATING HISTORY: 24 - High Risk', source: 'Creditsafe' },
          { name: '30/08/2001', value: 'RATING HISTORY: 24 - High Risk', source: 'Creditsafe' },
          { name: '18/07/2001', value: 'RATING HISTORY: 24 - High Risk', source: 'Creditsafe' },
        ]
      },
      {
        title: 'Insight',
        data: [
          { name: 'Rating Score Trend', value: 'The company\'s credit rating shows significant volatility over the 15-year period (2001-2016), with scores ranging from -18 (Financial Statements too old) to 87 (Very Low Risk).', source: '' },
          { name: 'Peak Performance Period', value: 'Between 2002-2009, the company achieved its highest ratings, with scores consistently in the 60-87 range, indicating "Low Risk" to "Very Low Risk" credit quality.', source: '' },
          { name: 'Risk Episodes', value: 'Notable deterioration occurred in early 2001 (scores dropped to 24 - High Risk) and during 2011-2015 with multiple instances of -18 scores due to outdated financial statements.', source: '' },
          { name: 'Recent Stability', value: 'From mid-2015 to end-2016, ratings stabilized in the 55-62 range (Low Risk category), suggesting improved credit management and timely financial reporting.', source: '' },
          { name: 'Key Insight', value: 'The recurring -18 scores highlight critical gaps in financial statement filing, which directly impacted creditworthiness assessment. Maintaining current financial disclosures is essential for favorable credit ratings.', source: '' },
        ]
      }
    ];
    
    // Create CompanyOfficialRegisterData subsections
    const companyOfficialRegisterDataSubsections = [
      {
        title: 'Company Filing & Registration Details',
        data: [
          { name: 'Date of Incorporation', value: '22/09/1997', source: 'Creditsafe' },
          { name: 'Last Filed Annual Accounts (Year)', value: '2022', source: 'Creditsafe' },
          { name: 'Last Filed Accounts (Date)', value: '20/09/2022', source: 'Creditsafe' },
          { name: 'Next Accounts Due (Year)', value: '2023', source: 'Creditsafe' },
          { name: 'Next Accounts Due (Date)', value: '28/03/2023', source: 'Creditsafe' },
          { name: 'Filing Compliant', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
        ]
      },
      {
        title: 'Company History & Events',
        data: [
          { date: '17/07/2024', event: 'Mr M.J. Mitchell has resigned as company secretary' },
          { date: '16/07/2024', event: 'Mr M.J. Mitchell has left the board' },
          { date: '02/03/2023', event: 'Change of Company Postcode' },
          { date: '02/03/2023', event: 'Change in Registered Office' },
          { date: '24/02/2023', event: 'Payment Data Update Received' },
          { date: '27/01/2023', event: 'Creditsafe Limit Refinement' },
          { date: '27/01/2023', event: 'Creditsafe Rating Refinement' },
          { date: '10/10/2022', event: 'Confirmation Statement' },
          { date: '23/09/2022', event: 'New Accounts Filed' },
          { date: '23/09/2022', event: 'New Accounts Filed' },
          { date: '18/09/2021', event: 'Confirmation Statement' },
          { date: '18/09/2021', event: 'New Accounts Filed' },
          { date: '18/09/2021', event: 'New Accounts Filed' },
          { date: '19/08/2021', event: 'Change of Company Postcode' },
          { date: '19/08/2021', event: 'Change in Registered Office' },
          { date: '08/06/2021', event: 'Mr D.R. Terry has left the board' },
          { date: '29/10/2020', event: 'Mr G.A. Smith has left the board' },
          { date: '11/09/2020', event: 'Confirmation Statement' },
          { date: '09/09/2020', event: 'AED CONSULTANCY LIMITED has left the board' },
          { date: '09/09/2020', event: 'New Board Member Mr A.E. Dunne appointed' },
          { date: '07/09/2020', event: 'New Accounts Filed' },
          { date: '20/11/2019', event: 'New Accounts Filed' },
          { date: '15/10/2019', event: 'Mr G.J. Bishop has left the board' },
          { date: '14/10/2019', event: 'Payment Data Update Received' },
          { date: '03/10/2019', event: 'Confirmation Statement' },
          { date: '08/04/2019', event: 'New Board Member Mr D.R. Terry appointed' },
          { date: '08/04/2019', event: 'New Accounts Filed' },
          { date: '23/03/2019', event: 'New Accounts Filed' },
          { date: '19/03/2019', event: 'Payment Data Update Received' },
          { date: '07/02/2019', event: 'Payment Data Update Received' },
          { date: '12/09/2018', event: 'Payment Data Update Received' },
          { date: '21/12/2017', event: 'Confirmation Statement' },
          { date: '21/12/2017', event: 'New Accounts Filed' },
          { date: '24/10/2017', event: 'New Accounts Filed' },
          { date: '24/10/2017', event: 'Confirmation Statement' },
          { date: '30/12/2016', event: 'Mr R.P. Bentley has left the board' },
          { date: '29/12/2016', event: 'Payment Data Update Received' },
          { date: '29/12/2016', event: 'New Accounts Filed' },
          { date: '12/10/2016', event: 'New Accounts Filed' },
          { date: '23/07/2016', event: 'Annual Returns' },
          { date: '08/07/2016', event: 'Payment Data Update Received' },
          { date: '24/05/2016', event: 'Payment Data Update Received' },
          { date: '28/12/2015', event: 'Payment Data Update Received' },
          { date: '24/12/2015', event: 'New Accounts Filed' },
          { date: '17/10/2015', event: 'Payment Data Update Received' },
          { date: '23/09/2015', event: 'Annual Returns' },
          { date: '04/09/2015', event: 'Payment Data Update Received' },
          { date: '16/01/2015', event: 'Payment Data Update Received' },
          { date: '02/12/2014', event: 'New Accounts Filed' },
          { date: '13/09/2014', event: 'New Board Member Mr G.A. Smith appointed' },
          { date: '22/11/2013', event: 'Annual Returns' },
          { date: '22/11/2013', event: 'New Accounts Filed' },
          { date: '16/10/2013', event: 'New Accounts Filed' },
          { date: '15/01/2013', event: 'Annual Returns' },
          { date: '15/01/2013', event: 'New Accounts Filed' },
          { date: '12/11/2012', event: 'New Accounts Filed' },
          { date: '29/10/2012', event: 'Annual Returns' },
          { date: '23/05/2012', event: 'New Board Member Mr R.P. Bentley appointed' },
          { date: '09/05/2012', event: 'Mr B.W. Plumb has left the board' },
          { date: '04/05/2012', event: 'New Board Member Mr B.W. Plumb appointed' },
          { date: '04/05/2012', event: 'New Accounts Filed' },
          { date: '02/05/2012', event: 'New Accounts Filed' },
          { date: '02/05/2012', event: 'New Board Member Mr B. Plumb appointed' },
          { date: '26/04/2012', event: 'New Board Member AED CONSULTANCY LIMITED appointed' },
          { date: '24/01/2012', event: 'Mr D.C. Bishop has left the board' },
          { date: '23/01/2012', event: 'Annual Returns' },
          { date: '23/01/2012', event: 'Change in Registered Office' },
          { date: '18/08/2011', event: 'Change of Company Postcode' },
          { date: '18/09/2010', event: 'Mr R.C. Bishop has left the board' },
          { date: '30/06/2010', event: 'Annual Returns' },
          { date: '30/06/2010', event: 'New Accounts Filed' },
          { date: '23/10/2009', event: 'New Accounts Filed' },
          { date: '23/07/2009', event: 'Annual Returns' },
          { date: '09/09/2008', event: 'New Accounts Filed' },
          { date: '22/07/2008', event: 'Annual Returns' },
          { date: '06/11/2007', event: 'New Accounts Filed' },
          { date: '23/07/2007', event: 'Annual Returns' },
          { date: '23/07/2007', event: 'New Accounts Filed' },
          { date: '28/07/2006', event: 'New Accounts Filed' },
          { date: '15/08/2005', event: 'New Accounts Filed' },
          { date: '21/05/2004', event: 'New Accounts Filed' },
        ]
      },
      {
        title: 'Insight',
        data: [
          { name: 'Insight', value: 'BRAEFORGE LIMITED has failed to file its annual accounts on time or meet statutory filing requirements, which is a critical red flag indicating potential financial distress, cash flow problems, poor corporate governance, or administrative dysfunction; this non-compliance subjects the company to regulatory penalties, increases scrutiny from creditors and regulators, and often signals underlying business challenges.', source: '' },
        ]
      }
    ];
    
    // Payment Experience subsections for BRAEFORGE LIMITED
    const paymentExperienceSubsections = [
      {
        title: 'Payment Information',
        data: [
          { name: 'paymentInformation', value: 'TrendNotAvailable', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'dbt', value: '0.79', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'industryDbt', value: '7', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
        ]
      },
      {
        title: 'Payment Summary',
        data: [
          { name: 'Payments on File', value: '73', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments on Time', value: '72', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Paid Late', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Sent Legal', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Still Owing Late', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Still Owing', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Within Terms', value: '71', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
        ]
      },
      {
        title: 'Late Payments',
        data: [
          { name: 'Payments 0–30 Days Late', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments 31–60 Days Late', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments 61–90 Days Late', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Paid 0–30 Days', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Paid 31–60 Days', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Paid 61–90 Days', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Paid 90+ Days', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Paid 90+ Days Late', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
        ]
      },
      {
        title: 'Outstanding',
        data: [
          { name: 'Total Balance Still Owing', value: '2,085.24', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Total Balance Still Owing Late', value: '152,222.70', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Highest Invoice Value Outstanding', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
        ]
      },
      {
        title: 'Invoice Metrics',
        data: [
          { name: 'Average Invoice Value', value: '2,085.24', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Total Invoice Values', value: '152,222.70', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Weighted DBT (Days Beyond Terms)', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
        ]
      },
      {
        title: 'Invoice Counts',
        data: [
          { name: 'Paid Within Terms', value: '71', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Paid 1–30 Days Late', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Paid 31–60 Days Late', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Paid 61–90 Days Late', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Paid 91+ Days Late', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
        ]
      },
      {
        title: 'Outstanding Invoices',
        data: [
          { name: 'Outstanding Within Terms', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Outstanding 1–30 Days', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Outstanding 31–60 Days', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Outstanding 61–90 Days', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Outstanding 91+ Days', value: '0', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
        ]
      }
    ];
    
    const paymentExperienceSummary = [
      'Key Metrics : ✅ 98.6% on-time | £0 outstanding'
    ];
    
    // Economic Activities subsections for BRAEFORGE LIMITED
    const economicActivitiesSubsections = [
      {
        title: 'Economic Activities Table',
        data: [
          { 
            classificationSystem: 'SIC2007',
            code: '46330',
            type: 'PRMY',
            description: 'Wholesale of dairy products, eggs and edible oils and fats.',
            isHighlighted: true,
            highlightColor: 'green'
          },
          { 
            classificationSystem: 'NACE2',
            code: '4633',
            type: 'PRMY',
            description: 'Wholesale of dairy products, eggs and edible oils and fats.',
            isHighlighted: true,
            highlightColor: 'green'
          },
          { 
            classificationSystem: '',
            code: '',
            type: '',
            description: ''
          }
        ]
      },
      {
        title: 'Activity Description',
        data: [
          {
            name: 'Activity description',
            value: 'Dairy processor and wholesale distributor.',
            source: 'Creditsafe'
          }
        ]
      }
    ];
    
    const economicActivitiesSummary = [
      'The company operates primarily in the wholesale and processing of dairy products, classified under SIC2007 (46330) and NACE2 (4633). The official classification descriptions enable precise sector benchmarking, identify specific risks such as perishable inventory management, food safety compliance, and commodity price volatility, and allow application of industry-specific credit policies for the food wholesale sector.'
    ];
    
    // Share Capital subsections for BRAEFORGE LIMITED
    const shareCapitalSubsections = [
      {
        title: 'sharesIssued',
        data: [
          { name: 'numberOfShares', value: '504050', source: 'Creditsafe' }
        ]
      },
      {
        title: 'paidUpCapital',
        data: [
          { name: 'currency', value: 'GBP', source: 'Creditsafe' },
          { name: 'amount', value: '485300', source: 'Creditsafe' }
        ]
      }
    ];
    
    allSections = [
      { title: 'Company Identification', data: [], subsections: companyIdSubsections },
      { title: 'ScoreRatingsPaymentsOpinions', data: [], subsections: scoreRatingsSubsections },
      { title: 'CompanyOfficialRegisterData', data: [], subsections: companyOfficialRegisterDataSubsections },
      { title: 'PaymentExperience', data: [], subsections: paymentExperienceSubsections, summary: paymentExperienceSummary },
      { title: 'Economic Activities', data: [], subsections: economicActivitiesSubsections, summary: economicActivitiesSummary },
      { title: 'Facilities', data: facilitiesData },
      { title: 'Other Relevant Assets', data: economicActivitiesDataMap['BRAEFORGE LIMITED - Other Relevant Assets'] || [] },
      { title: 'ShareCapital', data: [], subsections: shareCapitalSubsections },
      { title: 'Banks', data: economicActivitiesDataMap['BRAEFORGE LIMITED - Banks'] || [] },
      { title: 'ParentCompany', data: economicActivitiesDataMap['BRAEFORGE LIMITED - Parent Company'] || [] },
      { title: 'BoardComposition', data: economicActivitiesDataMap['BRAEFORGE LIMITED - Board Composition'] || [] },
      { title: 'Bankruptcies', data: economicActivitiesDataMap['BRAEFORGE LIMITED - Bankruptcies'] || [] },
      { 
        title: 'BankruptciesAsCreditor', 
        data: [],
        subsections: [
          {
            title: 'Bankruptcies as Creditor',
            data: []
          }
        ],
        bankruptciesAsCreditorData: [
          { date: '13/08/2019', defendant: 'R K Patel & Sons (UK) Ltd', regNo: 'Not Available', currency: 'GBP', amount: '746' },
          { date: '15/01/2010', defendant: "Mochachino's Ltd", regNo: 'Not Available', currency: 'GBP', amount: '1,552' }
        ],
        insight: "Two cases — one in 2019 (£746) against R K Patel & Sons (UK) Ltd, and one in 2010 (£1,552) against Mochachino's Ltd. Helps to Look up details in UK Companies House. Without reg number, there can be potential duplicates"
      },
      {
        title: 'Group',
        data: [],
        subsections: [
          {
            title: 'Ultimate Parent',
            data: []
          },
          {
            title: 'Group Companies',
            data: []
          }
        ],
        ultimateParentData: [
          { companyName: 'GORDON AND MACPHAIL (HOLDINGS) LIMITED', registrationNumber: 'SC441965', country: 'United Kingdom', ownershipPercentage: '100%', ownershipType: 'Direct' }
        ],
        groupCompaniesData: [
          { companyName: 'GORDON AND MACPHAIL (HOLDINGS) LIMITED', registrationNumber: 'SC441965', country: 'United Kingdom', ownershipPercentage: '100%', ownershipType: 'Ultimate Owner' },
          { companyName: 'GORDON & MACPHAIL LIMITED', registrationNumber: 'SC005514', country: 'United Kingdom', ownershipPercentage: '100%', ownershipType: 'Subsidiary' },
          { companyName: 'GORDON & MACPHAIL (ELGIN) LIMITED', registrationNumber: 'SC000708', country: 'United Kingdom', ownershipPercentage: '100%', ownershipType: 'Subsidiary' },
          { companyName: 'BRAEFORGE LIMITED', registrationNumber: '03437953', country: 'United Kingdom', ownershipPercentage: '100%', ownershipType: 'Subsidiary' }
        ],
        insight: "The ownership hierarchy reveals that BRAEFORGE LIMITED operates within a wholly-owned subsidiary structure under GORDON AND MACPHAIL (HOLDINGS) LIMITED. This 100% ownership across all entities suggests strong centralized control and strategic alignment. The parent company's ownership stake eliminates minority shareholder concerns and enables streamlined decision-making. However, this structure also means BRAEFORGE's financial performance is directly tied to the group's overall strategy and financial health."
      },
      { 
        title: 'Employees', 
        data: [], 
        insight: "The data reveals a concerning workforce decline trend. From a peak of 280 employees in 2018, the company has experienced a steady reduction to 207 employees by 2021. This represents a 26% decrease in headcount over the three-year period. Such a significant workforce reduction could indicate operational restructuring, automation initiatives, cost-cutting measures, or declining business volumes. This downward trajectory warrants close monitoring, as it may impact the company's operational capacity, service delivery, and overall competitive position in the market."
      },
      {
        title: 'Shareholders',
        data: [],
        subsections: [
          {
            title: 'Basic Shareholder Information',
            data: [
              { name: 'name', value: 'BRAEFORGE INVESTMENT LIMITED', source: 'Creditsafe' },
              { name: 'identificationNumber', value: '', source: 'Creditsafe' },
              { name: 'percentage', value: '100', source: 'Creditsafe' },
              { name: 'currency', value: 'GBP', source: 'Creditsafe' },
              { name: 'amount', value: '504050', source: 'Creditsafe' },
            ]
          },
          {
            title: 'Preference Shares',
            data: [
              { name: 'Currency', value: 'GBP', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
              { name: 'Value per Share', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
              { name: 'Number of Shares', value: '466,550', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
              { name: 'Total Value', value: '466,550', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
              { name: 'Percentage of Shares Held', value: '92.56%', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
              { name: 'Registration Number', value: '7975926', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
            ]
          },
          {
            title: 'Ordinary B Shares',
            data: [
              { name: 'Currency', value: 'GBP', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
              { name: 'Value per Share', value: '0.5', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
              { name: 'Number of Shares', value: '37,500', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
              { name: 'Total Value', value: '18,750', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
              { name: 'Percentage of Shares Held', value: '7.44%', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
              { name: 'Registration Number', value: '7975926', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
            ]
          },
          {
            title: 'Insight',
            data: [
              { 
                name: 'Shareholder Structure Analysis', 
                value: 'BRAEFORGE INVESTMENT LIMITED maintains 100% ownership with a dual-share structure comprising 92.56% preference shares (£466,550) and 7.44% ordinary B shares (£18,750). This capital allocation—where preference shares constitute the vast majority—suggests a financing structure that prioritizes fixed dividend payments and liquidation preferences for preference shareholders while maintaining voting control through ordinary shares. The significant preference share component (£466,550 vs £18,750 ordinary) indicates the company may be structured to provide steady returns to investors while operational control remains with ordinary shareholders. Both share classes are registered under number 7975926, confirming unified corporate registration. This dual-class structure is commonly used in private companies to balance capital needs with governance control.', 
                source: '' 
              }
            ]
          }
        ]
      },
      { title: 'Mortgages', data: economicActivitiesDataMap['BRAEFORGE LIMITED - Mortgages'] || [] },
      { 
        title: 'Mortgage Details', 
        data: [],
        mortgageDetailsData: economicActivitiesDataMap['BRAEFORGE LIMITED - Mortgage Details'] || []
      },
    ];
  }
  
  // Add SPEYMALT WHISKY DISTRIBUTORS LIMITED specific data blocks with sections
  if (companyName === 'SPEYMALT WHISKY DISTRIBUTORS LIMITED') {
    // Create all 4 subsections for Company Identification
    const companyIdSubsections = [
      {
        title: 'Company Overview',
        data: [
          { name: 'Company Name', value: 'SPEYMALT WHISKY DISTRIBUTORS LIMITED', source: 'Creditsafe' },
          { name: 'Provider', value: 'CREDITSAFE - Group', source: 'Creditsafe' },
          { name: 'Legal Form', value: 'Private Limited with Share Capital', source: 'Creditsafe' },
          { name: 'Legal Code', value: 'LTD', source: 'Creditsafe' },
          { name: 'Legacy Code', value: 'LTD', source: 'Creditsafe' },
          { name: 'Date of Incorporation', value: '1962-04-11', source: 'Creditsafe' },
          { name: 'Ownership Type', value: 'Ultimately Owned', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Start of Activity', value: 'Not Available', source: 'Creditsafe' },
        ]
      },
      {
        title: 'Company Identifiers',
        data: [
          { name: 'GB-0-SC021237', value: 'Provider Internal ID', source: 'Creditsafe' },
          { name: 'SC021237', value: 'Registration Number', source: 'Creditsafe' },
          { name: 'GB003/0/SC021237', value: 'Other Identifier', source: 'Creditsafe' },
        ]
      },
      {
        title: 'Registered Address',
        data: [
          { name: 'Full Address', value: 'ROTHES, ABERLOUR, MORAYSHIRE, IV30 1JY', source: 'Creditsafe' },
          { name: 'Address Line 1', value: 'ROTHES', source: 'Creditsafe' },
          { name: 'Address Line 2', value: 'ABERLOUR', source: 'Creditsafe' },
          { name: 'Postcode', value: 'IV30 1JY', source: 'Creditsafe' },
          { name: 'Area', value: 'MORAYSHIRE', source: 'Creditsafe' },
          { name: 'Country Code', value: 'GBR', source: 'Creditsafe' },
          { name: 'Country', value: 'United Kingdom of Great Britain and Northern Ireland', source: 'Creditsafe' },
          { name: 'Telephone', value: '01340831000', source: 'Creditsafe' },
          { name: 'Website', value: 'http://www.speymalt.com', source: 'Creditsafe' },
        ]
      },
      {
        title: 'Company Status',
        data: [
          { name: 'Current Company Status', value: 'Active', source: 'Creditsafe' },
        ]
      }
    ];
    
    const companySummary = [
      'This company is an active private limited company incorporated on 11 April 1962, making it over 60 years old.',
      'It operates from Rothes, Aberlour in Morayshire, Scotland (postcode IV30 1JY).',
      'The company is classified as \'Ultimately Owned\', indicating it is part of a larger corporate structure.'
    ];
    
    // Score, Ratings, Payments & Opinions subsections
    const scoreRatingsSubsections = [
      {
        title: 'Credit Score Summary',
        data: [
          { date: '30/06/2022', fieldName: 'CREDIT SCORE', type: 'Creditsafe Score', score: '55', description: 'Low Risk', source: 'Creditsafe' },
        ]
      },
      {
        title: 'Credit Limit Summary',
        data: [
          { name: 'CREDIT LIMIT', type: 'Recommended Credit Limit', amount: '3,500,000', currency: 'GBP', additionalInfo: 'Based on financial analysis', source: 'Creditsafe' },
          { name: 'CREDIT LIMIT', type: 'Provider Credit Limit', amount: '3,500,000', currency: 'GBP', additionalInfo: 'Standard assessment', source: 'Creditsafe' },
          { name: 'CREDIT LIMIT', type: 'Contract Limit', amount: '11,500,000', currency: 'GBP', additionalInfo: 'Current Contract Limit: 11,500,000 GBP', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
        ]
      },
      {
        title: 'Historic Credit Limit Timeline',
        data: [
          { name: '30/06/2022', value: '3,500,000 GBP', source: 'Creditsafe' },
          { name: '31/01/2022', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '31/12/2021', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '30/09/2021', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '30/06/2021', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '31/03/2021', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '31/12/2020', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '30/09/2020', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '30/06/2020', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '31/03/2020', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '31/12/2019', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '30/09/2019', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '28/06/2019', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '29/03/2019', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '31/12/2018', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '28/09/2018', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '29/06/2018', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '30/03/2018', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '29/12/2017', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '29/09/2017', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '30/06/2017', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '31/03/2017', value: '3,550,000 GBP', source: 'Creditsafe' },
          { name: '30/12/2016', value: '3,150,000 GBP', source: 'Creditsafe' },
          { name: '30/09/2016', value: '3,150,000 GBP', source: 'Creditsafe' },
          { name: '01/07/2016', value: '3,150,000 GBP', source: 'Creditsafe' },
          { name: '01/04/2016', value: '3,150,000 GBP', source: 'Creditsafe' },
          { name: '01/01/2016', value: '3,150,000 GBP', source: 'Creditsafe' },
          { name: '02/10/2015', value: '3,150,000 GBP', source: 'Creditsafe' },
          { name: '01/07/2015', value: '3,150,000 GBP', source: 'Creditsafe' },
          { name: '01/04/2015', value: '3,150,000 GBP', source: 'Creditsafe' },
          { name: '02/01/2015', value: '3,150,000 GBP', source: 'Creditsafe' },
        ]
      },
      {
        title: 'Rating History Summary',
        data: [
          { name: '30/06/2022', value: 'RATING HISTORY: 55 - Low Risk', source: 'Creditsafe' },
          { name: '31/01/2022', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '31/12/2021', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '30/09/2021', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '30/06/2021', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '31/03/2021', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '31/12/2020', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '30/09/2020', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '30/06/2020', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '31/03/2020', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '31/12/2019', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '30/09/2019', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '28/06/2019', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '29/03/2019', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '31/12/2018', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '28/09/2018', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '29/06/2018', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '30/03/2018', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '29/12/2017', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '29/09/2017', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '30/06/2017', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '31/03/2017', value: 'RATING HISTORY: 57 - Low Risk', source: 'Creditsafe' },
          { name: '30/12/2016', value: 'RATING HISTORY: 54 - Low Risk', source: 'Creditsafe' },
          { name: '30/09/2016', value: 'RATING HISTORY: 54 - Low Risk', source: 'Creditsafe' },
          { name: '01/07/2016', value: 'RATING HISTORY: 54 - Low Risk', source: 'Creditsafe' },
          { name: '01/04/2016', value: 'RATING HISTORY: 54 - Low Risk', source: 'Creditsafe' },
          { name: '01/01/2016', value: 'RATING HISTORY: 54 - Low Risk', source: 'Creditsafe' },
          { name: '02/10/2015', value: 'RATING HISTORY: 54 - Low Risk', source: 'Creditsafe' },
          { name: '01/07/2015', value: 'RATING HISTORY: 54 - Low Risk', source: 'Creditsafe' },
          { name: '01/04/2015', value: 'RATING HISTORY: 54 - Low Risk', source: 'Creditsafe' },
          { name: '02/01/2015', value: 'RATING HISTORY: 54 - Low Risk', source: 'Creditsafe' },
          { name: '03/10/2014', value: 'RATING HISTORY: 54 - Low Risk', source: 'Creditsafe' },
          { name: '04/07/2014', value: 'RATING HISTORY: 54 - Low Risk', source: 'Creditsafe' },
          { name: '04/04/2014', value: 'RATING HISTORY: 54 - Low Risk', source: 'Creditsafe' },
          { name: '03/01/2014', value: 'RATING HISTORY: 54 - Low Risk', source: 'Creditsafe' },
          { name: '04/10/2013', value: 'RATING HISTORY: 54 - Low Risk', source: 'Creditsafe' },
          { name: '05/07/2013', value: 'RATING HISTORY: 54 - Low Risk', source: 'Creditsafe' },
          { name: '05/04/2013', value: 'RATING HISTORY: 54 - Low Risk', source: 'Creditsafe' },
          { name: '04/01/2013', value: 'RATING HISTORY: 54 - Low Risk', source: 'Creditsafe' },
          { name: '05/10/2012', value: 'RATING HISTORY: 54 - Low Risk', source: 'Creditsafe' },
          { name: '06/07/2012', value: 'RATING HISTORY: 54 - Low Risk', source: 'Creditsafe' },
        ]
      },
      {
        title: 'Additional Insights',
        data: [
          { name: 'Score Commentary', value: 'Company maintains stable Low Risk rating (54-57) over 10+ year period with consistent credit limit recommendations around £3.5M.', source: 'Creditsafe' },
        ]
      },
      {
        title: 'Insight',
        data: [
          { name: 'Credit Profile Stability', value: 'SPEYMALT WHISKY DISTRIBUTORS LIMITED demonstrates exceptional credit stability with Low Risk ratings (54-57) consistently maintained from 2012 to 2022, reflecting strong financial management and operational reliability.' },
          { name: 'Credit Limit Evolution', value: 'The company\'s recommended credit limit has remained steady at approximately £3.5 million throughout the period, with a notable contract limit of £11.5 million GBP, indicating significant creditworthiness and business capacity.' },
          { name: 'Risk Assessment Trend', value: 'The consistent "Low Risk" classification across all rating periods demonstrates minimal volatility in credit quality, suggesting predictable cash flows, sound financial health, and robust business fundamentals.' },
        ]
      }
    ];
    
    // Company Official Register Data subsections for SPEYMALT
    const companyOfficialRegisterDataSubsections = [
      {
        title: 'Company Registration and Filing Summary',
        data: [
          { name: 'Registration Data - Inscription Date', value: '11/04/1962', source: 'Creditsafe' },
          { name: 'Registration Data - Year', value: '2023', source: 'Creditsafe' },
          { name: 'Last Filed Annual Accounts - Date', value: '22/11/2023', source: 'Creditsafe' },
          { name: 'Last Filed Annual Accounts - Year', value: '2024', source: 'Creditsafe' },
          { name: 'Next Accounts Due Date - Date', value: '30/11/2024', source: 'Creditsafe' },
          { name: 'Filing Compliant', value: 'FALSE', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
          { name: 'Odds of Failure', value: '3980:01:00', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
        ]
      },
      {
        title: 'Additional / Company History',
        data: [
          { name: '03/10/2024', value: 'COMPANY HISTORY - Mr D.T. King has left the board', source: 'Creditsafe' },
          { name: '18/04/2024', value: 'COMPANY HISTORY - New Board Member Mr P.F. White appointed', source: 'Creditsafe' },
          { name: '04/04/2024', value: 'COMPANY HISTORY - Mr E.C. MacKintosh has left the board', source: 'Creditsafe' },
          { name: '08/12/2023', value: 'COMPANY HISTORY - Confirmation Statement', source: 'Creditsafe' },
          { name: '30/11/2023', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '30/11/2023', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '08/12/2022', value: 'COMPANY HISTORY - Confirmation Statement', source: 'Creditsafe' },
          { name: '23/11/2022', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '23/11/2022', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '07/10/2022', value: 'COMPANY HISTORY - Mr J.A. Bishop has left the board', source: 'Creditsafe' },
          { name: '03/06/2022', value: 'COMPANY HISTORY - New Board Member Mr A.P. Manson appointed', source: 'Creditsafe' },
          { name: '06/12/2021', value: 'COMPANY HISTORY - Confirmation Statement', source: 'Creditsafe' },
          { name: '12/11/2021', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '07/09/2021', value: 'COMPANY HISTORY - New Company Secretary Mr B.A. Cookman appointed', source: 'Creditsafe' },
          { name: '03/09/2021', value: 'COMPANY HISTORY - New Board Member Mr B.A. Cookman appointed', source: 'Creditsafe' },
          { name: '24/06/2021', value: 'COMPANY HISTORY - Mr N. Ross has left the board', source: 'Creditsafe' },
          { name: '26/05/2021', value: 'COMPANY HISTORY - Mr N. Ross has resigned as company secretary', source: 'Creditsafe' },
          { name: '18/12/2020', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '05/12/2020', value: 'COMPANY HISTORY - Confirmation Statement', source: 'Creditsafe' },
          { name: '05/12/2019', value: 'COMPANY HISTORY - Confirmation Statement', source: 'Creditsafe' },
          { name: '22/11/2019', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '28/08/2019', value: 'COMPANY HISTORY - Ms G.A. Watson has left the board', source: 'Creditsafe' },
          { name: '01/04/2019', value: 'COMPANY HISTORY - New Board Member Mr R.G. Urquhart appointed', source: 'Creditsafe' },
          { name: '16/01/2019', value: 'COMPANY HISTORY - Mrs S.A. Bearne has left the board', source: 'Creditsafe' },
          { name: '10/12/2018', value: 'COMPANY HISTORY - New Board Member Mr S.D. Urquhart appointed', source: 'Creditsafe' },
          { name: '08/10/2018', value: 'COMPANY HISTORY - Confirmation Statement', source: 'Creditsafe' },
          { name: '08/10/2018', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '22/05/2018', value: 'COMPANY HISTORY - Payment Data Update Received', source: 'Creditsafe' },
          { name: '29/12/2017', value: 'COMPANY HISTORY - Payment Data Update Received', source: 'Creditsafe' },
          { name: '09/12/2017', value: 'COMPANY HISTORY - Confirmation Statement', source: 'Creditsafe' },
          { name: '09/11/2017', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '09/10/2017', value: 'COMPANY HISTORY - Mr M.G. Urquhart has left the board', source: 'Creditsafe' },
          { name: '31/08/2017', value: 'COMPANY HISTORY - Payment Data Update Received', source: 'Creditsafe' },
          { name: '02/06/2017', value: 'COMPANY HISTORY - New Board Member Mr J.A. Bishop appointed', source: 'Creditsafe' },
          { name: '06/04/2017', value: 'COMPANY HISTORY - Mr J.P. Curran has left the board', source: 'Creditsafe' },
          { name: '27/01/2017', value: 'COMPANY HISTORY - New Board Member Ms G.A. Watson appointed', source: 'Creditsafe' },
          { name: '20/01/2017', value: 'COMPANY HISTORY - New Board Member Ms G.A. Watson appointed', source: 'Creditsafe' },
          { name: '16/12/2016', value: 'COMPANY HISTORY - Annual Returns', source: 'Creditsafe' },
          { name: '29/11/2016', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '04/07/2016', value: 'COMPANY HISTORY - New Board Member Mr D.T. King appointed', source: 'Creditsafe' },
          { name: '27/06/2016', value: 'COMPANY HISTORY - New Board Member Mr D.T. King appointed', source: 'Creditsafe' },
          { name: '05/01/2016', value: 'COMPANY HISTORY - Annual Returns', source: 'Creditsafe' },
          { name: '22/12/2015', value: 'COMPANY HISTORY - Mr D.A. Urquhart has left the board', source: 'Creditsafe' },
          { name: '08/10/2015', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '24/12/2014', value: 'COMPANY HISTORY - Annual Returns', source: 'Creditsafe' },
          { name: '30/10/2014', value: 'COMPANY HISTORY - New Board Member Mrs S.A. Bearne appointed', source: 'Creditsafe' },
          { name: '14/10/2014', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '06/10/2014', value: 'COMPANY HISTORY - Mrs J.M. Houldsworth has left the board', source: 'Creditsafe' },
          { name: '10/09/2014', value: 'COMPANY HISTORY - New Board Member Mr I.M. Chapman appointed', source: 'Creditsafe' },
          { name: '10/09/2014', value: 'COMPANY HISTORY - Mr D.A. McKellar has resigned as company secretary', source: 'Creditsafe' },
          { name: '18/12/2013', value: 'COMPANY HISTORY - New Company Secretary Mr N. Ross appointed', source: 'Creditsafe' },
          { name: '05/12/2013', value: 'COMPANY HISTORY - Annual Returns', source: 'Creditsafe' },
          { name: '05/12/2013', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '19/04/2013', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '19/04/2013', value: 'COMPANY HISTORY - New Board Member Mrs J.M. Houldsworth appointed', source: 'Creditsafe' },
          { name: '19/03/2013', value: 'COMPANY HISTORY - New Board Member Mr N. Ross appointed', source: 'Creditsafe' },
          { name: '19/03/2013', value: 'COMPANY HISTORY - Ms R.M. Rankin has left the board', source: 'Creditsafe' },
          { name: '27/12/2012', value: 'COMPANY HISTORY - Annual Returns', source: 'Creditsafe' },
          { name: '03/12/2012', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '19/04/2012', value: 'COMPANY HISTORY - Change of Company Postcode', source: 'Creditsafe' },
          { name: '07/01/2012', value: 'COMPANY HISTORY - Annual Returns', source: 'Creditsafe' },
          { name: '22/10/2011', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '20/10/2011', value: 'COMPANY HISTORY - Change of Company Postcode', source: 'Creditsafe' },
          { name: '04/01/2011', value: 'COMPANY HISTORY - Annual Returns', source: 'Creditsafe' },
          { name: '27/09/2010', value: 'COMPANY HISTORY - Mr M.G. Urquhart has resigned as company secretary', source: 'Creditsafe' },
          { name: '27/09/2010', value: 'COMPANY HISTORY - New Board Member Mr N.E. Urquhart appointed', source: 'Creditsafe' },
          { name: '27/09/2010', value: 'COMPANY HISTORY - New Board Member Mr S.A. Rankin appointed', source: 'Creditsafe' },
          { name: '27/09/2010', value: 'COMPANY HISTORY - New Company Secretary Mr D.A. McKellar appointed', source: 'Creditsafe' },
          { name: '02/09/2010', value: 'COMPANY HISTORY - New Board Member Mr E.C. MacKintosh appointed', source: 'Creditsafe' },
          { name: '28/01/2010', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '06/01/2010', value: 'COMPANY HISTORY - Annual Returns', source: 'Creditsafe' },
          { name: '07/12/2009', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '31/12/2008', value: 'COMPANY HISTORY - Annual Returns', source: 'Creditsafe' },
          { name: '30/12/2008', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '31/01/2008', value: 'COMPANY HISTORY - Ian Urquhart Details have changed', source: 'Creditsafe' },
          { name: '11/01/2008', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '02/01/2008', value: 'COMPANY HISTORY - Annual Returns', source: 'Creditsafe' },
          { name: '28/12/2006', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '30/12/2005', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '23/12/2005', value: 'COMPANY HISTORY - New Board Member (JOHN PAULCURRAN) appointed', source: 'Creditsafe' },
          { name: '20/12/2005', value: 'COMPANY HISTORY - HENRY STRACHANCATHCART has left the board', source: 'Creditsafe' },
          { name: '06/01/2005', value: 'COMPANY HISTORY - Annual Returns', source: 'Creditsafe' },
          { name: '29/12/2004', value: 'COMPANY HISTORY - New Accounts Filed', source: 'Creditsafe' },
          { name: '27/08/2004', value: 'COMPANY HISTORY - Annual Returns', source: 'Creditsafe' },
        ]
      }
    ];
    
    const companyOfficialRegisterSummary = [
      'Insight : SPEYMALT presents contradictory signals with filing non-compliance (red flag for governance issues) but exceptionally low statistical failure probability of 0.025% (3980:1 odds), suggesting while the company may have administrative challenges or deliberate disclosure delays, quantitative risk models indicate very low insolvency risk.'
    ];
    
    // Payment Experience subsections for SPEYMALT WHISKY DISTRIBUTORS LIMITED
    const paymentExperienceSubsections = [
      {
        title: 'Payment Information',
        data: [
          { name: 'paymentInformation', value: 'Stable', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'dbt', value: '20.92', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'industryDbt', value: '7', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
        ]
      },
      {
        title: 'Payment Summary',
        data: [
          { name: 'Payments on File', value: '68', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments on Time', value: '41', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Paid Late', value: '23', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Sent Legal', value: '0', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Still Owing Late', value: '4', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Still Owing', value: '0', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Within Terms', value: '30', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
        ]
      },
      {
        title: 'Late Payments',
        data: [
          { name: 'Payments 0–30 Days Late', value: '1', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments 31–60 Days Late', value: '1', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments 61–90 Days Late', value: '1', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Paid 0–30 Days', value: '11', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Paid 31–60 Days', value: '11', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Paid 61–90 Days', value: '6', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Paid 90+ Days', value: '6', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Payments Paid 90+ Days Late', value: '1', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
        ]
      },
      {
        title: 'Outstanding',
        data: [
          { name: 'Total Balance Still Owing', value: '765.09', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Total Balance Still Owing Late', value: '765.09', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Highest Invoice Value Outstanding', value: '196.06', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
        ]
      },
      {
        title: 'Invoice Metrics',
        data: [
          { name: 'Average Invoice Value', value: '254.88', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Total Invoice Values', value: '17,331.76', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Weighted DBT (Days Beyond Terms)', value: '19', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
        ]
      },
      {
        title: 'Invoice Counts',
        data: [
          { name: 'Paid Within Terms', value: '30', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Paid 1–30 Days Late', value: '11', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Paid 31–60 Days Late', value: '11', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Paid 61–90 Days Late', value: '6', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Paid 91+ Days Late', value: '6', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
        ]
      },
      {
        title: 'Outstanding Invoices',
        data: [
          { name: 'Outstanding Within Terms', value: '0', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Outstanding 1–30 Days', value: '1', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Outstanding 31–60 Days', value: '1', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Outstanding 61��90 Days', value: '1', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
          { name: 'Outstanding 91+ Days', value: '1', source: 'CREDITSAFE - Group', isHighlighted: true, highlightColor: 'green' },
        ]
      }
    ];
    
    const paymentExperienceSummary = [
      'Key Metrics : ⚠️ 60.3% on-time | £765.09 outstanding late | 19-day weighted DBT | £17.3K transaction volume'
    ];
    
    // Facilities data for SPEYMALT
    const facilitiesData = facilitiesDataMap['SPEYMALT WHISKY DISTRIBUTORS LIMITED'] || [];
    
    // Economic Activities subsections for SPEYMALT WHISKY DISTRIBUTORS LIMITED
    const economicActivitiesSubsections = [
      {
        title: 'Economic Activities Table',
        data: [
          { 
            classificationSystem: 'SIC2007',
            code: '11010',
            type: 'PRMY',
            description: 'Distilling, rectifying and blending of spirits',
            isHighlighted: true,
            highlightColor: 'green'
          },
          { 
            classificationSystem: 'NACE2',
            code: '1101',
            type: 'PRMY',
            description: 'Distilling, rectifying and blending of spirits',
            isHighlighted: true,
            highlightColor: 'green'
          },
          { 
            classificationSystem: 'SIC2007',
            code: '46342',
            type: 'SECD',
            description: 'Wholesale of wine, beer, spirits and other alcoholic beverages',
            isHighlighted: true,
            highlightColor: 'green'
          },
          { 
            classificationSystem: 'NACE2',
            code: '4634',
            type: 'SECD',
            description: 'Wholesale of wine, beer, spirits and other alcoholic beverages',
            isHighlighted: true,
            highlightColor: 'green'
          },
          { 
            classificationSystem: 'SIC2007',
            code: '47250',
            type: 'SECD',
            description: 'Retail sale of beverages in specialised stores',
            isHighlighted: true,
            highlightColor: 'green'
          },
          { 
            classificationSystem: 'NACE2',
            code: '4725',
            type: 'SECD',
            description: 'Retail sale of beverages in specialised stores',
            isHighlighted: true,
            highlightColor: 'green'
          }
        ]
      },
      {
        title: 'Activity Description',
        data: [
          {
            name: 'Activity description',
            value: 'Whisky distillation and distribution',
            source: 'Creditsafe'
          }
        ]
      },
      {
        title: 'Insight',
        data: [
          {
            name: 'Industry Classification',
            value: 'The company operates in the spirits distilling sector (SIC2007: 11010, NACE2: 1101), specializing in Scotch whisky production. The comprehensive historical classification codes demonstrate the company\'s long-standing presence in this sector, tracking regulatory and statistical framework changes from 1968 to present. This enables precise industry benchmarking, risk assessment for commodity price volatility, regulatory compliance monitoring, and application of sector-specific credit policies for the alcoholic beverages manufacturing industry.'
          }
        ]
      }
    ];
    
    const economicActivitiesSummary = [
      'The company operates in the spirits distilling and blending sector, classified under SIC2007 (11010) and NACE2 (1101), specializing in Scotch whisky production with historical classification codes demonstrating over 50 years of industry presence.'
    ];
    
    allSections = [
      { title: 'Company Identification', data: [], subsections: companyIdSubsections, summary: companySummary },
      { title: 'CompanyOfficialRegisterData', data: [], subsections: companyOfficialRegisterDataSubsections, summary: companyOfficialRegisterSummary },
      { title: 'ScoreRatingsPaymentsOpinions', data: [], subsections: scoreRatingsSubsections },
      { title: 'PaymentExperience', data: [], subsections: paymentExperienceSubsections, summary: paymentExperienceSummary },
      { title: 'Economic Activities', data: [], subsections: economicActivitiesSubsections, summary: economicActivitiesSummary },
      { title: 'Facilities', data: facilitiesData, subsections: [
        {
          title: 'Facilities Table',
          data: []
        }
      ] },
      { 
        title: 'Other Relevant Assets', 
        data: [
          { name: 'COUNT OF PROPERTIES', value: '0', source: 'Creditsafe' }
        ]
      },
      { 
        title: 'Share Capital', 
        data: [],
        subsections: [
          {
            title: 'Shares Issued',
            data: [
              { name: 'Number of Shares', value: '190,000', source: 'Creditsafe' }
            ]
          },
          {
            title: 'Paid Up Capital',
            data: [
              { name: 'Currency', value: 'GBP', source: 'Creditsafe' },
              { name: 'Amount', value: '190,000', source: 'Creditsafe' }
            ]
          }
        ]
      },
      { 
        title: 'Banks', 
        data: [
          { name: 'name', value: 'BARCLAYS BANK PLC', source: 'Creditsafe' }
        ]
      },
      { 
        title: 'BoardComposition',
        data: [],
        subsections: [
          {
            title: 'Board Directors',
            data: []
          }
        ],
        boardDirectors: [
          { name: 'Mr Phillip Francis White', startDate: '15/04/2024', endDate: '—', position: 'CHIEF EXECUTIVE', gender: 'Male', dob: '01/05/1969', nationality: 'British', occupation: 'CHIEF EXECUTIVE', presentAppts: '12', previousAppts: '—', dissolvedAppts: '—', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1JY' },
          { name: 'Mr Alexander Philip Manson', startDate: '01/06/2022', endDate: '—', position: 'NON EXECUTIVE DIRECTOR', gender: 'Male', dob: '01/12/1961', nationality: 'British', occupation: 'NON EXECUTIVE DIRECTOR', presentAppts: '4', previousAppts: '—', dissolvedAppts: '—', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1JY' },
          { name: 'Mr Benjamin Adam Cookman', startDate: '18/08/2021', endDate: '—', position: 'CHARTERED ACCOUNTANT', gender: 'Male', dob: '01/06/1981', nationality: 'British', occupation: 'CHARTERED ACCOUNTANT', presentAppts: '1', previousAppts: '—', dissolvedAppts: '—', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1JY' },
          { name: 'Mr Benjamin Adam Cookman', startDate: '18/08/2021', endDate: '—', position: 'COMPANY SECRETARY', gender: 'Male', dob: '—', nationality: 'British', occupation: '—', presentAppts: '1', previousAppts: '—', dissolvedAppts: '—', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1JY' },
          { name: 'Mr Richard George Urquhart', startDate: '20/03/2019', endDate: '—', position: 'COMPANY DIRECTOR', gender: 'Male', dob: '01/01/1981', nationality: 'British', occupation: 'COMPANY DIRECTOR', presentAppts: '3', previousAppts: '—', dissolvedAppts: '—', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1JY' },
          { name: 'Mr Stuart David Urquhart', startDate: '11/01/2019', endDate: '—', position: 'OPERATIONS DIRECTOR', gender: 'Male', dob: '01/01/1981', nationality: 'British', occupation: 'OPERATIONS DIRECTOR', presentAppts: '5', previousAppts: '—', dissolvedAppts: '—', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1JY' },
          { name: 'Mr Ian Michael Chapman', startDate: '01/10/2014', endDate: '—', position: 'MARKETING DIRECTOR', gender: 'Male', dob: '01/09/1974', nationality: 'British', occupation: 'MARKETING DIRECTOR', presentAppts: '2', previousAppts: '—', dissolvedAppts: '—', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1AP' },
          { name: 'Mr Stephen Alexander Masson Rankin', startDate: '17/09/2010', endDate: '—', position: 'COMPANY DIRECTOR', gender: 'Male', dob: '01/06/1971', nationality: 'British', occupation: 'COMPANY DIRECTOR', presentAppts: '9', previousAppts: '—', dissolvedAppts: '—', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1JY' },
          { name: 'Mr Neil Edward Urquhart', startDate: '17/09/2010', endDate: '—', position: 'COMPANY DIRECTOR', gender: 'Male', dob: '01/06/1975', nationality: 'British', occupation: 'COMPANY DIRECTOR', presentAppts: '8', previousAppts: '—', dissolvedAppts: '—', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1JY' },
          { name: 'GRANT THORNTON UK LLP', startDate: '23/05/2017', endDate: '30/09/2022', position: 'AUDITOR', gender: '—', dob: '—', nationality: '—', occupation: 'AUDITOR', presentAppts: 'FALSE', previousAppts: '1', dissolvedAppts: 'FALSE', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1JY' },
          { name: 'James Andrew Bishop', startDate: '—', endDate: '—', position: 'COMPANY DIRECTOR', gender: 'Male', dob: '01/10/1959', nationality: '—', occupation: 'COMPANY DIRECTOR', presentAppts: 'FALSE', previousAppts: '1', dissolvedAppts: 'FALSE', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1JY' },
          { name: 'Gillian Anne McGregor Watson', startDate: '17/01/2017', endDate: '19/08/2019', position: 'COMPANY DIRECTOR', gender: 'Female', dob: '01/11/1964', nationality: '—', occupation: 'COMPANY DIRECTOR', presentAppts: 'FALSE', previousAppts: '6', dissolvedAppts: '3', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1JY' },
          { name: 'David Thomas King', startDate: '21/06/2016', endDate: '30/09/2024', position: 'SALES DIRECTOR', gender: 'Male', dob: '01/07/1964', nationality: '—', occupation: 'SALES DIRECTOR', presentAppts: 'FALSE', previousAppts: '1', dissolvedAppts: '1', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1JY' },
          { name: 'Suzy Andrea Bearne', startDate: '23/10/2014', endDate: '01/01/2019', position: 'NON EXECUTIVE DIRECTOR', gender: 'Female', dob: '01/08/1973', nationality: '—', occupation: 'NON EXECUTIVE DIRECTOR', presentAppts: 'FALSE', previousAppts: '1', dissolvedAppts: 'FALSE', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1JY' },
          { name: 'Norman Ross', startDate: '08/09/2014', endDate: '23/05/2021', position: 'COMPANY SECRETARY', gender: 'Male', dob: '—', nationality: '—', occupation: '—', presentAppts: 'FALSE', previousAppts: '1', dissolvedAppts: 'FALSE', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1JY' },
          { name: 'Norman Ross', startDate: '19/03/2013', endDate: '23/05/2021', position: 'CHARTERED ACCOUNTANT', gender: 'Male', dob: '01/08/1974', nationality: '—', occupation: 'CHARTERED ACCOUNTANT', presentAppts: 'FALSE', previousAppts: '2', dissolvedAppts: 'FALSE', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1JY' },
          { name: 'Jennifer Mollie Houldsworth', startDate: '19/03/2013', endDate: '01/10/2014', position: 'NON EXECUTIVE DIRECTOR', gender: 'Female', dob: '01/04/1978', nationality: '—', occupation: 'NON EXECUTIVE DIRECTOR', presentAppts: 'FALSE', previousAppts: '1', dissolvedAppts: 'FALSE', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1AP' },
          { name: 'Ewen Cameron MacKintosh', startDate: '17/09/2010', endDate: '29/03/2024', position: 'COMPANY DIRECTOR', gender: 'Male', dob: '01/04/1968', nationality: '—', occupation: 'COMPANY DIRECTOR', presentAppts: 'FALSE', previousAppts: '10', dissolvedAppts: 'FALSE', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1JY' },
          { name: 'Duncan Alexander McKellar', startDate: '17/09/2010', endDate: '08/09/2014', position: 'COMPANY SECRETARY', gender: 'Male', dob: '—', nationality: '—', occupation: '—', presentAppts: 'FALSE', previousAppts: '1', dissolvedAppts: 'FALSE', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1AP' },
          { name: 'John Paul Curran', startDate: '09/12/2005', endDate: '31/03/2017', position: 'COMPANY DIRECTOR', gender: 'Male', dob: '01/11/1949', nationality: '—', occupation: 'COMPANY DIRECTOR', presentAppts: 'FALSE', previousAppts: '6', dissolvedAppts: '38', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1AP' },
          { name: 'Michael Gordon Clark Urquhart', startDate: '07/09/1994', endDate: '17/09/2010', position: 'COMPANY SECRETARY', gender: 'Male', dob: '01/09/1954', nationality: '—', occupation: '—', presentAppts: 'FALSE', previousAppts: '17', dissolvedAppts: '1', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1JY' },
          { name: 'Henry Strachan Cathcart', startDate: '05/05/1994', endDate: '09/12/2005', position: 'COMPANY DIRECTOR', gender: 'Male', dob: '01/10/1940', nationality: 'United Kingdom', occupation: 'BANKER', presentAppts: 'FALSE', previousAppts: '9', dissolvedAppts: '3', disqualified: 'FALSE', disqualException: 'FALSE', address: '10 Canniesburn Drive, Glasgow, G61 1BF' },
          { name: 'Rosemary Margaret Rankin', startDate: '10/10/1990', endDate: '19/02/2013', position: 'COMPANY SECRETARY', gender: 'Female', dob: '01/01/1946', nationality: '—', occupation: 'COMPANY DIRECTOR', presentAppts: 'FALSE', previousAppts: '2', dissolvedAppts: 'FALSE', disqualified: 'FALSE', disqualException: 'FALSE', address: '4 Kennedy Drive, Scorguie, Inverness, Inverness Shire, IV3 6QR' },
          { name: 'COCKBURNS', startDate: '30/11/1989', endDate: '17/09/1994', position: 'MERCHANT', gender: 'Unknown', dob: '—', nationality: '—', occupation: '—', presentAppts: 'FALSE', previousAppts: '8', dissolvedAppts: '10', disqualified: 'FALSE', disqualException: 'FALSE', address: '82 High Street, Elgin, Morayshire, IV30 1BL' },
          { name: 'George Masson Urquhart', startDate: '30/11/1989', endDate: '12/12/2000', position: 'COMPANY DIRECTOR', gender: 'Male', dob: '01/10/1919', nationality: '—', occupation: 'MERCHANT', presentAppts: 'FALSE', previousAppts: '8', dissolvedAppts: '10', disqualified: 'FALSE', disqualException: 'FALSE', address: 'Torvean, Forteath Avenue, Elgin, Moray, IV30 1TQ' },
          { name: 'Ian George Masson Urquhart', startDate: '30/11/1989', endDate: '19/02/2013', position: 'MERCHANT', gender: 'Male', dob: '01/08/1947', nationality: '—', occupation: 'COMPANY DIRECTOR', presentAppts: 'FALSE', previousAppts: '7', dissolvedAppts: 'FALSE', disqualified: 'FALSE', disqualException: 'FALSE', address: 'Scroggiemill, Elgin, Moray, IV30 8UN' },
          { name: 'David Alistair Urquhart', startDate: '30/11/1989', endDate: '30/11/2015', position: 'CHARTERED ACCOUNTANT', gender: 'Male', dob: '01/10/1952', nationality: '—', occupation: 'MERCHANT', presentAppts: 'FALSE', previousAppts: '14', dissolvedAppts: '5', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1AP' },
          { name: 'Michael Gordon Clark Urquhart', startDate: '30/11/1989', endDate: '30/09/2017', position: '_', gender: 'Male', dob: '01/09/1954', nationality: '—', occupation: '-', presentAppts: '0', previousAppts: '10', dissolvedAppts: '0', disqualified: 'FALSE', disqualException: 'FALSE', address: 'George House, Boroughbriggs Road, Elgin, IV30 1JY' },
          { name: 'GRANT THORNTON UK LLP', startDate: '—', endDate: '—', position: 'AUDITOR', gender: '—', dob: '—', nationality: '—', occupation: '-', presentAppts: '—', previousAppts: '—', dissolvedAppts: '—', disqualified: 'FALSE', disqualException: 'FALSE', address: '—' },
        ],
        boardInsight: 'These fields provide insight into a director\'s professional background and reliability. They help assess the individual\'s management experience, track record with past companies, and any history of disqualification.'
      },
      { 
        title: 'BankrupciesAsCreditor',
        data: [],
        subsections: [
          {
            title: 'Bankruptcies as Creditor',
            data: []
          }
        ],
        bankruptciesAsCreditorData: [
          { date: '08/03/2016', defendant: 'Gifts 2 Drink Limited', regNo: '6951324', currency: 'GBP', amount: '24,283' }
        ],
        insight: 'Helps to Look up details in UK Companies House. Without reg number, there can be potential duplicates'
      },
      {
        title: 'Group',
        data: [],
        subsections: [
          {
            title: 'Ultimate Parent',
            data: []
          },
          {
            title: 'Group Companies',
            data: []
          }
        ],
        ultimateParentData: [
          { ultimateParent: '-', fullAddress: '-', postcode: '-' }
        ],
        groupCompaniesData: [
          { 
            groupCompanyType: 'Subsidiary', 
            name: 'STRATHNAIRN WHISKY LIMITED', 
            level: '1', 
            status: 'Active', 
            identificationNumber: 'SC039972', 
            identifierType1: 'REG', 
            identifier1: 'GB-0-SC039972', 
            identifierType2: 'OTHE', 
            identifier2: 'UK07147829', 
            identifierType3: 'OTHE', 
            fullAddress: 'WJM LLP, THE GREEN HOUSE, BEECHWOOD PARK NORTH, INVERNESS, IV2 3BL', 
            postcode: 'IV2 3BL', 
            country: 'GBR', 
            countryName: 'United Kingdom of Great Britain and Northern Ireland' 
          },
          { 
            groupCompanyType: 'Subsidiary', 
            name: 'AVONSIDE WHISKY LIMITED', 
            level: '1', 
            status: 'Active', 
            identificationNumber: 'SC040359', 
            identifierType1: 'REG', 
            identifier1: 'GB-0-SC040359', 
            identifierType2: 'OTHE', 
            identifier2: 'UK07148208', 
            identifierType3: 'OTHE', 
            fullAddress: 'GEORGE HOUSE, BOROUGHBRIGGS ROAD, ELGIN, IV30 1JY', 
            postcode: 'IV30 1JY', 
            country: 'GBR', 
            countryName: 'United Kingdom of Great Britain and Northern Ireland' 
          },
          { 
            groupCompanyType: 'Subsidiary', 
            name: 'ELGIN BONDING COMPANY LIMITED', 
            level: '1', 
            status: 'Active', 
            identificationNumber: 'SC042827', 
            identifierType1: 'REG', 
            identifier1: 'GB-0-SC042827', 
            identifierType2: 'OTHE', 
            identifier2: 'UK07150614', 
            identifierType3: 'OTHE', 
            fullAddress: 'GEORGE HOUSE, BOROUGHBRIGGS ROAD, ELGIN, IV30 1JY', 
            postcode: 'IV30 1JY', 
            country: 'GBR', 
            countryName: 'United Kingdom of Great Britain and Northern Ireland' 
          },
          { 
            groupCompanyType: 'Subsidiary', 
            name: 'GORDON BONDING COMPANY LIMITED', 
            level: '1', 
            status: 'Active', 
            identificationNumber: 'SC100332', 
            identifierType1: 'REG', 
            identifier1: 'GB-0-SC100332', 
            identifierType2: 'OTHE', 
            identifier2: 'UK07207263', 
            identifierType3: 'OTHE', 
            fullAddress: 'GEORGE HOUSE, BOROUGHBRIGGS ROAD, ELGIN, IV30 1JY', 
            postcode: 'IV30 1JY', 
            country: 'GBR', 
            countryName: 'United Kingdom of Great Britain and Northern Ireland' 
          },
          { 
            groupCompanyType: 'Subsidiary', 
            name: 'JAMES GORDON WHISKY COMPANY LIMITED', 
            level: '1', 
            status: 'Active', 
            identificationNumber: 'SC100338', 
            identifierType1: 'REG', 
            identifier1: 'GB-0-SC100338', 
            identifierType2: 'OTHE', 
            identifier2: 'UK07207269', 
            identifierType3: 'OTHE', 
            fullAddress: 'GEORGE HOUSE, BOROUGHBRIGGS ROAD, ELGIN, IV30 1JY', 
            postcode: 'IV30 1JY', 
            country: 'GBR', 
            countryName: 'United Kingdom of Great Britain and Northern Ireland' 
          },
          { 
            groupCompanyType: 'Subsidiary', 
            name: 'GLEN GORDON WHISKY COMPANY LIMITED', 
            level: '1', 
            status: 'Active', 
            identificationNumber: 'SC100367', 
            identifierType1: 'REG', 
            identifier1: 'GB-0-SC100367', 
            identifierType2: 'OTHE', 
            identifier2: 'UK07207298', 
            identifierType3: 'OTHE', 
            fullAddress: 'GEORGE HOUSE, BOROUGHBRIGGS ROAD, ELGIN, IV30 1JY', 
            postcode: 'IV30 1JY', 
            country: 'GBR', 
            countryName: 'United Kingdom of Great Britain and Northern Ireland' 
          },
          { 
            groupCompanyType: 'Subsidiary', 
            name: 'THE BENROMACH DISTILLERY CO LTD', 
            level: '1', 
            status: 'Active', 
            identificationNumber: 'SC437374', 
            identifierType1: 'REG', 
            identifier1: 'GB-0-SC437374', 
            identifierType2: 'OTHE', 
            identifier2: 'UK08587530', 
            identifierType3: 'OTHE', 
            fullAddress: 'BENROMACH DISTILLERY, INVERERNE ROAD, FORRES, MORAYSHIRE, IV36 3EB', 
            postcode: 'IV36 3EB', 
            country: 'GBR', 
            countryName: 'United Kingdom of Great Britain and Northern Ireland' 
          },
          { 
            groupCompanyType: 'Subsidiary', 
            name: 'GORDON & MACPHAIL LIMITED', 
            level: '1', 
            status: 'Active', 
            identificationNumber: 'SC557862', 
            identifierType1: 'REG', 
            identifier1: 'GB-0-SC557862', 
            identifierType2: 'OTHE', 
            identifier2: 'UK15709383', 
            identifierType3: 'OTHE', 
            fullAddress: 'GEORGE HOUSE BOROUGHBRIGGS ROAD, ELGIN, IV30 1JY', 
            postcode: 'IV30 1JY', 
            country: 'GBR', 
            countryName: 'United Kingdom of Great Britain and Northern Ireland' 
          },
          { 
            groupCompanyType: 'Subsidiary', 
            name: 'RED DOOR GIN COMPANY LTD', 
            level: '1', 
            status: 'Active', 
            identificationNumber: 'SC593710', 
            identifierType1: 'REG', 
            identifier1: 'GB-0-SC593710', 
            identifierType2: 'OTHE', 
            identifier2: 'UK16593595', 
            identifierType3: 'OTHE', 
            fullAddress: 'GEORGE HOUSE BOROUGHBRIGGS ROAD, ELGIN, IV30 1JY', 
            postcode: 'IV30 1JY', 
            country: 'GBR', 
            countryName: 'United Kingdom of Great Britain and Northern Ireland' 
          },
          { 
            groupCompanyType: 'Subsidiary', 
            name: 'THE CAIRN DISTILLERY CO LTD', 
            level: '1', 
            status: 'Active', 
            identificationNumber: 'SC690435', 
            identifierType1: 'REG', 
            identifier1: 'GB-0-SC690435', 
            identifierType2: 'OTHE', 
            identifier2: 'UK18977908', 
            identifierType3: 'OTHE', 
            fullAddress: 'GEORGE HOUSE BOROUGHBRIGGS ROAD, ELGIN, IV30 1JY', 
            postcode: 'IV30 1JY', 
            country: 'GBR', 
            countryName: 'United Kingdom of Great Britain and Northern Ireland' 
          }
        ],
        insight: 'These group companies represent SPEYMALT WHISKY DISTRIBUTORS LIMITED\'s subsidiary structure. All ten companies are Level 1 subsidiaries and are Active, indicating a healthy operational structure across the whisky distribution and distillation business with companies located primarily in the Elgin, Morayshire region.'
      },
      {
        title: 'Employees',
        data: [],
        employeesData: [
          { year: '2023', totalEmployees: '148', type: 'Current' },
          { year: '2022', totalEmployees: '131', type: 'Historic' },
          { year: '2021', totalEmployees: '144', type: 'Historic' },
          { year: '2020', totalEmployees: '165', type: 'Historic' },
          { year: '2019', totalEmployees: '162', type: 'Historic' }
        ],
        insight: 'SPEYMALT maintains a stable workforce of around 148 employees (2023), representing an approximate 10% reduction from the 165 employees in 2020. This modest workforce optimization suggests controlled operational efficiency improvements while maintaining core capabilities in whisky distillation and distribution.'
      },
      {
        title: 'Shareholders',
        data: [],
        shareholdersData: [
          {
            basicInfo: [
              { name: 'name', value: 'MICHAEL G.C URQUHART', source: 'Creditsafe' },
              { name: 'identificationNumber', value: '-', source: 'Creditsafe' },
              { name: 'percentage', value: '25', source: 'Creditsafe' },
              { name: 'currency', value: 'GBP', source: 'Creditsafe' },
              { name: 'amount', value: '47500', source: 'Creditsafe' }
            ],
            shareInfo: {
              sectionName: 'Preference Shares',
              fields: [
                { name: 'Share Type', value: 'ORDINARY', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Currency', value: 'GBP', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Value per Share', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'No. of Shares', value: '47,500', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Value of Shares', value: '47,500', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' }
              ]
            }
          },
          {
            basicInfo: [
              { name: 'name', value: 'RICHARD G. URQUHART', source: 'Creditsafe' },
              { name: 'identificationNumber', value: '-', source: 'Creditsafe' },
              { name: 'percentage', value: '12.5', source: 'Creditsafe' },
              { name: 'currency', value: 'GBP', source: 'Creditsafe' },
              { name: 'amount', value: '23750', source: 'Creditsafe' }
            ],
            shareInfo: {
              sectionName: 'Preference Shares',
              fields: [
                { name: 'Share Type', value: 'ORDINARY', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Currency', value: 'GBP', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Value per Share', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'No. of Shares', value: '23,750', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Value of Shares', value: '23,750', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' }
              ]
            }
          },
          {
            basicInfo: [
              { name: 'name', value: 'STUART D. URQUHART', source: 'Creditsafe' },
              { name: 'identificationNumber', value: '-', source: 'Creditsafe' },
              { name: 'percentage', value: '12.5', source: 'Creditsafe' },
              { name: 'currency', value: 'GBP', source: 'Creditsafe' },
              { name: 'amount', value: '23750', source: 'Creditsafe' }
            ],
            shareInfo: {
              sectionName: 'Preference Shares',
              fields: [
                { name: 'Share Type', value: 'ORDINARY', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Currency', value: 'GBP', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Value per Share', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'No. of Shares', value: '23,750', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Value of Shares', value: '23,750', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' }
              ]
            }
          },
          {
            basicInfo: [
              { name: 'name', value: 'SUZY A. BEARNE', source: 'Creditsafe' },
              { name: 'identificationNumber', value: '-', source: 'Creditsafe' },
              { name: 'percentage', value: '10.53', source: 'Creditsafe' },
              { name: 'currency', value: 'GBP', source: 'Creditsafe' },
              { name: 'amount', value: '20000', source: 'Creditsafe' }
            ],
            shareInfo: {
              sectionName: 'Preference Shares',
              fields: [
                { name: 'Share Type', value: 'ORDINARY', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Currency', value: 'GBP', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Value per Share', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'No. of Shares', value: '20,000', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Value of Shares', value: '20,000', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' }
              ]
            }
          },
          {
            basicInfo: [
              { name: 'name', value: 'STEPHEN A.M RANKIN', source: 'Creditsafe' },
              { name: 'identificationNumber', value: '-', source: 'Creditsafe' },
              { name: 'percentage', value: '10.53', source: 'Creditsafe' },
              { name: 'currency', value: 'GBP', source: 'Creditsafe' },
              { name: 'amount', value: '20000', source: 'Creditsafe' }
            ],
            shareInfo: {
              sectionName: 'Preference Shares',
              fields: [
                { name: 'Share Type', value: 'ORDINARY', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Currency', value: 'GBP', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Value per Share', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'No. of Shares', value: '20,000', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Value of Shares', value: '20,000', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' }
              ]
            }
          },
          {
            basicInfo: [
              { name: 'name', value: 'NEIL E. URQUHART', source: 'Creditsafe' },
              { name: 'identifier', value: 'GB-915434010', source: 'Creditsafe' },
              { name: 'identifierType', value: 'OTHE', source: 'Creditsafe' },
              { name: 'percentage', value: '10.53', source: 'Creditsafe' },
              { name: 'currency', value: 'GBP', source: 'Creditsafe' },
              { name: 'amount', value: '20000', source: 'Creditsafe' }
            ],
            shareInfo: {
              sectionName: 'Preference Shares',
              fields: [
                { name: 'Share Type', value: 'ORDINARY', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Currency', value: 'GBP', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Value per Share', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'No. of Shares', value: '20,000', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Value of Shares', value: '20,000', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' }
              ]
            }
          },
          {
            basicInfo: [
              { name: 'name', value: 'JENNIFER M. HOULDSWORTH', source: 'Creditsafe' },
              { name: 'identificationNumber', value: '-', source: 'Creditsafe' },
              { name: 'percentage', value: '10.53', source: 'Creditsafe' },
              { name: 'currency', value: 'GBP', source: 'Creditsafe' },
              { name: 'amount', value: '20000', source: 'Creditsafe' }
            ],
            shareInfo: {
              sectionName: 'Preference Shares',
              fields: [
                { name: 'Share Type', value: 'ORDINARY', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Currency', value: 'GBP', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Value per Share', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'No. of Shares', value: '20,000', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Value of Shares', value: '20,000', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' }
              ]
            }
          },
          {
            basicInfo: [
              { name: 'name', value: 'IAN G.M URQUHART', source: 'Creditsafe' },
              { name: 'identificationNumber', value: '-', source: 'Creditsafe' },
              { name: 'percentage', value: '3.95', source: 'Creditsafe' },
              { name: 'currency', value: 'GBP', source: 'Creditsafe' },
              { name: 'amount', value: '7500', source: 'Creditsafe' }
            ],
            shareInfo: {
              sectionName: 'Preference Shares',
              fields: [
                { name: 'Share Type', value: 'ORDINARY', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Currency', value: 'GBP', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Value per Share', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'No. of Shares', value: '7,500', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Value of Shares', value: '7,500', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' }
              ]
            }
          },
          {
            basicInfo: [
              { name: 'name', value: 'ROSEMARY M. RANKIN', source: 'Creditsafe' },
              { name: 'identificationNumber', value: '-', source: 'Creditsafe' },
              { name: 'percentage', value: '3.95', source: 'Creditsafe' },
              { name: 'currency', value: 'GBP', source: 'Creditsafe' },
              { name: 'amount', value: '7500', source: 'Creditsafe' }
            ],
            shareInfo: {
              sectionName: 'Preference Shares',
              fields: [
                { name: 'Share Type', value: 'ORDINARY', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Currency', value: 'GBP', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Value per Share', value: '1', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'No. of Shares', value: '7,500', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' },
                { name: 'Value of Shares', value: '7,500', source: 'Creditsafe', isHighlighted: true, highlightColor: 'green' }
              ]
            }
          }
        ],
        insight: 'These fields describe the shareholder\'s ownership structure and financial stake in the company. They reveal the type and value of shares held, the proportion of ownership, and the currency denomination.'
      },
      {
        title: 'Shareholding',
        data: [],
        shareholdingCompanies: [
          { name: 'STRATHNAIRN WHISKY LIMITED', registrationNumber: 'SC039972', identifier1: 'GB-0-SC039972', identifier2: 'UK07147829', fullAddress: 'WJM LLP, THE GREEN HOUSE, BEECHWOOD PARK NORTH, INVERNESS, IV2 3BL', postcode: 'IV2 3BL', countryCode: 'GBR', countryName: 'UNITED KINGDOM OF GREAT BRITAIN AND NORTHERN IRELAND' },
          { name: 'AVONSIDE WHISKY LIMITED', registrationNumber: 'SC040359', identifier1: 'GB-0-SC040359', identifier2: 'UK07148208', fullAddress: 'GEORGE HOUSE, BOROUGHBRIGGS ROAD, ELGIN, IV30 1JY', postcode: 'IV30 1JY', countryCode: 'GBR', countryName: 'UNITED KINGDOM OF GREAT BRITAIN AND NORTHERN IRELAND' },
          { name: 'ELGIN BONDING COMPANY LIMITED', registrationNumber: 'SC042827', identifier1: 'GB-0-SC042827', identifier2: 'UK07150614', fullAddress: 'GEORGE HOUSE, BOROUGHBRIGGS ROAD, ELGIN, IV30 1JY', postcode: 'IV30 1JY', countryCode: 'GBR', countryName: 'UNITED KINGDOM OF GREAT BRITAIN AND NORTHERN IRELAND' },
          { name: 'GORDON BONDING COMPANY LIMITED', registrationNumber: 'SC100332', identifier1: 'GB-0-SC100332', identifier2: 'UK07207263', fullAddress: 'GEORGE HOUSE, BOROUGHBRIGGS ROAD, ELGIN, IV30 1JY', postcode: 'IV30 1JY', countryCode: 'GBR', countryName: 'UNITED KINGDOM OF GREAT BRITAIN AND NORTHERN IRELAND' },
          { name: 'JAMES GORDON WHISKY COMPANY LIMITED', registrationNumber: 'SC100338', identifier1: 'GB-0-SC100338', identifier2: 'UK07207269', fullAddress: 'GEORGE HOUSE, BOROUGHBRIGGS ROAD, ELGIN, IV30 1JY', postcode: 'IV30 1JY', countryCode: 'GBR', countryName: 'UNITED KINGDOM OF GREAT BRITAIN AND NORTHERN IRELAND' },
          { name: 'GLEN GORDON WHISKY COMPANY LIMITED', registrationNumber: 'SC100367', identifier1: 'GB-0-SC100367', identifier2: 'UK07207298', fullAddress: 'GEORGE HOUSE, BOROUGHBRIGGS ROAD, ELGIN, IV30 1JY', postcode: 'IV30 1JY', countryCode: 'GBR', countryName: 'UNITED KINGDOM OF GREAT BRITAIN AND NORTHERN IRELAND' },
          { name: 'THE BENROMACH DISTILLERY CO LTD', registrationNumber: 'SC437374', identifier1: 'GB-0-SC437374', identifier2: 'UK08587530', fullAddress: 'BENROMACH DISTILLERY, INVERERNE ROAD, FORRES, MORAYSHIRE, IV36 3EB', postcode: 'IV36 3EB', countryCode: 'GBR', countryName: 'UNITED KINGDOM OF GREAT BRITAIN AND NORTHERN IRELAND' },
          { name: 'GORDON & MACPHAIL LIMITED', registrationNumber: 'SC557862', identifier1: 'GB-0-SC557862', identifier2: 'UK15709383', fullAddress: 'GEORGE HOUSE BOROUGHBRIGGS ROAD, ELGIN, IV30 1JY', postcode: 'IV30 1JY', countryCode: 'GBR', countryName: 'UNITED KINGDOM OF GREAT BRITAIN AND NORTHERN IRELAND' },
          { name: 'RED DOOR GIN COMPANY LTD', registrationNumber: 'SC593710', identifier1: 'GB-0-SC593710', identifier2: 'UK16593595', fullAddress: 'GEORGE HOUSE BOROUGHBRIGGS ROAD, ELGIN, IV30 1JY', postcode: 'IV30 1JY', countryCode: 'GBR', countryName: 'UNITED KINGDOM OF GREAT BRITAIN AND NORTHERN IRELAND' },
          { name: 'THE CAIRN DISTILLERY CO LTD', registrationNumber: 'SC690435', identifier1: 'GB-0-SC690435', identifier2: 'UK18977908', fullAddress: 'GEORGE HOUSE BOROUGHBRIGGS ROAD, ELGIN, IV30 1JY', postcode: 'IV30 1JY', countryCode: 'GBR', countryName: 'UNITED KINGDOM OF GREAT BRITAIN AND NORTHERN IRELAND' }
        ],
        insight: 'These shareholding companies represent the ownership structure of the company, providing transparency into the corporate hierarchy and control relationships.'
      },
      {
        title: 'ExternalEvents',
        data: [],
        externalEventsData: [
          { sno: '1', eventType: 'Incorporation', description: 'Company was incorporated on 11th April 1962' },
          { sno: '2', eventType: 'Change of Name', description: 'Company changed its name from GORDON & MACPHAIL (WHISKY) LIMITED to SPEYMALT WHISKY DISTRIBUTORS LIMITED on 15th June 1985' },
          { sno: '3', eventType: 'Appointment of Director', description: 'Mr. Neil Edward Urquhart was appointed as a director on 17th September 2010' },
          { sno: '4', eventType: 'Resignation of Director', description: 'Mr. David Thomas King resigned from the board on 30th September 2024' },
          { sno: '5', eventType: 'Change of Registered Office Address', description: 'The registered office was changed to George House, Boroughbriggs Road, Elgin, Morayshire, IV30 1JY on 20th April 2012' }
        ],
        insight: 'External events provide critical insights into a company\'s corporate history and governance changes over time. These include incorporation dates, name changes, board appointments and resignations, and changes to registered addresses.'
      },
      {
        title: 'Mortgages',
        data: [],
        summary: [
          'Outstanding: 2',
          'Satisfied: 5'
        ],
        mortgageDetailsData: [
          { created: '2020-07-09', registered: '2020-07-22', satisfied: 'nan', status: 'OUTSTANDING', personsEntitled: 'BARCLAYS BANK PLC', details: 'CONTAINS FIXED CHARGE.CONTAINS FLOATINGCHARGE.CONTAINS NEGATIVE PLEDGE.' },
          { created: '2020-07-02', registered: '2020-07-03', satisfied: 'nan', status: 'OUTSTANDING', personsEntitled: 'BARCLAYS BANK PLC', details: 'CONTAINS FLOATING CHARGE.FLOATING CHARGE COVERS ALL THE PROPERTY OR UNDERTAKINGOF THE COMPANY.CONTAINS NEGATIVE PLEDGE.' },
          { created: '2014-08-25', registered: '2014-09-06', satisfied: '2020-06-24', status: 'SATISFIED', personsEntitled: 'CLYDESDALE BANK PLC', details: 'CONTAINS FLOATING CHARGE.FLOATING CHARGE COVERS ALL THE PROPERTY OR UNDERTAKINGOF THE COMPANY.CONTAINS NEGATIVE PLEDGE.' },
          { created: '1978-02-07', registered: '1978-02-16', satisfied: '2004-08-24', status: 'SATISFIED', personsEntitled: 'CLYDESDALE BANK PUBLIC LIMITED COMPANY', details: 'FACTORY SUBJECTS AT BLACKFRIARS ROAD, ELGIN' },
          { created: '1978-01-30', registered: '1978-02-13', satisfied: '2004-08-24', status: 'SATISFIED', personsEntitled: 'CLYDESDALE BANK PUBLIC LIMITED COMPANY', details: 'SUBJECTS IN BLACKFRIARS ROAD AND BOROUGH BRIGGS ROAD, ELGIN' },
          { created: '1978-01-30', registered: '1978-02-13', satisfied: '2004-08-24', status: 'SATISFIED', personsEntitled: 'CLYDESDALE BANK PUBLIC LIMITED COMPANY', details: '58-60 SOUTH STREET ELGIN2 CULBARD STREET, ELGIN' },
          { created: '1977-09-01', registered: '1977-09-12', satisfied: '2020-06-24', status: 'SATISFIED', personsEntitled: 'CLYDESDALE BANK PUBLIC LIMITED COMPANY', details: 'UNDERTAKING AND ALL PROPERTY AND ASSETSPRESENT AND FUTURE OF THE COMPANY INCLUDING UNCALLED CAPITAL' }
        ],
        insight: 'The mortgage/charge data reveals the company\'s secured financing arrangements over time. With 2 outstanding mortgages held by BARCLAYS BANK PLC (both created in 2020) and 5 satisfied mortgages (primarily with CLYDESDALE BANK), the company maintains active secured debt facilities while demonstrating a history of successfully satisfying past obligations. The charges cover various company assets including fixed and floating charges over property and undertakings.'
      },
    ];
  }

  const totalDataBlocks = allSections.length;
  
  // Company-specific statistics
  let totalFields: number;
  let enrichedFields: number;
  let standardFields: number;

  if (companyName === 'BRAEFORGE LIMITED') {
    totalFields = 1613;
    standardFields = 1271;
    enrichedFields = 342;
  } else if (companyName === 'BIM BIRLESIK MAGAZALAR A.S.') {
    totalFields = 49;
    standardFields = 48;
    enrichedFields = 1;
  } else if (companyName === 'BUTALI S.P.A.') {
    totalFields = 218;
    standardFields = 203;
    enrichedFields = 15;
  } else if (companyName === 'SAMSUNG SDS CO., LTD.') {
    totalFields = 119;
    standardFields = 83;
    enrichedFields = 36;
  } else if (companyName === 'RENAULT SAS') {
    totalFields = 90;
    standardFields = 50;
    enrichedFields = 40;
  } else if (companyName === 'Etude Orlando S.à r.l.') {
    totalFields = 49;
    standardFields = 48;
    enrichedFields = 1;
  } else {
    totalFields = allSections.reduce((acc, section) => acc + section.data.length, 0);
    enrichedFields = allSections.reduce((acc, section) => 
      acc + section.data.filter(f => f.isEnriched).length, 0
    );
    standardFields = totalFields - enrichedFields;
  }
  
  const totalPages = allSections.length + 1; // +1 for summary page

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Fixed Header */}
      <div className="sticky top-0 z-50 border-b-2 border-gray-700 shadow-sm print:hidden" style={{ background: 'linear-gradient(to right, #3E3D45, #202020)' }}>
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                aria-label="Close preview"
              >
                <X className="w-6 h-6 text-white" />
              </button>
              <div>
                <h1 className="text-white" style={{ fontSize: '20px', fontWeight: '600' }}>PDF Preview</h1>
                <p className="text-white" style={{ fontSize: '14px' }}>{companyName}</p>
              </div>
            </div>
            <Button
              onClick={handlePrint}
              className="bg-[#DC0028] hover:bg-[#b8001f] text-white rounded-lg px-6 py-3 flex items-center gap-2"
              style={{ fontSize: '15px' }}
            >
              <Download className="w-5 h-5" />
              Download PDF
            </Button>
          </div>
        </div>
      </div>

      {/* PDF Content */}
      <div className="max-w-5xl mx-auto px-8 py-8">
        <div id="pdf-content" className="pdf-document">
          {/* Page 1: Company Header + Basic Report Summary */}
          <div className="pdf-page">
            <div className="pdf-page-content">
              <div className="mb-8 pb-6 border-b-2 border-gray-300">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <svg width="151" height="41" viewBox="0 0 151 41" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-12 w-auto">
                      <g clipPath="url(#clip0_17910_7215)">
                        <path d="M28.4638 0.843902C27.5497 -0.0677591 26.067 -0.0677591 25.1542 0.843902C23.5919 2.40655 19.7719 6.44758 15.2942 7.57534C10.853 8.83816 5.52331 7.24984 3.38982 6.67853C2.14078 6.34358 0.857977 7.08507 0.5258 8.33303C0.188222 9.58235 0.930893 10.8667 2.17859 11.2017C4.31343 11.773 9.72009 13.0628 12.9339 16.3772C16.2475 19.5917 17.5384 25.0036 18.1123 27.1389C18.4432 28.3869 19.73 29.1283 20.9763 28.7934C22.224 28.4584 22.9667 27.174 22.6318 25.926C22.0606 23.7894 20.4713 18.4612 21.7352 14.0191C22.8641 9.54183 26.9029 5.7169 28.4625 4.15694C29.378 3.24258 29.378 1.75961 28.4625 0.845254L28.4638 0.843902Z" fill="#DC0028"/>
                        <path d="M45.7663 20.1215H38.7446L37.9709 22.5972L38.4665 23.0928H39.7965V25.7225H32.4346V23.0928H33.5176L34.0739 22.5364L40.6324 4.00195H45.0249L51.8926 22.5985L52.4179 23.0942H53.5008V25.7238H45.056V23.0942H46.17L46.6345 22.5985L45.7689 20.1228L45.7663 20.1215ZM39.6723 17.1826H44.7144L42.0853 9.63265L39.6723 17.1826Z" fill="#DC0028"/>
                        <path d="M59.7485 11.9526V22.6899L60.3048 23.2464H63.3052V25.7221C63.3052 25.7221 61.3257 26.0313 59.1287 26.0313C56.4375 26.0313 55.0454 25.0414 55.0454 22.1943V11.9526H53.1279V9.38377H54.489L55.0454 8.82731L56.8089 4.99023H59.7472V9.38377H63.2121V11.9526H59.7472H59.7485Z" fill="#DC0028"/>
                        <path d="M70.9778 23.2461H72.7103V25.7217H63.832V23.2461H65.1931L65.7494 22.6896V12.5101L65.1931 11.9536H63.832V9.32394H68.7512C69.988 9.32394 70.1744 10.0358 70.1744 10.6854V11.5214H70.2676C70.701 10.9339 72.3403 9.01465 74.7844 9.01465C75.4028 9.01465 76.0212 9.10785 76.0212 9.10785V15.5746H73.1748V13.4082L72.6482 12.9126C71.6894 13.0989 70.8846 13.5001 70.4512 13.7486V22.691L70.9765 23.2474L70.9778 23.2461Z" fill="#DC0028"/>
                        <path d="M92.0143 25.722H87.1573C85.9204 25.722 85.734 25.0103 85.734 24.3606V23.7731H85.5787C85.0535 24.4538 83.506 26.0313 81.2483 26.0313C77.9076 26.0313 76.4844 23.9271 76.4844 21.2974C76.4844 18.11 78.6192 16.3461 81.991 16.3461H85.4559V15.0157C85.4559 13.2208 85.3627 11.9215 82.7026 11.9215C82.3002 11.9215 81.837 11.9526 81.3415 12.0147L80.8769 12.4793V14.5525H77.8765V10.0036C79.2687 9.60118 81.5264 9.01367 84.3108 9.01367C88.7344 9.01367 90.0955 11.3961 90.0955 14.2743V22.6899L90.6519 23.2464H92.013V25.722H92.0143ZM85.4559 21.6378V18.9771H83.2589C81.7736 18.9771 81.1241 19.5957 81.1241 20.772C81.1241 21.8863 81.6196 22.5359 83.0726 22.5359C84.0934 22.5359 84.99 21.9795 85.4545 21.6391L85.4559 21.6378Z" fill="#DC0028"/>
                        <path d="M104.605 25.722C103.368 25.722 103.181 25.0102 103.181 24.3606V23.7731H103.088C102.192 25.0102 100.737 26.0623 98.5713 26.0623C95.2617 26.0623 92.6934 23.2463 92.6934 17.7385C92.6934 12.2308 95.6938 9.0136 99.2519 9.0136C100.768 9.0136 102.036 9.75643 102.902 10.6222V6.32183L102.345 5.76538H100.984V3.13574H106.182C107.419 3.13574 107.605 3.84751 107.605 4.49716V22.6912L108.161 23.2477H109.522V25.7233H104.603L104.605 25.722ZM102.903 21.7917V13.3761C102.16 12.6954 101.326 12.355 100.397 12.355C98.5403 12.355 97.6126 13.9015 97.6126 17.6764C97.6126 21.4514 98.5403 22.5967 100.459 22.5967C101.109 22.5967 102.036 22.4116 102.903 21.7917Z" fill="#DC0028"/>
                        <path d="M115.402 9.32302C116.639 9.32302 116.825 10.0348 116.825 10.6844V22.69L117.351 23.2464H118.744V25.7221H110.206V23.2464H111.567L112.123 22.69V12.5104L111.567 11.954H110.206V9.32437H115.403L115.402 9.32302ZM114.196 2.66992C115.959 2.66992 116.825 3.62885 116.825 5.14559C116.825 6.66232 115.959 7.62126 114.196 7.62126C112.432 7.62126 111.567 6.66232 111.567 5.14559C111.567 3.62885 112.432 2.66992 114.196 2.66992Z" fill="#DC0028"/>
                        <path d="M133.375 9.32324C134.612 9.32324 134.799 10.035 134.799 10.6847V22.6902L135.355 23.2467H136.716V25.7224H131.797C130.56 25.7224 130.374 25.0106 130.374 24.3609V23.8045H130.28C129.693 24.4852 128.177 26.033 125.826 26.033C122.145 26.033 121.062 23.8045 121.062 21.0817V12.5107L120.505 11.9542H119.144V9.3246H124.342C125.579 9.3246 125.765 10.1296 125.765 10.8413V20.3402C125.765 21.2681 125.858 22.5376 127.651 22.5376C128.734 22.5376 129.6 22.0419 130.095 21.7016V12.512L129.539 11.9556H128.178V9.32595H133.375V9.32324Z" fill="#DC0028"/>
                        <path d="M143.211 26.0313C139.84 26.0313 137.736 25.3195 137.736 25.3195V20.7099H140.489V22.5359L141.014 23.0924C141.633 23.1856 142.313 23.2477 143.149 23.2477C144.82 23.2477 145.562 22.382 145.562 21.5149C145.562 20.4006 145.191 20.0292 142.624 19.3174C138.757 18.2342 137.767 16.3164 137.767 14.0568C137.767 11.1179 140.396 9.01367 144.635 9.01367C147.295 9.01367 149.492 9.53905 149.492 9.53905V14.0257H146.738V12.4172L146.213 11.9215C145.718 11.8283 145.161 11.7662 144.574 11.7662C143.057 11.7662 142.161 12.3848 142.161 13.3437C142.161 14.1486 142.377 14.7051 144.605 15.3547C148.533 16.5311 150.174 17.7062 150.174 20.5222C150.174 24.05 147.204 26.03 143.213 26.03L143.211 26.0313Z" fill="#DC0028"/>
                      </g>
                    </svg>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-600" style={{ fontSize: '13px' }}>Generated: October 17, 2025</p>
                    <p className="text-gray-600" style={{ fontSize: '13px' }}>Report ID: DD-2025-{Math.floor(Math.random() * 10000)}</p>
                  </div>
                </div>
                
                <h1 className="text-gray-900 mb-2" style={{ fontSize: '28px', fontWeight: '700' }}>{companyName}</h1>
                <p className="text-gray-600" style={{ fontSize: '16px' }}>{companyLocation}</p>
              </div>

              {/* Basic Report Summary on Page 1 */}
              <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="text-gray-900 mb-4" style={{ fontSize: '18px', fontWeight: '600' }}>Data Enrichment Summary</h3>
                <div className="grid grid-cols-3 gap-6 mb-4">
                  <div>
                    <p className="text-gray-600 mb-1" style={{ fontSize: '13px' }}>Total Fields</p>
                    <p className="text-gray-900" style={{ fontSize: '24px', fontWeight: '700' }}>
                      {totalFields}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1" style={{ fontSize: '13px' }}>Standard Fields</p>
                    <p className="text-blue-600" style={{ fontSize: '24px', fontWeight: '700' }}>{standardFields}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1" style={{ fontSize: '13px' }}>Enriched Fields</p>
                    <p className="text-green-600" style={{ fontSize: '24px', fontWeight: '700' }}>
                      {enrichedFields}
                    </p>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-gray-600 mb-1" style={{ fontSize: '13px' }}>Total Blocks</p>
                  <p className="text-gray-900" style={{ fontSize: '24px', fontWeight: '700' }}>{totalDataBlocks}</p>
                </div>
                {companyName === 'BRAEFORGE LIMITED' && (
                  <>
                    <div className="mb-4">
                      <p className="text-gray-600 mb-1" style={{ fontSize: '13px' }}>Std Blocks</p>
                      <p className="text-blue-600" style={{ fontSize: '24px', fontWeight: '700' }}>6</p>
                    </div>
                    <div className="mb-4">
                      <p className="text-gray-600 mb-1" style={{ fontSize: '13px' }}>Enriched Blocks</p>
                      <p className="text-green-600" style={{ fontSize: '24px', fontWeight: '700' }}>12</p>
                    </div>
                    <div className="mb-4">
                      <p className="text-gray-600 mb-1" style={{ fontSize: '13px' }}>New Blocks</p>
                      <p className="text-violet-600" style={{ fontSize: '24px', fontWeight: '700' }}>3</p>
                    </div>
                  </>
                )}
                
                <div className="pt-4 border-t border-blue-200">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                      <span className="text-gray-700" style={{ fontSize: '13px' }}>Standard block</span>
                    </div>
                    {enrichedFields > 0 && (
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                        <span className="text-gray-700" style={{ fontSize: '13px' }}>Enriched block</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer for page 1 */}
            <div className="pdf-page-footer">
              <p className="text-gray-500" style={{ fontSize: '12px' }}>
                Page 1 of {totalPages}
              </p>
            </div>
          </div>

          {/* Data Sections - Dynamic Pages */}
          {allSections.map((section, index) => (
            <Section 
              key={index}
              title={section.title} 
              data={section.data} 
              pageNumber={index + 2} 
              totalPages={totalPages}
              subsections={section.subsections}
              summary={section.summary}
              companyName={companyName}
              boardDirectors={(section as any).boardDirectors}
              boardInsight={(section as any).boardInsight}
              bankruptciesAsCreditorData={(section as any).bankruptciesAsCreditorData}
              ultimateParentData={(section as any).ultimateParentData}
              groupCompaniesData={(section as any).groupCompaniesData}
              employeesData={(section as any).employeesData}
              mortgageDetailsData={(section as any).mortgageDetailsData}
              shareholdersData={(section as any).shareholdersData}
              shareholdingCompanies={(section as any).shareholdingCompanies}
              externalEventsData={(section as any).externalEventsData}
              insight={(section as any).insight}
            />
          ))}
        </div>
      </div>

      {/* Print Styles */}
      <style>{`
        .pdf-document {
          background: #f3f4f6;
          border-radius: 8px;
          padding: 20px 0;
        }

        .pdf-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: white;
          padding: 3rem;
          position: relative;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
        }

        .pdf-page:not(:last-child) {
          margin-bottom: 20px;
        }

        .pdf-page-content {
          flex: 1;
        }

        .pdf-page-footer {
          margin-top: auto;
          padding-top: 1.5rem;
          border-top: 2px solid #d1d5db;
          text-align: center;
        }

        @media print {
          body {
            background: white;
          }

          .pdf-document {
            background: white;
            padding: 0;
          }
          
          .pdf-page {
            page-break-after: always;
            page-break-inside: avoid;
            min-height: 100vh;
            padding: 2rem;
            margin-bottom: 0;
            box-shadow: none;
          }
          
          .pdf-page:last-child {
            page-break-after: auto;
          }
          
          @page {
            size: A4;
            margin: 15mm;
          }
        }
      `}</style>
    </div>
  );
}
