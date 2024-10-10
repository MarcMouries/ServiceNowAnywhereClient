// src/EventTypes.ts
export const EVENT_AUTH_FAILED            = 'EVENT_AUTH_FAILED';

export const EVENT_SYS_AUTHENTICATED_USER = 'EVENT_SYS_AUTHENTICATED_USER'; // user is authenticated
export const EVENT_SYS_FETCHED_USER_APPS  = 'EVENT_SYS_FETCHED_USER_APPS_'; // upon authentication, we fetch the list of apps the user has access to
export const EVENT_USER_CLICKED_ON_APP    = 'EVENT_USER_CLICKED_ON_APP';    // user clicks on an app
export const EVENT_SYS_FETCHED_USER_TABLES= 'EVENT_SYS_FETCHED_USER_TABLES';// we fetch the list of tables for the selected app
export const EVENT_USER_CLICKED_ON_TABLE  = 'EVENT_USER_CLICKED_ON_TABLE';  // user clicks on a table
export const EVENT_SYS_FETCHED_RECORDS    = 'EVENT_SYS_FETCHED_RECORDS';    // we fetch the list of records for the selected table
export const EVENT_RECORD_LIST_UPDATED    = 'EVENT_RECORD_LIST_UPDATED';    // the list of records has been updated

export const EVENT_USER_CLICKED_NEW_RECORD_BUTTON    = 'EVENT_USER_CLICKED_NEW_RECORD_BUTTON';
export const EVENT_USER_CLICKED_RECORD_ROW= 'EVENT_USER_CLICKED_RECORD_ROW';

