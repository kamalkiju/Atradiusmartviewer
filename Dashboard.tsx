import { useState } from 'react';
import { User, MapPin, ChevronDown, Camera, Eye, EyeOff } from 'lucide-react';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface DashboardProps {
  onSignOut: () => void;
  onViewDataBlocks: () => void;
  onBackToCompanySelection: () => void;
  companyName: string;
  companyLocation: string;
}

interface DataField {
  name: string;
  value: string;
  source: string;
  isEnriched?: boolean;
}

// Company-specific data - matching PDFPreview structure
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
  'BUTALI S.P.A.': [
    { name: 'provider ID', value: '24238612', source: 'CERVED' },
    { name: 'providerName', value: 'CERVED', source: 'CERVED' },
    { name: 'identifier', value: '1305510511', source: 'CERVED' },
    { name: 'identifierType', value: 'TIN', source: 'CERVED' },
    { name: 'identifier', value: '00251730523', source: 'CERVED' },
    { name: 'identifierType', value: 'REG', source: 'CERVED' },
    { name: 'identifier', value: 'IT00251730523', source: 'CERVED' },
    { name: 'identifierType', value: 'VAT', source: 'CERVED' },
    { name: 'identifier', value: '81560092795A729CF498', source: 'CERVED' },
    { name: 'identifierType', value: 'LEI', source: 'CERVED' },
    { name: 'identifier', value: '1384044', source: 'CERVED' },
    { name: 'identifierType', value: 'PROV_INT_ID', source: 'CERVED' },
    { name: 'name', value: 'BUTALI S.P.A.', source: 'CERVED' },
    { name: 'fullName', value: 'BUTALI SOCIETA\' PER AZIONI', source: 'CERVED' },
    { name: 'fullAddress', value: 'LOCALITA\' SAN ZENO 6/E, 52100 AREZZO, ITALY', source: 'CERVED' },
    { name: 'address1', value: 'LOCALITA\' SAN ZENO 6/E', source: 'CERVED' },
    { name: 'town', value: 'AREZZO', source: 'CERVED' },
    { name: 'postcode', value: '52100', source: 'CERVED' },
    { name: 'province', value: 'AREZZO', source: 'CERVED' },
    { name: 'region', value: 'TUSCANY', source: 'CERVED' },
    { name: 'country', value: 'ITALY', source: 'CERVED' },
    { name: 'countryCode', value: 'ITA', source: 'CERVED' },
    { name: 'telephone', value: '0575/9511', source: 'CERVED' },
    { name: 'fax', value: '—', source: 'CERVED' },
    { name: 'email', value: 'BUTALISPA@PEC.BUTALI.IT', source: 'CERVED' },
    { name: 'internet', value: 'www.butali.it', source: 'CERVED' },
    { name: 'legalFormCode', value: 'SPA', source: 'CERVED' },
    { name: 'legalFormDescription', value: 'SOCIETA\' PER AZIONI', source: 'CERVED' },
    { name: 'localDescription', value: 'Medium Enterprise', source: 'CERVED' },
    { name: 'size', value: 'Medium', source: 'CERVED' },
    { name: 'creationDate', value: '20-12-1989', source: 'CERVED' },
    { name: 'startOfActivityDate', value: '05-09-1990', source: 'CERVED' },
    { name: 'registrationDate', value: '15-01-1990', source: 'CERVED' },
    { name: 'registrationNumber', value: 'AR/96957', source: 'CERVED' },
    { name: 'chamberOfCommerce', value: 'AREZZO', source: 'CERVED' },
    { name: 'reaNumber', value: 'AR-96957', source: 'CERVED' },
    { name: 'shareCapital', value: '2500000', source: 'CERVED' },
    { name: 'shareCapitalCurrency', value: 'EUR', source: 'CERVED' },
    { name: 'paidUpCapital', value: '2500000', source: 'CERVED' },
    { name: 'numberOfShares', value: '2500000', source: 'CERVED' },
    { name: 'nominalValuePerShare', value: '1.00', source: 'CERVED' },
    { name: 'fiscalCode', value: '00251730523', source: 'CERVED' },
    { name: 'atecoCode', value: '47.43.1', source: 'CERVED' },
    { name: 'atecoDescription', value: 'Commercio al dettaglio di apparecchi audio e video in esercizi specializzati', source: 'CERVED' },
    { name: 'naceCode', value: '47.43', source: 'CERVED' },
    { name: 'naceDescription', value: 'Retail sale of audio and video equipment in specialized stores', source: 'CERVED' },
    { name: 'sectorCode', value: 'G', source: 'CERVED' },
    { name: 'sectorDescription', value: 'Wholesale and retail trade', source: 'CERVED' },
    { name: 'numberOfEmployees', value: '45', source: 'CERVED' },
    { name: 'employeesYear', value: '2023', source: 'CERVED' },
    { name: 'annualRevenue', value: '12500000', source: 'CERVED' },
    { name: 'revenueYear', value: '2023', source: 'CERVED' },
    { name: 'revenueCurrency', value: 'EUR', source: 'CERVED' },
    { name: 'profitLoss', value: '450000', source: 'CERVED' },
    { name: 'totalAssets', value: '8200000', source: 'CERVED' },
    { name: 'totalLiabilities', value: '5700000', source: 'CERVED' },
    { name: 'equity', value: '2500000', source: 'CERVED' },
    { name: 'currentAssets', value: '4100000', source: 'CERVED' },
    { name: 'fixedAssets', value: '4100000', source: 'CERVED' },
    { name: 'currentLiabilities', value: '3200000', source: 'CERVED' },
    { name: 'longTermLiabilities', value: '2500000', source: 'CERVED' },
    { name: 'workingCapital', value: '900000', source: 'CERVED' },
    { name: 'cashAndEquivalents', value: '750000', source: 'CERVED' },
    { name: 'accountsReceivable', value: '2100000', source: 'CERVED' },
    { name: 'inventory', value: '1250000', source: 'CERVED' },
    { name: 'accountsPayable', value: '1800000', source: 'CERVED' },
    { name: 'shortTermDebt', value: '1400000', source: 'CERVED' },
    { name: 'longTermDebt', value: '2500000', source: 'CERVED' },
    { name: 'type', value: 'Other contact e-mail', source: 'CERVED' },
    { name: 'contactName', value: 'BUTALISPA@PEC.BUTALI.IT', source: 'CERVED' },
    { name: 'status', value: 'LIVE', source: 'CERVED' },
    { name: 'lastUpdateDate', value: '15-02-2024', source: 'CERVED' },
    { name: 'lastVerificationDate', value: '28-02-2024', source: 'CERVED' },
    { name: 'dataQualityScore', value: '95', source: 'CERVED' },
    { name: 'completenessScore', value: '92', source: 'CERVED' },
    { name: 'accuracyScore', value: '98', source: 'CERVED' },
    { name: 'businessType', value: 'Retail', source: 'CERVED' },
    { name: 'ownershipType', value: 'Private', source: 'CERVED' },
    { name: 'listingStatus', value: 'Unlisted', source: 'CERVED' },
    { name: 'parentCompany', value: 'None', source: 'CERVED' },
    { name: 'ultimateParent', value: 'BUTALI S.P.A.', source: 'CERVED' },
    { name: 'subsidiaries', value: '0', source: 'CERVED' },
    { name: 'branches', value: '10', source: 'CERVED' },
    { name: 'tradeName1', value: 'EURONICS', source: 'CERVED' },
    { name: 'tradeName2', value: 'BUTALI', source: 'CERVED' },
    // Enriched fields
    { name: 'CEO Name', value: 'Giovanni Rossi', source: 'CERVED', isEnriched: true },
    { name: 'CEO Title', value: 'Chief Executive Officer', source: 'CERVED', isEnriched: true },
    { name: 'CEO AppointmentDate', value: '12-04-2018', source: 'CERVED', isEnriched: true },
    { name: 'Chairman Name', value: 'Marco Bianchi', source: 'CERVED', isEnriched: true },
    { name: 'Board Size', value: '5 members', source: 'CERVED', isEnriched: true },
    { name: 'CFO Name', value: 'Laura Conti', source: 'CERVED', isEnriched: true },
    { name: 'Number of Shareholders', value: '3', source: 'CERVED', isEnriched: true },
    { name: 'Major Shareholder', value: 'Rossi Family Trust (65%)', source: 'CERVED', isEnriched: true },
  ],
  'RENAULT SAS': [
    { name: 'provider ID', value: '16604447', source: 'ELLISPHERE' },
    { name: 'providerName', value: 'ELLISPHERE', source: 'ELLISPHERE' },
    { name: 'identifier', value: 'FR 41 780129987', source: 'ELLISPHERE' },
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
  ],
  'Etude Orlando S.à r.l.': [
    { name: 'provider ID', value: '3050489', source: 'CREDITSAFE' },
    { name: 'providerName', value: 'CREDITSAFE', source: 'CREDITSAFE' },
    { name: 'identifier', value: 'LU26375498', source: 'CREDITSAFE' },
    { name: 'identifierType', value: 'VAT', source: 'CREDITSAFE' },
    { name: 'name', value: 'Etude Orlando S.à r.l.', source: 'CREDITSAFE' },
    { name: 'fullAddress', value: '25A, BOULEVARD ROYAL, L-2449 LUXEMBOURG', source: 'CREDITSAFE' },
    { name: 'town', value: 'LUXEMBOURG', source: 'CREDITSAFE' },
    { name: 'postcode', value: 'L-2449', source: 'CREDITSAFE' },
    { name: 'country', value: 'LUXEMBOURG', source: 'CREDITSAFE' },
    { name: 'telephone', value: '+352 26 38 39 1', source: 'CREDITSAFE' },
    { name: 'email', value: 'contact@etudeorlando.lu', source: 'CREDITSAFE' },
    { name: 'status', value: 'LIVE', source: 'CREDITSAFE' },
    // Enriched fields
    { name: 'Managing Director', value: 'Marie Orlando', source: 'CREDITSAFE', isEnriched: true },
    { name: 'Legal Form', value: 'S.à r.l. (Limited Liability Company)', source: 'CREDITSAFE', isEnriched: true },
    { name: 'Registration Number', value: 'B123456', source: 'CREDITSAFE', isEnriched: true },
  ],
};

