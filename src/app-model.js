// src/app-model.js
import { EventEmitter } from './EventEmitter';

export class Model {
  constructor() {
    this.user = null;
    this.userAppsList = [];          // contains the list of apps the user has access to
    this.userTablesList = [];        // contains the list of tables from a specific app the user has access to
    this.userTableRecordList = {};   // contains the list of records for a specific table
  }

  // Set and get user information
  setUser(user) {
    this.user = user;
  }

  getUser() {
    return this.user;
  }

  // Set and get the list of apps the user has access to
  setUserAppsList(userAppsList) {
    this.userAppsList = userAppsList;
  }

  // Set and get the list of tables from a specific app the user has access to
  setUserTablesList(appName, tableList) {
    this.userTablesList = { appName, tables: tableList };
  }

  // Set and get the list of records for a specific table
  setUserTableRecordList(tableName, recordsList) {
    this.userTableRecordList[tableName] = recordsList;
  }

  getUserAppsList() {
    return this.userAppsList;
  }
  getUserTablesList() {
    return this.userTablesList;
  }
  getUserTableRecordList(tableName) {
    return this.userTableRecordList[tableName] || [];
  }
}

export default new Model();
