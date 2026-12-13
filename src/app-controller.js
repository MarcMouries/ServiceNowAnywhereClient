// src/app-controller.js
import { Model } from "./app-model";
import { dataService } from "./DataService";
import { MockDataSource } from "./datasource/mockDataSource";
import { NowDataSource } from "./datasource/NowDataSource";
import { LOG_STYLE } from "./LogStyles";
import {
  EVENT_AUTH_FAILED,
  EVENT_SYS_AUTHENTICATED_USER,
  EVENT_SYS_FETCHED_USER_APPS,
  EVENT_SYS_FETCHED_USER_TABLES,
  EVENT_USER_CLICKED_ON_APP,
  EVENT_USER_CLICKED_ON_TABLE,
  EVENT_RECORD_LIST_UPDATED,
  EVENT_USER_CLICKED_RECORD_ROW,
  EVENT_USER_CLICKED_NEW_RECORD_BUTTON,
} from "./EventTypes";
import { EventEmitter } from "./EventEmitter";

const model = new Model();

const isMock = false;

if (isMock) {
  dataService.setDataSource(new MockDataSource());
} else {
  dataService.setDataSource(new NowDataSource());
}

console.log("Data source = ", dataService.dataSource.constructor.name);

export async function initializeApp() {
  console.log("%c① ① Initializing App", LOG_STYLE);
  const user = JSON.parse(localStorage.getItem("user"));
  if (user && user.sys_id) {
    model.setUser(user);

    console.log("%cApp controller: Found user in localStorage, emitting authenticated event", LOG_STYLE);
    // Ensure the rest of the auth flow runs (fetchUserApps -> emit EVENT_SYS_FETCHED_USER_APPS)
    EventEmitter.emit(EVENT_SYS_AUTHENTICATED_USER, user);

  } else {
    console.error("%c User sys_id not found. Make sure the user is logged in.", LOG_STYLE);
  }
}

EventEmitter.on(EVENT_SYS_AUTHENTICATED_USER, async (user) => {
  console.log(`%c③ User successfully authenticated: ${JSON.stringify(user)}`, LOG_STYLE);
  const userAppsList = await dataService.fetchUserApps(user.sys_id);
  const appNames = userAppsList.map((app) => app.appName);
  console.log(`%c⑥ Controller: Apps fetched for user: ${user.name} = ${appNames.join(", ")}`, LOG_STYLE);
  model.setUserAppsList(userAppsList);
  EventEmitter.emit(EVENT_SYS_FETCHED_USER_APPS, { appList: userAppsList });


  // Redirect to workspace.html
  console.log(`%c⑦ Current location ${window.location.href}`, LOG_STYLE);

  if (window.location.pathname == "/") {
    console.log(`%c⑦ Redirect to workspace.html`, LOG_STYLE);
    window.location.href = "./workspace.html";
  }
});

EventEmitter.on(EVENT_AUTH_FAILED, (message) => {
  document.getElementById("error-msg").textContent = message;
});

EventEmitter.on(EVENT_USER_CLICKED_ON_APP, async (payload) => {
  console.log(`%c⑧ App controller: Handling app selection: ${payload.appName}`, LOG_STYLE);
  const tableList = await dataService.fetchTablesForApp(payload.appScope);
  model.setUserTablesList(payload.appScope, tableList);
  EventEmitter.emit(EVENT_SYS_FETCHED_USER_TABLES, { appName: payload.appName, tableList });
});

EventEmitter.on(EVENT_USER_CLICKED_ON_TABLE, async (payload) => {
  console.log(`%c⑧ App controller: Handling Table Selection: ${payload.tableName}`, LOG_STYLE);
  const recordsList = await dataService.fetchRecordsForTable(payload.tableName);
  model.setUserTableRecordList(payload.tableName, recordsList);
  EventEmitter.emit(EVENT_RECORD_LIST_UPDATED, { tableName: payload.tableName, recordsList });
});

EventEmitter.on(EVENT_USER_CLICKED_NEW_RECORD_BUTTON, (appName) => {
  console.log(`%c⑧ App controller: Handling USER_CLICKED_NEW_RECORD_BUTTON: ${appName}`, "color: white; background: darkblue;");
});

EventEmitter.on(EVENT_USER_CLICKED_RECORD_ROW, ({ appName, rowIndex }) => {
  console.log(`%c⑧ App controller: Handling USER_CLICKED_RECORD_ROW: ${appName}, Row Index: ${rowIndex}`, "color: white; background: darkblue;");
});

 EventEmitter.on(EVENT_SYS_FETCHED_USER_APPS, (payload) => {
   console.log(`On EVENT_SYS_FETCHED_USER_APPS payload #1 START = `, payload);
   model.setUserAppsList(payload.appList);
   console.log(`On EVENT_SYS_FETCHED_USER_APPS payload #1 STOP  = `, payload);
 });

EventEmitter.on(EVENT_SYS_FETCHED_USER_TABLES, (payload) => {
  model.setUserTablesList(payload.appName, payload.tableList);
});
