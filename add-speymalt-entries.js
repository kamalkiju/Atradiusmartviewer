/**
 * Script to duplicate all BRAEFORGE LIMITED data maps to SPEYMALT WHISKY DISTRIBUTORS LIMITED
 * 
 * Data maps to duplicate in CompanyDataBlocks.tsx:
 * 1. facilityAddressGroupsMap
 * 2. identificationNumberGroupsMap
 * 3. legalFormGroupsMap  
 * 4. registrationDataGroupsMap
 * 5. annualAccountsGroupsMap
 * 6. nextAccountsDueDateGroupsMap
 * 7. additionalDataGroupsMap
 * 8. otherNamesGroupsMap
 * 9. addressGroupsMap
 * 10. scoreGroupsMap
 * 11. historicScoreGroupsMap
 * 12. scoreAdditionalDataGroupsMap
 * 13. paymentExperienceTopFieldsMap
 * 14. paymentExperienceGroupsMap
 * 15. industryClassificationGroupsMap
 * 16. otherRelevantAssetsDataMap
 * 17. shareCapitalGroupsMap
 * 18. banksDataMap
 * 19. parentCompanyDataMap
 * 20. groupDataMap
 * 21. employeesDataMap
 * 22. historicEmployeesDataMap
 * 23. bankruptciesDataMap
 * 24. bankruptciesAsCreditorDataMap
 * 25. mortgagesDataMap
 * 26. mortgageDetailsDataMap
 * 27. boardCompositionDataMap
 * 28. shareholdersDataMap
 * 29. shareholdersGroupsMap
 */

const dataMapsToDuplicate = [
  'facilityAddressGroupsMap',
  'identificationNumberGroupsMap',
  'legalFormGroupsMap',
  'registrationDataGroupsMap',
  'annualAccountsGroupsMap',
  'nextAccountsDueDateGroupsMap',
  'additionalDataGroupsMap',
  'otherNamesGroupsMap',
  'addressGroupsMap',
  'scoreGroupsMap',
  'historicScoreGroupsMap',
  'scoreAdditionalDataGroupsMap',
  'paymentExperienceTopFieldsMap',
  'paymentExperienceGroupsMap',
  'industryClassificationGroupsMap',
  'otherRelevantAssetsDataMap',
  'shareCapitalGroupsMap',
  'banksDataMap',
  'parentCompanyDataMap',
  'groupDataMap',
  'employeesDataMap',
  'historicEmployeesDataMap',
  'bankruptciesDataMap',
  'bankruptciesAsCreditorDataMap',
  'mortgagesDataMap',
  'mortgageDetailsDataMap',
  'boardCompositionDataMap',
  'shareholdersDataMap',
  'shareholdersGroupsMap'
];

console.log('Data maps to duplicate:', dataMapsToDuplicate.join('\n'));
console.log('\nTotal:', dataMapsToDuplicate.length);