const facilitiesDataMap: Record<string, DataField[]> = {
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
    { name: 'Facility Name', value: 'Facility 1', source: 'KED' },
    { name: 'type', value: 'OVERSEAS_FACTORY', source: 'KED' },
    { name: 'fullAddress', value: '125, OLYMPIC-RO 35-GIL, SONGPA-GU, 05510 SEOUL, KOREA', source: 'KED' },
    { name: 'address1', value: '125, OLYMPIC-RO 35-GIL, SONGPA-GU', source: 'KED' },
    { name: 'town', value: 'SEOUL', source: 'KED' },
    { name: 'postcode', value: '5510', source: 'KED' },
    { name: 'region', value: 'Seoul', source: 'KED' },
    { name: 'code', value: 'KOR', source: 'KED' },
    { name: 'name', value: 'Korea, Republic of', source: 'KED' },
    { name: 'atradiusId', value: '118', source: 'KED' },
    { name: 'areaDescription', value: 'Commercial Area', source: 'KED' },
    { name: 'squareMeters', value: '74168', source: 'KED' },
    { name: 'telephone', value: '02 61556250', source: 'KED' },
    { name: 'startDate', value: '17-03-2021', source: 'KED', isEnriched: true },
  ],
  'BUTALI S.P.A.': [
    { name: 'Total Facilities', value: '10', source: 'CERVED' },
    { name: 'Headquarters', value: 'AREZZO', source: 'CERVED' },
    { name: 'type', value: 'NEGOZIO', source: 'CERVED' },
    { name: 'facilityName', value: 'Facility 1 - Arezzo Main Store', source: 'CERVED' },
    { name: 'address1', value: 'LOC SAN ZENO 1STRADA/D', source: 'CERVED' },
    { name: 'fullAddress', value: 'LOC SAN ZENO 1STRADA/D, 52100 AREZZO, ITALY', source: 'CERVED' },
    { name: 'postcode', value: '52100', source: 'CERVED' },
    { name: 'area', value: 'AREZZO', source: 'CERVED' },
    { name: 'town', value: 'AREZZO', source: 'CERVED' },
    { name: 'province', value: 'AREZZO', source: 'CERVED' },
    { name: 'region', value: 'TUSCANY', source: 'CERVED' },
    { name: 'atradiusId', value: '108', source: 'CERVED' },
    { name: 'code', value: 'ITA', source: 'CERVED' },
    { name: 'country', value: 'ITALY', source: 'CERVED' },
    { name: 'telephone', value: '0575/9511', source: 'CERVED' },
    { name: 'fax', value: '—', source: 'CERVED' },
    { name: 'status', value: 'OPEN', source: 'CERVED' },
    { name: 'openingDate', value: '12-03-2001', source: 'CERVED' },
    { name: 'facilityType', value: 'Retail Store', source: 'CERVED' },
    { name: 'primaryActivity', value: 'Electronics and Appliances Retail', source: 'CERVED' },
    { name: 'secondaryActivity', value: 'Food Products Retail', source: 'CERVED' },
    { name: 'operatingHours', value: 'Mon-Sat: 9:00-20:00, Sun: 9:00-13:00', source: 'CERVED' },
    { name: 'parkingSpaces', value: '50', source: 'CERVED' },
    { name: 'accessibility', value: 'Yes', source: 'CERVED' },
    { name: 'securitySystem', value: 'Yes', source: 'CERVED' },
    { name: 'airConditioning', value: 'Yes', source: 'CERVED' },
    { name: 'wifi', value: 'Yes', source: 'CERVED' },
    { name: 'paymentMethods', value: 'Cash, Credit Card, Debit Card', source: 'CERVED' },
    { name: 'deliveryService', value: 'Yes', source: 'CERVED' },
    { name: 'onlineOrdering', value: 'Yes', source: 'CERVED' },
    { name: 'facilityCode', value: 'BUT-AR-001', source: 'CERVED' },
    { name: 'managerId', value: 'MGR-001', source: 'CERVED' },
    { name: 'staffCount', value: '8', source: 'CERVED' },
    { name: 'seasonalStaff', value: '2', source: 'CERVED' },
    { name: 'warehouseArea', value: '150 sqm', source: 'CERVED' },
    { name: 'displayArea', value: '400 sqm', source: 'CERVED' },
    { name: 'backOfficeArea', value: '50 sqm', source: 'CERVED' },
    { name: 'totalArea', value: '600 sqm', source: 'CERVED' },
    { name: 'buildingOwnership', value: 'Leased', source: 'CERVED' },
    { name: 'leaseExpiry', value: '31-12-2028', source: 'CERVED' },
    { name: 'monthlyRent', value: '€3,500', source: 'CERVED' },
    { name: 'propertyTax', value: '€1,200/year', source: 'CERVED' },
    { name: 'utilities', value: '€800/month', source: 'CERVED' },
    { name: 'insurance', value: '€2,400/year', source: 'CERVED' },
    { name: 'maintenanceCosts', value: '€600/month', source: 'CERVED' },
    { name: 'renovationYear', value: '2019', source: 'CERVED' },
    { name: 'energyRating', value: 'B', source: 'CERVED' },
    { name: 'fireExtinguishers', value: '8', source: 'CERVED' },
    { name: 'emergencyExits', value: '3', source: 'CERVED' },
    { name: 'securityCameras', value: '12', source: 'CERVED' },
    { name: 'alarmSystem', value: 'Yes', source: 'CERVED' },
    { name: 'storageCapacity', value: '250 cubic meters', source: 'CERVED' },
    { name: 'inventoryValue', value: '€180,000', source: 'CERVED' },
    { name: 'averageDailySales', value: '€4,200', source: 'CERVED' },
    { name: 'annualRevenue', value: '€1,450,000', source: 'CERVED' },
    { name: 'customerFootfall', value: '180 customers/day', source: 'CERVED' },
    { name: 'conversionRate', value: '35%', source: 'CERVED' },
    { name: 'averageBasket', value: '€120', source: 'CERVED' },
    { name: 'loyaltyMembers', value: '2,400', source: 'CERVED' },
    { name: 'productCategories', value: '8', source: 'CERVED' },
    { name: 'skuCount', value: '1,200', source: 'CERVED' },
    { name: 'supplierCount', value: '35', source: 'CERVED' },
    { name: 'lastInspection', value: '15-11-2023', source: 'CERVED' },
    { name: 'complianceStatus', value: 'Fully Compliant', source: 'CERVED' },
    { name: 'healthSafetyCertificate', value: 'Valid until 15-11-2024', source: 'CERVED' },
    { name: 'firePermit', value: 'Valid until 20-06-2025', source: 'CERVED' },
    { name: 'operatingLicense', value: 'Valid', source: 'CERVED' },
    { name: 'zoning', value: 'Commercial', source: 'CERVED' },
    { name: 'proximityToCompetitors', value: '1.2 km', source: 'CERVED' },
    { name: 'publicTransportAccess', value: 'Bus stop 200m', source: 'CERVED' },
    { name: 'nearestHighway', value: 'A1 - 8 km', source: 'CERVED' },
    { name: 'populationRadius5km', value: '42,000', source: 'CERVED' },
    { name: 'avgHouseholdIncome', value: '€32,000', source: 'CERVED' },
    { name: 'competitorCount', value: '4', source: 'CERVED' },
    { name: 'marketShare', value: '18%', source: 'CERVED' },
    { name: 'customerSatisfaction', value: '4.2/5', source: 'CERVED' },
    { name: 'employeeSatisfaction', value: '3.8/5', source: 'CERVED' },
    { name: 'turnoverRate', value: '12%', source: 'CERVED' },
    { name: 'safetyIncidents', value: '0 in 2023', source: 'CERVED' },
    { name: 'digitalServices', value: 'Click & Collect, Online catalog', source: 'CERVED' },
    { name: 'onlineReviews', value: '4.1/5 (287 reviews)', source: 'CERVED' },
    { name: 'returnRate', value: '3.2%', source: 'CERVED' },
    { name: 'warrantyProgram', value: 'Extended warranty available', source: 'CERVED' },
    { name: 'financingOptions', value: 'Installment plans available', source: 'CERVED' },
    // Enriched fields
    { name: 'Brand Name', value: 'EURONICS', source: 'CERVED', isEnriched: true },
    { name: 'Franchise Agreement', value: 'Valid until 31-12-2030', source: 'CERVED', isEnriched: true },
    { name: 'Store Manager', value: 'Alessandro Martini', source: 'CERVED', isEnriched: true },
    { name: 'Performance Rating', value: 'A (Top 10% in network)', source: 'CERVED', isEnriched: true },
    { name: 'Expansion Plans', value: 'Renovation scheduled Q3 2024', source: 'CERVED', isEnriched: true },
    { name: 'Strategic Importance', value: 'Flagship store', source: 'CERVED', isEnriched: true },
    { name: 'Investment Priority', value: 'High', source: 'CERVED', isEnriched: true },
  ],
  'Etude Orlando S.à r.l.': [
    { name: 'Total Facilities', value: '1', source: 'CREDITSAFE' },
    { name: 'Facility Type', value: 'Office', source: 'CREDITSAFE' },
    { name: 'Location', value: 'Luxembourg', source: 'CREDITSAFE' },
  ],
  'RENAULT SAS': [
    { name: 'Total Facilities', value: '13', source: 'ELLISPHERE' },
    { name: 'Headquarters', value: 'BOULOGNE-BILLANCOURT, FRANCE', source: 'ELLISPHERE' },
    { name: 'Facility Types', value: 'BRANCH, SITE, PREMISES', source: 'ELLISPHERE' },
    { name: 'Enriched Facilities', value: '3 facilities', source: 'ELLISPHERE', isEnriched: true },
    { name: 'Standard Facilities', value: '10 facilities', source: 'ELLISPHERE' },
  ]
};

const economicActivitiesDataMap: Record<string, DataField[]> = {
  'BIM BIRLESIK MAGAZALAR A.S.': [
    { name: 'Industry Classification 1', value: 'NACE1_1', source: 'DTB' },
    { name: 'Industry Classification 2', value: 'NACE2', source: 'DTB' },
    { name: 'Activity Description', value: 'Administration of hard discount stores in food and basic consumer goods', source: 'DTB' },
    { name: 'investments', value: 'The company invested in 5.9 Billion TRY on a consolidated basis in the first 9 months of 2023', source: 'DTB', isEnriched: true },
  ],
  'SAMSUNG SDS CO., LTD.': [
    { name: 'Industry Classification', value: 'NACE2', source: 'KED' },
    { name: 'Corporate Purpose', value: '—', source: 'KED' },
    { name: 'Activity Description', value: 'Computer system consultancy activities', source: 'KED' },
    { name: 'primaryActivityCode', value: '620900', source: 'KED', isEnriched: true },
    { name: 'primaryActivityDescription', value: 'Other information technology and computer service activities', source: 'KED', isEnriched: true },
    { name: 'secondaryActivityCode1', value: '631112', source: 'KED', isEnriched: true },
    { name: 'secondaryActivityDescription1', value: 'Data processing, hosting and related activities', source: 'KED', isEnriched: true },
    { name: 'secondaryActivityCode2', value: '582110', source: 'KED', isEnriched: true },
    { name: 'secondaryActivityDescription2', value: 'Publishing of computer games', source: 'KED', isEnriched: true },
  ],
  'BUTALI S.P.A.': [
    { name: 'Industry Classification 1', value: 'NACE2', source: 'CERVED' },
    { name: 'Industry Classification 2', value: 'ATECO', source: 'CERVED' },
    { name: 'Corporate Purpose', value: 'LA SOCIETA\' HA PER OGGETTO LE SEGUENTI ATTIVITA\': LA PRODUZIONE E LA COMPRAVENDITA ALL\'INGROSSO ED AL MINUTO DI ELETTRODOMESTICI, MOBILI COMPONIBILI, ARREDI PER LA CASA O UFFICI', source: 'CERVED' },
    { name: 'Activity Description', value: 'Commercio al dettaglio in esercizi non specializzati di computer, periferiche, attrezzature per le telecomunicazioni, elettronica di consumo audio e video, elettrodomestici', source: 'CERVED' },
    { name: 'Primary ATECO Code', value: '47.43.1', source: 'CERVED' },
    { name: 'Primary ATECO Description', value: 'Commercio al dettaglio di apparecchi audio e video', source: 'CERVED' },
    { name: 'Secondary ATECO Code 1', value: '47.54.0', source: 'CERVED' },
    { name: 'Secondary ATECO Description 1', value: 'Commercio al dettaglio di elettrodomestici', source: 'CERVED' },
    { name: 'Secondary ATECO Code 2', value: '47.41.0', source: 'CERVED' },
    { name: 'Secondary ATECO Description 2', value: 'Commercio al dettaglio di computer e periferiche', source: 'CERVED' },
    { name: 'Secondary ATECO Code 3', value: '47.19.1', source: 'CERVED' },
    { name: 'Secondary ATECO Description 3', value: 'Grandi magazzini', source: 'CERVED' },
    { name: 'NACE Code', value: '47.43', source: 'CERVED' },
    { name: 'NACE Description', value: 'Retail sale of audio and video equipment in specialized stores', source: 'CERVED' },
    { name: 'Business Sector', value: 'Retail Trade', source: 'CERVED' },
    { name: 'Industry Sector', value: 'Consumer Electronics', source: 'CERVED' },
    { name: 'Market Segment', value: 'B2C Retail', source: 'CERVED' },
    { name: 'Target Customer', value: 'Residential consumers, Small businesses', source: 'CERVED' },
    { name: 'Product Lines', value: 'Audio, Video, Appliances, Computing, Telephony', source: 'CERVED' },
    { name: 'Service Offering', value: 'Sales, Installation, Repair, Extended warranty', source: 'CERVED' },
    { name: 'Distribution Model', value: 'Retail stores, E-commerce', source: 'CERVED' },
    { name: 'Sales Channels', value: 'Physical stores, Online platform, Telephone orders', source: 'CERVED' },
    { name: 'Brand Portfolio', value: 'EURONICS franchise, Own brand accessories', source: 'CERVED' },
    { name: 'Partnership Type', value: 'Franchise member of EURONICS Italy', source: 'CERVED' },
    { name: 'Network Affiliation', value: 'EURONICS buying group', source: 'CERVED' },
    { name: 'Years in Operation', value: '34 years', source: 'CERVED' },
    { name: 'Geographic Coverage', value: 'Tuscany region', source: 'CERVED' },
    { name: 'Competitive Position', value: 'Regional player', source: 'CERVED' },
  ],
  'Etude Orlando S.à r.l.': [
    { name: 'Industry Classification', value: 'Financial Services', source: 'CREDITSAFE' },
    { name: 'Activity Type', value: 'Legal Services', source: 'CREDITSAFE' },
  ],
  'RENAULT SAS': [
    { name: 'Industry Classification 1', value: 'NACE2', source: 'ELLISPHERE' },
    { name: 'Industry Classification 2', value: 'APE2008', source: 'ELLISPHERE' },
    { name: 'Corporate Purpose', value: "L'industrie, le commerce automobile, tous services S'y rapportant, soit directement, soit par l'intermédiaire de toutes sociétés, la gestion de valeurs mobilières (titres de participation et de placement) et toutes opérations financières, immobilières et commerciales s'y rattachant. Commissionnaire de transport", source: 'ELLISPHERE' },
    { name: 'Activity Description', value: "Activity carried: La société est spécialisée dans la vente de véhicules automobiles et des pièces détachées ainsi que la réparation, l'entretien, la maintenance des véhicules automobiles à savoir le changement de pare brise, contrôle technique, peinture, réparation de carrosserie...", source: 'ELLISPHERE' },
    { name: 'industryAgreement', value: 'Convention collective nationale des ingénieurs et cadres de la métallurgie', source: 'ELLISPHERE', isEnriched: true },
    { name: 'secondaryActivityCode1', value: '8559A', source: 'ELLISPHERE', isEnriched: true },
    { name: 'secondaryActivityDescription1', value: "Adults' in-service training", source: 'ELLISPHERE', isEnriched: true },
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

// Get company-specific provider
const getCompanyProvider = (companyName: string) => {
  const providerMap: Record<string, { id: string; name: string; bgColor: string; textColor: string; coverage: string[] }> = {
    'BIM BIRLESIK MAGAZALAR A.S.': {
      id: 'dtb',
      name: 'DTB',
      bgColor: 'bg-green-100',
      textColor: 'text-green-900',
      coverage: ['Company Identification', 'Facilities', 'Economic Activities']
    },
    'SAMSUNG SDS CO., LTD.': {
      id: 'ked',
      name: 'KED',
      bgColor: 'bg-purple-100',
      textColor: 'text-purple-900',
      coverage: ['Company Identification', 'Facilities', 'Economic Activities']
    },
    'BUTALI S.P.A.': {
      id: 'cerved',
      name: 'CERVED',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-900',
      coverage: ['Company Identification', 'Facilities', 'Economic Activities']
    },
    'RENAULT SAS': {
      id: 'ellisphere',
      name: 'Ellisphere',
      bgColor: 'bg-pink-100',
      textColor: 'text-pink-900',
      coverage: ['Company Identification', 'Facilities', 'Economic Activities']
    },
    'Etude Orlando S.à r.l.': {
      id: 'creditsafe',
      name: 'Creditsafe',
      bgColor: 'bg-yellow-100',
      textColor: 'text-yellow-900',
      coverage: ['Company Identification', 'Facilities', 'Economic Activities']
    }
  };

  return providerMap[companyName] || null;
};

export default function Dashboard({ 
  onSignOut, 
  onViewDataBlocks,
  onBackToCompanySelection,
  companyName, 
  companyLocation 
}: DashboardProps) {
  const [showProfileDialog, setShowProfileDialog] = useState(false);
  const [profileName, setProfileName] = useState('Admin');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = () => {
    // Save profile changes
    if (newPassword && newPassword !== confirmPassword) {
      alert('New passwords do not match!');
      return;
    }
    
    if (newPassword && newPassword.length < 6) {
      alert('Password must be at least 6 characters long!');
      return;
    }

    // In a real app, you would save to backend here
    setShowProfileDialog(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  // Get company-specific data
  const companyIdData = companyIdentificationDataMap[companyName] || [];
  const facilitiesData = facilitiesDataMap[companyName] || [];
  const economicActivitiesData = economicActivitiesDataMap[companyName] || [];

  // Calculate statistics
  let totalFields: number;
  let enrichedFields: number;
  let standardFields: number;

  // Company-specific statistics
  if (companyName === 'BRAEFORGE LIMITED') {
    totalFields = 0;
    standardFields = 0;
    enrichedFields = 313;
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
    totalFields = companyIdData.length + facilitiesData.length + economicActivitiesData.length;
    enrichedFields = [
      ...companyIdData.filter(f => f.isEnriched),
      ...facilitiesData.filter(f => f.isEnriched),
      ...economicActivitiesData.filter(f => f.isEnriched)
    ].length;
    standardFields = totalFields - enrichedFields;
  }

  // Calculate data blocks
  let totalDataBlocks: number;
  let standardBlocks: number;
  let enrichedBlocks: number;
  let newBlocks: number;
  
  if (companyName === 'BRAEFORGE LIMITED') {
    totalDataBlocks = 21;
    standardBlocks = 6;
    enrichedBlocks = 12;
    newBlocks = 3;
  } else {
    totalDataBlocks = 3; // Always 3: Company Identification, Facilities, Economic Activities
    enrichedBlocks = [
      companyIdData.some(f => f.isEnriched),
      facilitiesData.some(f => f.isEnriched),
      economicActivitiesData.some(f => f.isEnriched)
    ].filter(Boolean).length;
    standardBlocks = totalDataBlocks - enrichedBlocks;
    newBlocks = 0;
  }

  // Get provider info
  const provider = getCompanyProvider(companyName);

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <header className="border-b border-gray-700" style={{ background: 'linear-gradient(to right, #3E3D45, #202020)' }}>
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Navigation */}
            <div className="flex items-center gap-6">
              <svg width="151" height="41" viewBox="0 0 151 41" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-14 w-auto">
                <g clipPath="url(#clip0_17910_7215)">
                  <path d="M28.4638 0.843902C27.5497 -0.0677591 26.067 -0.0677591 25.1542 0.843902C23.5919 2.40655 19.7719 6.44758 15.2942 7.57534C10.853 8.83816 5.52331 7.24984 3.38982 6.67853C2.14078 6.34358 0.857977 7.08507 0.5258 8.33303C0.188222 9.58235 0.930893 10.8667 2.17859 11.2017C4.31343 11.773 9.72009 13.0628 12.9339 16.3772C16.2475 19.5917 17.5384 25.0036 18.1123 27.1389C18.4432 28.3869 19.73 29.1283 20.9763 28.7934C22.224 28.4584 22.9667 27.174 22.6318 25.926C22.0606 23.7894 20.4713 18.4612 21.7352 14.0191C22.8641 9.54183 26.9029 5.7169 28.4625 4.15694C29.378 3.24258 29.378 1.75961 28.4625 0.845254L28.4638 0.843902Z" fill="#FFFFFF"/>
                  <path d="M45.7663 20.1215H38.7446L37.9709 22.5972L38.4665 23.0928H39.7965V25.7225H32.4346V23.0928H33.5176L34.0739 22.5364L40.6324 4.00195H45.0249L51.8926 22.5985L52.4179 23.0942H53.5008V25.7238H45.056V23.0942H46.17L46.6345 22.5985L45.7689 20.1228L45.7663 20.1215ZM39.6723 17.1826H44.7144L42.0853 9.63265L39.6723 17.1826Z" fill="#FFFFFF"/>
                  <path d="M59.7485 11.9526V22.6899L60.3048 23.2464H63.3052V25.7221C63.3052 25.7221 61.3257 26.0313 59.1287 26.0313C56.4375 26.0313 55.0454 25.0414 55.0454 22.1943V11.9526H53.1279V9.38377H54.489L55.0454 8.82731L56.8089 4.99023H59.7472V9.38377H63.2121V11.9526H59.7472H59.7485Z" fill="#FFFFFF"/>
                  <path d="M70.9778 23.2461H72.7103V25.7217H63.832V23.2461H65.1931L65.7494 22.6896V12.5101L65.1931 11.9536H63.832V9.32394H68.7512C69.988 9.32394 70.1744 10.0358 70.1744 10.6854V11.5214H70.2676C70.701 10.9339 72.3403 9.01465 74.7844 9.01465C75.4028 9.01465 76.0212 9.10785 76.0212 9.10785V15.5746H73.1748V13.4082L72.6482 12.9126C71.6894 13.0989 70.8846 13.5001 70.4512 13.7486V22.691L70.9765 23.2474L70.9778 23.2461Z" fill="#FFFFFF"/>
                  <path d="M92.0143 25.722H87.1573C85.9204 25.722 85.734 25.0103 85.734 24.3606V23.7731H85.5787C85.0535 24.4538 83.506 26.0313 81.2483 26.0313C77.9076 26.0313 76.4844 23.9271 76.4844 21.2974C76.4844 18.11 78.6192 16.3461 81.991 16.3461H85.4559V15.0157C85.4559 13.2208 85.3627 11.9215 82.7026 11.9215C82.3002 11.9215 81.837 11.9526 81.3415 12.0147L80.8769 12.4793V14.5525H77.8765V10.0036C79.2687 9.60118 81.5264 9.01367 84.3108 9.01367C88.7344 9.01367 90.0955 11.3961 90.0955 14.2743V22.6899L90.6519 23.2464H92.013V25.722H92.0143ZM85.4559 21.6378V18.9771H83.2589C81.7736 18.9771 81.1241 19.5957 81.1241 20.772C81.1241 21.8863 81.6196 22.5359 83.0726 22.5359C84.0934 22.5359 84.99 21.9795 85.4545 21.6391L85.4559 21.6378Z" fill="#FFFFFF"/>
                  <path d="M104.605 25.722C103.368 25.722 103.181 25.0102 103.181 24.3606V23.7731H103.088C102.192 25.0102 100.737 26.0623 98.5713 26.0623C95.2617 26.0623 92.6934 23.2463 92.6934 17.7385C92.6934 12.2308 95.6938 9.0136 99.2519 9.0136C100.768 9.0136 102.036 9.75643 102.902 10.6222V6.32183L102.345 5.76538H100.984V3.13574H106.182C107.419 3.13574 107.605 3.84751 107.605 4.49716V22.6912L108.161 23.2477H109.522V25.7233H104.603L104.605 25.722ZM102.903 21.7917V13.3761C102.16 12.6954 101.326 12.355 100.397 12.355C98.5403 12.355 97.6126 13.9015 97.6126 17.6764C97.6126 21.4514 98.5403 22.5967 100.459 22.5967C101.109 22.5967 102.036 22.4116 102.903 21.7917Z" fill="#FFFFFF"/>
                  <path d="M115.402 9.32302C116.639 9.32302 116.825 10.0348 116.825 10.6844V22.69L117.351 23.2464H118.744V25.7221H110.206V23.2464H111.567L112.123 22.69V12.5104L111.567 11.954H110.206V9.32437H115.403L115.402 9.32302ZM114.196 2.66992C115.959 2.66992 116.825 3.62885 116.825 5.14559C116.825 6.66232 115.959 7.62126 114.196 7.62126C112.432 7.62126 111.567 6.66232 111.567 5.14559C111.567 3.62885 112.432 2.66992 114.196 2.66992Z" fill="#FFFFFF"/>
                  <path d="M133.375 9.32324C134.612 9.32324 134.799 10.035 134.799 10.6847V22.6902L135.355 23.2467H136.716V25.7224H131.797C130.56 25.7224 130.374 25.0106 130.374 24.3609V23.8045H130.28C129.693 24.4852 128.177 26.033 125.826 26.033C122.145 26.033 121.062 23.8045 121.062 21.0817V12.5107L120.505 11.9542H119.144V9.3246H124.342C125.579 9.3246 125.765 10.1296 125.765 10.8413V20.3402C125.765 21.2681 125.858 22.5376 127.651 22.5376C128.734 22.5376 129.6 22.0419 130.095 21.7016V12.512L129.539 11.9556H128.178V9.32595H133.375V9.32324Z" fill="#FFFFFF"/>
                  <path d="M143.211 26.0313C139.84 26.0313 137.736 25.3195 137.736 25.3195V20.7099H140.489V22.5359L141.014 23.0924C141.633 23.1856 142.313 23.2477 143.149 23.2477C144.82 23.2477 145.562 22.382 145.562 21.5149C145.562 20.4006 145.191 20.0292 142.624 19.3174C138.757 18.2342 137.767 16.3164 137.767 14.0568C137.767 11.1179 140.396 9.01367 144.635 9.01367C147.295 9.01367 149.492 9.53905 149.492 9.53905V14.0257H146.738V12.4172L146.213 11.9215C145.718 11.8283 145.161 11.7662 144.574 11.7662C143.057 11.7662 142.161 12.3848 142.161 13.3437C142.161 14.1486 142.377 14.7051 144.605 15.3547C148.533 16.5311 150.174 17.7062 150.174 20.5222C150.174 24.05 147.204 26.03 143.213 26.03L143.211 26.0313Z" fill="#FFFFFF"/>
                  <path d="M32.4373 38.1098H33.0208L33.1531 37.9855V32.9653L33.0208 32.841H32.4373V32.3818H33.9486L35.7693 35.6881L37.6074 32.3818H39.0566V32.841H38.4651L38.3408 32.9653V37.9855L38.4556 38.1098H39.0566V38.569H36.82V38.1098H37.4035L37.5359 37.9855V33.6892L35.9178 36.5444H35.3695L33.8136 33.7595V37.9842L33.9378 38.1084H34.5294V38.5676H32.4346V38.1084L32.4373 38.1098Z" fill="#FFFFFF"/>
                  <path d="M43.9616 38.5694H42.8568C42.5651 38.5694 42.4854 38.4195 42.4854 38.2155V37.9589H42.4584C42.2112 38.2506 41.7777 38.6572 41.0889 38.6572C40.1786 38.6572 39.7275 38.0561 39.7275 37.3228C39.7275 36.4395 40.3636 35.9614 41.1861 35.9614H42.4408V35.4576C42.4408 34.8471 42.299 34.3433 41.4603 34.3433C41.1861 34.3433 40.9214 34.4136 40.7093 34.4757L40.5851 34.5905V35.3239H40.0192V34.1394C40.3906 34.007 40.9471 33.8301 41.6804 33.8301C42.873 33.8301 43.2444 34.5108 43.2444 35.3333V37.994L43.3687 38.1358H43.9603V38.5694H43.9616ZM42.4408 37.4916V36.484H41.3887C40.8849 36.484 40.5405 36.688 40.5405 37.2971C40.5405 37.7482 40.6999 38.0399 41.363 38.0399C41.7426 38.0399 42.1234 37.8103 42.4408 37.4916Z" fill="#FFFFFF"/>
                  <path d="M44.332 38.5696V38.136H44.9155L45.0397 38.0037V34.5123L44.9155 34.38H44.332V33.9208H45.4287C45.7205 33.9208 45.8082 34.0707 45.8082 34.2746V34.5218H45.8258C46.0905 34.2301 46.5943 33.833 47.2669 33.833C48.2745 33.833 48.6283 34.4691 48.6283 35.2471V38.005L48.7607 38.1374H49.3441V38.5709H47.1697V38.1374H47.7004L47.8247 38.005V35.3713C47.8247 34.9121 47.7004 34.461 47.0643 34.461C46.6051 34.461 46.2242 34.6285 45.8447 35.0269V38.005L45.9771 38.1374H46.5079V38.5709H44.3334L44.332 38.5696Z" fill="#FFFFFF"/>
                  <path d="M54.0623 38.5694H52.9575C52.6657 38.5694 52.586 38.4195 52.586 38.2155V37.9589H52.559C52.3119 38.2506 51.8783 38.6572 51.1895 38.6572C50.2792 38.6572 49.8281 38.0561 49.8281 37.3228C49.8281 36.4395 50.4642 35.9614 51.2868 35.9614H52.5415V35.4576C52.5415 34.8471 52.3997 34.3433 51.5609 34.3433C51.2868 34.3433 51.022 34.4136 50.81 34.4757L50.6857 34.5905V35.3239H50.1198V34.1394C50.4912 34.007 51.0477 33.8301 51.7811 33.8301C52.9737 33.8301 53.3451 34.5108 53.3451 35.3333V37.994L53.4693 38.1358H54.0609V38.5694H54.0623ZM52.5415 37.4916V36.484H51.4893C50.9856 36.484 50.6412 36.688 50.6412 37.2971C50.6412 37.7482 50.8005 38.0399 51.4637 38.0399C51.8432 38.0399 52.2241 37.8103 52.5415 37.4916Z" fill="#FFFFFF"/>
                  <path d="M56.4125 36.829C56.1303 36.829 55.8561 36.7938 55.6265 36.7047C55.405 36.8114 55.2821 36.9613 55.2821 37.1382C55.2821 37.3679 55.4239 37.5097 55.8385 37.5097H57.2256C58.0657 37.5097 58.6667 37.8892 58.6667 38.605C58.6667 39.6301 57.6065 40.1609 56.3153 40.1609C55.1308 40.1609 54.415 39.8867 54.415 39.1709C54.415 38.6226 54.8121 38.3308 55.1484 38.1715C54.7945 38.0472 54.5744 37.773 54.5744 37.4205C54.5744 37.068 54.804 36.7398 55.2456 36.5183C54.8742 36.2712 54.6446 35.8822 54.6446 35.3257C54.6446 34.3006 55.4496 33.832 56.4125 33.832C56.6516 33.832 56.8812 33.8671 57.0933 33.9197H58.6573V34.379H57.8793L57.8617 34.3965C58.0738 34.6261 58.198 34.9354 58.198 35.3244C58.198 36.3414 57.3674 36.8276 56.4125 36.8276V36.829ZM55.6265 38.2349C55.459 38.3146 55.1308 38.5537 55.1308 39.0129C55.1308 39.4721 55.5022 39.7017 56.368 39.7017C57.2337 39.7017 57.9144 39.4545 57.9144 38.809C57.9144 38.42 57.6673 38.2349 57.0662 38.2349H55.6251H55.6265ZM56.4125 34.275C55.8291 34.275 55.405 34.6194 55.405 35.3271C55.405 36.0348 55.8291 36.3873 56.4125 36.3873C56.996 36.3873 57.4296 36.0429 57.4296 35.3271C57.4296 34.6113 56.996 34.275 56.4125 34.275Z" fill="#FFFFFF"/>
                  <path d="M60.362 33.9212C60.6442 33.9212 60.7239 34.0712 60.7239 34.2751V38.0055L60.8482 38.1379H61.4397V38.5714H59.2031V38.1379H59.7947L59.919 38.0055V34.5142L59.7947 34.3818H59.2031V33.9226H60.3606L60.362 33.9212ZM60.2377 32.1182C60.5564 32.1182 60.732 32.3032 60.732 32.5868C60.732 32.8705 60.5551 33.0636 60.2377 33.0636C59.9203 33.0636 59.742 32.8691 59.742 32.5868C59.742 32.3046 59.9095 32.1182 60.2377 32.1182Z" fill="#FFFFFF"/>
                  <path d="M61.8994 38.5696V38.136H62.4828L62.6071 38.0037V34.5123L62.4828 34.38H61.8994V33.9208H62.9961C63.2878 33.9208 63.3756 34.0707 63.3756 34.2746V34.5218H63.3931C63.6579 34.2301 64.1616 33.833 64.8342 33.833C65.8418 33.833 66.1957 34.4691 66.1957 35.2471V38.005L66.328 38.1374H66.9115V38.5709H64.737V38.1374H65.2678L65.392 38.005V35.3713C65.392 34.9121 65.2678 34.461 64.6316 34.461C64.1724 34.461 63.7916 34.6285 63.412 35.0269V38.005L63.5444 38.1374H64.0752V38.5709H61.9007L61.8994 38.5696Z" fill="#FFFFFF"/>
                  <path d="M69.2876 36.829C69.0053 36.829 68.7311 36.7938 68.5015 36.7047C68.28 36.8114 68.1571 36.9613 68.1571 37.1382C68.1571 37.3679 68.2989 37.5097 68.7136 37.5097H70.1007C70.9407 37.5097 71.5418 37.8892 71.5418 38.605C71.5418 39.6301 70.4815 40.1609 69.1903 40.1609C68.0059 40.1609 67.29 39.8867 67.29 39.1709C67.29 38.6226 67.6871 38.3308 68.0234 38.1715C67.6696 38.0472 67.4494 37.773 67.4494 37.4205C67.4494 37.068 67.679 36.7398 68.1207 36.5183C67.7492 36.2712 67.5196 35.8822 67.5196 35.3257C67.5196 34.3006 68.3246 33.832 69.2876 33.832C69.5266 33.832 69.7563 33.8671 69.9683 33.9197H71.5323V34.379H70.7543L70.7368 34.3965C70.9488 34.6261 71.0731 34.9354 71.0731 35.3244C71.0731 36.3414 70.2425 36.8276 69.2876 36.8276V36.829ZM68.5015 38.2349C68.3341 38.3146 68.0059 38.5537 68.0059 39.0129C68.0059 39.4721 68.3773 39.7017 69.243 39.7017C70.1088 39.7017 70.7895 39.4545 70.7895 38.809C70.7895 38.42 70.5423 38.2349 69.9413 38.2349H68.5002H68.5015ZM69.2876 34.275C68.7041 34.275 68.28 34.6194 68.28 35.3271C68.28 36.0348 68.7041 36.3873 69.2876 36.3873C69.8711 36.3873 70.3046 36.0429 70.3046 35.3271C70.3046 34.6113 69.8711 34.275 69.2876 34.275Z" fill="#FFFFFF"/>
                  <path d="M75.2169 38.1371H75.8976V38.5706H73.5732V38.1371H74.1566L74.2809 38.0047V34.5134L74.1566 34.381H73.5732V33.9218H74.6699C74.9616 33.9218 75.0494 34.0717 75.0494 34.2757V34.5499H75.0669C75.2439 34.3459 75.7477 33.834 76.4905 33.834C76.6323 33.834 76.7296 33.8516 76.8092 33.861V35.3197H76.3055V34.6566L76.1731 34.5323C75.6774 34.5674 75.2979 34.824 75.0859 35.0536V38.0061L75.2182 38.1384L75.2169 38.1371Z" fill="#FFFFFF"/>
                  <path d="M78.4606 33.9212C78.7429 33.9212 78.8226 34.0712 78.8226 34.2751V38.0055L78.9468 38.1379H79.5384V38.5714H77.3018V38.1379H77.8933L78.0176 38.0055V34.5142L77.8933 34.3818H77.3018V33.9226H78.4592L78.4606 33.9212ZM78.3363 32.1182C78.6551 32.1182 78.8307 32.3032 78.8307 32.5868C78.8307 32.8705 78.6537 33.0636 78.3363 33.0636C78.0189 33.0636 77.8407 32.8691 77.8407 32.5868C77.8407 32.3046 78.0081 32.1182 78.3363 32.1182Z" fill="#FFFFFF"/>
                  <path d="M81.5889 38.6587C80.6961 38.6587 80.1396 38.4642 80.1396 38.4642V37.3594H80.661V37.9604L80.7758 38.0847C80.9703 38.1198 81.2444 38.1549 81.624 38.1549C82.2425 38.1549 82.6491 37.8632 82.6491 37.3594C82.6491 36.9259 82.3925 36.7057 81.5618 36.5018C80.4665 36.2276 80.1748 35.7508 80.1748 35.1323C80.1748 34.3543 80.8204 33.833 81.9252 33.833C82.668 33.833 83.2244 33.9829 83.2244 33.9829V35.0782H82.7031V34.4867L82.5964 34.3894C82.437 34.3543 82.1899 34.3192 81.8887 34.3192C81.2607 34.3192 80.9081 34.6015 80.9081 35.0175C80.9081 35.397 81.0675 35.6279 81.8887 35.8305C82.9854 36.1047 83.4095 36.4937 83.4095 37.2C83.4095 38.1279 82.641 38.6587 81.5889 38.6587Z" fill="#FFFFFF"/>
                  <path d="M86.7857 35.8391L88.3065 38.0312L88.4389 38.1379H88.9157V38.5714H86.7506V38.1379H87.3071L87.3692 38.0582L86.1496 36.22H85.4608V38.0055L85.585 38.1379H86.1158V38.5714H83.9414V38.1379H84.5248L84.6572 38.0055V32.7016L84.5248 32.5774H83.9414V32.1182H85.0907C85.3825 32.1182 85.4621 32.2681 85.4621 32.4626V35.804H86.1509L87.4854 34.4345L87.4502 34.3818H86.937V33.9226H88.8198V34.3818H88.2714L88.1215 34.4885L86.7871 35.8405L86.7857 35.8391Z" fill="#FFFFFF"/>
                  <path d="M90.036 37.6768C90.3628 37.6768 90.5492 37.8713 90.5492 38.163C90.5492 38.3048 90.479 38.4277 90.4169 38.5344L89.851 39.6122C89.8415 39.6122 89.4795 39.4272 89.4795 39.4272L89.8334 38.764L89.7807 38.6141C89.6038 38.5168 89.5241 38.3669 89.5241 38.163C89.5241 37.8713 89.701 37.6768 90.0373 37.6768H90.036Z" fill="#FFFFFF"/>
                  <path d="M96.0281 36.4572H93.2256C93.2783 37.6322 93.8442 38.1279 94.7545 38.1279C95.2488 38.1279 95.6648 38.0037 95.9038 37.8983V38.3575C95.6027 38.525 95.161 38.6587 94.4979 38.6587C93.3134 38.6587 92.3936 37.951 92.3936 36.2992C92.3936 34.6474 93.2958 33.833 94.3831 33.833C95.3555 33.833 96.151 34.4961 96.151 35.7333V36.3438L96.0268 36.4586L96.0281 36.4572ZM93.2256 35.9359H95.3379V35.6793C95.3379 34.7514 94.9314 34.3354 94.3655 34.3354C93.7294 34.3354 93.2958 34.8567 93.2256 35.9359Z" fill="#FFFFFF"/>
                  <path d="M96.7705 38.5696V38.136H97.354L97.4782 38.0037V34.5123L97.354 34.38H96.7705V33.9208H97.8672C98.1589 33.9208 98.2467 34.0707 98.2467 34.2746V34.5218H98.2643C98.529 34.2301 99.0328 33.833 99.7054 33.833C100.713 33.833 101.067 34.4691 101.067 35.2471V38.005L101.2 38.1374H101.783V38.5709H99.6081V38.1374H100.139L100.264 38.005V35.3713C100.264 34.9121 100.139 34.461 99.5028 34.461C99.0436 34.461 98.6627 34.6285 98.2832 35.0269V38.005L98.4155 38.1374H98.9463V38.5709H96.7718L96.7705 38.5696Z" fill="#FFFFFF"/>
                  <path d="M106.501 38.5694H105.396C105.104 38.5694 105.025 38.4195 105.025 38.2155V37.9589H104.998C104.751 38.2506 104.317 38.6572 103.628 38.6572C102.718 38.6572 102.267 38.0561 102.267 37.3228C102.267 36.4395 102.903 35.9614 103.725 35.9614H104.98V35.4576C104.98 34.8471 104.838 34.3433 104 34.3433C103.725 34.3433 103.461 34.4136 103.249 34.4757L103.124 34.5905V35.3239H102.558V34.1394C102.93 34.007 103.486 33.8301 104.22 33.8301C105.412 33.8301 105.784 34.5108 105.784 35.3333V37.994L105.908 38.1358H106.5L106.501 38.5694ZM104.98 37.4916V36.484H103.928C103.424 36.484 103.08 36.688 103.08 37.2971C103.08 37.7482 103.239 38.0399 103.902 38.0399C104.282 38.0399 104.663 37.8103 104.98 37.4916Z" fill="#FFFFFF"/>
                  <path d="M107.914 32.1176C108.206 32.1176 108.286 32.2675 108.286 32.462V34.4946C108.542 34.1935 108.993 33.8315 109.558 33.8315C110.503 33.8315 111.281 34.5824 111.281 36.2086C111.281 37.8347 110.468 38.6572 109.363 38.6572C108.86 38.6572 108.515 38.4276 108.259 38.1886H108.241V38.2156C108.241 38.4195 108.153 38.5694 107.87 38.5694H106.765V38.1359H107.348L107.481 38.0035V32.6997L107.348 32.5754H106.765V32.1162H107.914V32.1176ZM108.286 35.0173V37.6078C108.48 37.8293 108.816 38.121 109.293 38.1291C109.991 38.1386 110.442 37.5281 110.442 36.2194C110.442 34.9822 110.053 34.4433 109.355 34.4433C108.966 34.4433 108.622 34.6378 108.286 35.0173Z" fill="#FFFFFF"/>
                  <path d="M112.994 32.1176C113.286 32.1176 113.366 32.2675 113.366 32.462V38.0035L113.49 38.1359H114.083V38.5694H111.856V38.1359H112.439L112.572 38.0035V32.6997L112.439 32.5754H111.856V32.1162H112.996L112.994 32.1176Z" fill="#FFFFFF"/>
                  <path d="M115.707 33.9212C115.989 33.9212 116.069 34.0712 116.069 34.2751V38.0055L116.193 38.1379H116.785V38.5714H114.548V38.1379H115.14L115.264 38.0055V34.5142L115.14 34.3818H114.548V33.9226H115.706L115.707 33.9212ZM115.583 32.1182C115.902 32.1182 116.077 32.3032 116.077 32.5868C116.077 32.8705 115.9 33.0636 115.583 33.0636C115.265 33.0636 115.087 32.8691 115.087 32.5868C115.087 32.3046 115.255 32.1182 115.583 32.1182Z" fill="#FFFFFF"/>
                  <path d="M117.245 38.5696V38.136H117.828L117.953 38.0037V34.5123L117.828 34.38H117.245V33.9208H118.342C118.633 33.9208 118.721 34.0707 118.721 34.2746V34.5218H118.739C119.003 34.2301 119.507 33.833 120.18 33.833C121.187 33.833 121.541 34.4691 121.541 35.2471V38.005L121.674 38.1374H122.257V38.5709H120.082V38.1374H120.613L120.738 38.005V35.3713C120.738 34.9121 120.613 34.461 119.977 34.461C119.518 34.461 119.137 34.6285 118.758 35.0269V38.005L118.89 38.1374H119.421V38.5709H117.246L117.245 38.5696Z" fill="#FFFFFF"/>
                  <path d="M124.634 36.829C124.352 36.829 124.077 36.7938 123.848 36.7047C123.626 36.8114 123.503 36.9613 123.503 37.1382C123.503 37.3679 123.645 37.5097 124.06 37.5097H125.447C126.287 37.5097 126.888 37.8892 126.888 38.605C126.888 39.6301 125.828 40.1609 124.537 40.1609C123.352 40.1609 122.636 39.8867 122.636 39.1709C122.636 38.6226 123.033 38.3308 123.37 38.1715C123.016 38.0472 122.796 37.773 122.796 37.4205C122.796 37.068 123.025 36.7398 123.467 36.5183C123.095 36.2712 122.866 35.8822 122.866 35.3257C122.866 34.3006 123.671 33.832 124.634 33.832C124.873 33.832 125.102 33.8671 125.315 33.9197H126.879V34.379H126.101L126.083 34.3965C126.295 34.6261 126.419 34.9354 126.419 35.3244C126.419 36.3414 125.589 36.8276 124.634 36.8276V36.829ZM123.848 38.2349C123.68 38.3146 123.352 38.5537 123.352 39.0129C123.352 39.4721 123.723 39.7017 124.589 39.7017C125.455 39.7017 126.136 39.4545 126.136 38.809C126.136 38.42 125.889 38.2349 125.287 38.2349H123.846H123.848ZM124.634 34.275C124.05 34.275 123.626 34.6194 123.626 35.3271C123.626 36.0348 124.05 36.3873 124.634 36.3873C125.217 36.3873 125.651 36.0429 125.651 35.3271C125.651 34.6113 125.217 34.275 124.634 34.275Z" fill="#FFFFFF"/>
                  <path d="M130.837 34.3797V38.0033L130.961 38.1357H132.058V38.5692C132.058 38.5692 131.175 38.657 130.829 38.657C130.308 38.657 130.033 38.4531 130.033 37.8791V34.3783H129.388V33.9366H129.909L130.033 33.8124L130.335 32.6455H130.838V33.9353H131.873V34.3769H130.838L130.837 34.3797Z" fill="#FFFFFF"/>
                  <path d="M134.062 38.1371H134.743V38.5706H132.418V38.1371H133.002L133.126 38.0047V34.5134L133.002 34.381H132.418V33.9218H133.515C133.807 33.9218 133.894 34.0717 133.894 34.2757V34.5499H133.912C134.089 34.3459 134.593 33.834 135.336 33.834C135.477 33.834 135.575 33.8516 135.654 33.861V35.3197H135.151V34.6566L135.018 34.5323C134.523 34.5674 134.143 34.824 133.931 35.0536V38.0061L134.063 38.1384L134.062 38.1371Z" fill="#FFFFFF"/>
                  <path d="M140.425 38.5694H139.32C139.029 38.5694 138.949 38.4195 138.949 38.2155V37.9589H138.922C138.675 38.2506 138.241 38.6572 137.552 38.6572C136.642 38.6572 136.191 38.0561 136.191 37.3228C136.191 36.4395 136.827 35.9614 137.65 35.9614H138.904V35.4576C138.904 34.8471 138.763 34.3433 137.924 34.3433C137.65 34.3433 137.385 34.4136 137.173 34.4757L137.049 34.5905V35.3239H136.483V34.1394C136.854 34.007 137.411 33.8301 138.144 33.8301C139.337 33.8301 139.708 34.5108 139.708 35.3333V37.994L139.832 38.1358H140.424L140.425 38.5694ZM138.904 37.4916V36.484H137.852C137.349 36.484 137.004 36.688 137.004 37.2971C137.004 37.7482 137.163 38.0399 137.827 38.0399C138.206 38.0399 138.587 37.8103 138.904 37.4916Z" fill="#FFFFFF"/>
                  <path d="M144.331 38.5694C144.04 38.5694 143.97 38.4195 143.97 38.2156V37.9684H143.952C143.705 38.2696 143.227 38.6572 142.643 38.6572C141.688 38.6572 140.91 37.9144 140.91 36.2977C140.91 34.681 141.715 33.8315 142.828 33.8315C143.297 33.8315 143.659 34.0165 143.915 34.211V32.6997L143.791 32.5754H143.198V32.1162H144.356C144.638 32.1162 144.718 32.2661 144.718 32.4606V38.0022L144.85 38.1345H145.434V38.5681H144.329L144.331 38.5694ZM143.915 37.4822V34.8215C143.712 34.6094 143.385 34.3704 142.925 34.3704C142.218 34.3704 141.759 34.9809 141.759 36.2883C141.759 37.5173 142.148 38.0468 142.846 38.0468C143.225 38.0468 143.571 37.8617 143.915 37.4808V37.4822Z" fill="#FFFFFF"/>
                  <path d="M149.615 36.4572H146.813C146.865 37.6322 147.431 38.1279 148.342 38.1279C148.836 38.1279 149.252 38.0037 149.491 37.8983V38.3575C149.19 38.525 148.748 38.6587 148.085 38.6587C146.901 38.6587 145.981 37.951 145.981 36.2992C145.981 34.6474 146.883 33.833 147.97 33.833C148.943 33.833 149.738 34.4961 149.738 35.7333V36.3438L149.614 36.4586L149.615 36.4572ZM146.813 35.9359H148.925V35.6793C148.925 34.7514 148.519 34.3354 147.953 34.3354C147.317 34.3354 146.883 34.8567 146.813 35.9359Z" fill="#FFFFFF"/>
                </g>
                <defs>
                  <clipPath id="clip0_17910_7215">
                    <rect width="151" height="41" fill="white"/>
                  </clipPath>
                </defs>
              </svg>
              
              <button 
                onClick={onBackToCompanySelection}
                className="text-white px-4 py-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                Companies
              </button>
              
              <button className="text-white px-4 py-2 rounded-lg bg-white/10">
                Dashboard
              </button>
            </div>

            {/* Right Section: Profile */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-3 hover:bg-white/10 rounded-lg px-3 py-2 transition-colors">
                  {profileImage ? (
                    <img 
                      src={profileImage} 
                      alt="Profile" 
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-white" />
                    </div>
                  )}
                  <span className="text-white">{profileName}</span>
                  <ChevronDown className="w-4 h-4 text-white" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={() => setShowProfileDialog(true)}>
                  <User className="w-4 h-4 mr-2" />
                  My Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onSignOut} className="text-red-600 focus:text-red-600">
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Company Header */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-gray-900 mb-1" style={{ fontSize: '32px', fontWeight: '700' }}>{companyName}</h1>
              <div className="flex items-center gap-4 text-gray-600" style={{ fontSize: '14px' }}>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{companyLocation}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-gray-600" style={{ fontSize: '13px' }}>Last Updated</p>
              <p className="text-gray-900" style={{ fontSize: '14px', fontWeight: '600' }}>Feb 28, 2025</p>
            </div>
          </div>
        </div>

        {/* New Data Available */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-green-600 rounded-full"></div>
              </div>
              <div>
                <h3 className="text-gray-900" style={{ fontSize: '16px', fontWeight: '600' }}>New Data Available</h3>
                <p className="text-gray-600" style={{ fontSize: '14px' }}>
                  We found enhanced credit report data with {enrichedFields} new enriched field{enrichedFields !== 1 ? 's' : ''} across {totalDataBlocks} data blocks
                </p>
              </div>
            </div>
            <Button
              onClick={onViewDataBlocks}
              className="bg-[#DC0028] hover:bg-[#b8001f] text-white rounded-lg px-6"
            >
              Enhance Report
            </Button>
          </div>
        </div>

        {/* Data Enrichment Summary & Data Blocks Available */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Data Enrichment Summary */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-gray-900 mb-4">Data Enrichment Summary</h2>
            
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <p className="text-gray-600 mb-2" style={{ fontSize: '14px' }}>Total Fields</p>
                <p className="text-gray-900" style={{ fontSize: '32px', fontWeight: '700' }}>
                  1613
                </p>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-4">
                <p className="text-gray-600 mb-2" style={{ fontSize: '14px' }}>Standard Fields</p>
                <p className="text-gray-900" style={{ fontSize: '32px', fontWeight: '700' }}>1271</p>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <p className="text-gray-600" style={{ fontSize: '14px' }}>Enriched Fields</p>
                </div>
                <p className="text-green-600" style={{ fontSize: '32px', fontWeight: '700' }}>
                  342
                </p>
              </div>
            </div>
          </div>

          {/* Data Blocks Available */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-gray-900 mb-4">Data Blocks Available</h2>
            
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <p className="text-gray-600 mb-2" style={{ fontSize: '14px' }}>Total Data Blocks</p>
                <p className="text-gray-900" style={{ fontSize: '32px', fontWeight: '700' }}>{totalDataBlocks}</p>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <p className="text-gray-600" style={{ fontSize: '14px' }}>Standard Blocks</p>
                </div>
                <p className="text-gray-900" style={{ fontSize: '32px', fontWeight: '700' }}>{standardBlocks}</p>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <p className="text-gray-600" style={{ fontSize: '14px' }}>Enriched Blocks</p>
                </div>
                <p className="text-green-600" style={{ fontSize: '32px', fontWeight: '700' }}>{enrichedBlocks}</p>
              </div>
              
              {newBlocks > 0 && (
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-violet-600 rounded-full"></div>
                    <p className="text-gray-600" style={{ fontSize: '14px' }}>New Blocks</p>
                  </div>
                  <p className="text-violet-600" style={{ fontSize: '32px', fontWeight: '700' }}>{newBlocks}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Data Provider Coverage */}
        {provider && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-gray-900 mb-4">Data Provider Coverage</h2>
            
            <div className="grid grid-cols-2 gap-6">
              {/* Provider Card */}
              <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-all">
                <div className={`${provider.bgColor} px-4 py-3`}>
                  <h3 className={`${provider.textColor}`} style={{ fontSize: '16px', fontWeight: '700' }}>{provider.name}</h3>
                </div>
                <div className="p-4">
                  <p className="text-gray-600 mb-3" style={{ fontSize: '13px' }}>
                    {provider.coverage.join(', ')}
                  </p>
                  <p className={provider.textColor} style={{ fontSize: '12px', fontWeight: '500' }}>Feb 28, 2025</p>
                </div>
              </div>

              {/* Coverage Details */}
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="text-gray-900 mb-3" style={{ fontSize: '14px', fontWeight: '600' }}>Data Block Coverage</h3>
                <ul className="space-y-2">
                  {provider.coverage.map((block, index) => (
                    <li key={index} className="flex items-center gap-2 text-gray-700" style={{ fontSize: '13px' }}>
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                      {block}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Profile Dialog */}
      <Dialog open={showProfileDialog} onOpenChange={setShowProfileDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>My Profile</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            {/* Profile Picture */}
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                {profileImage ? (
                  <img 
                    src={profileImage} 
                    alt="Profile" 
                    className="w-24 h-24 rounded-full object-cover border-4 border-gray-200"
                  />
                ) : (
                  <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center border-4 border-gray-200">
                    <User className="w-12 h-12 text-gray-600" />
                  </div>
                )}
                <label 
                  htmlFor="profile-upload" 
                  className="absolute bottom-0 right-0 w-8 h-8 bg-[#DC0028] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#b8001f] transition-colors"
                >
                  <Camera className="w-4 h-4 text-white" />
                  <input
                    id="profile-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleProfileImageChange}
                  />
                </label>
              </div>
              <p className="text-gray-600" style={{ fontSize: '13px' }}>Click the camera icon to change your profile picture</p>
            </div>

            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="profile-name">Name</Label>
              <Input
                id="profile-name"
                type="text"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                placeholder="Enter your name"
              />
            </div>

            {/* Password Change Section */}
            <div className="border-t border-gray-200 pt-4 space-y-4">
              <h3 className="text-gray-900" style={{ fontSize: '16px', fontWeight: '600' }}>Change Password</h3>
              
              {/* Current Password */}
              <div className="space-y-2">
                <Label htmlFor="current-password">Current Password</Label>
                <div className="relative">
                  <Input
                    id="current-password"
                    type={showCurrentPassword ? 'text' : 'password'}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter current password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showCurrentPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <div className="relative">
                  <Input
                    id="new-password"
                    type={showNewPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showNewPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm New Password</Label>
                <div className="relative">
                  <Input
                    id="confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => setShowProfileDialog(false)}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveProfile}
                className="flex-1 bg-[#DC0028] hover:bg-[#b8001f] text-white"
              >
                Save Changes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
