# Notes

Color palette: <https://coolors.co/6c79bd-edeffa-6573ba-8590c9-e5e9fe>

palette! <https://coolors.co/f2f4f6-0374c2-096baf-1b6598-575757>

Application Flow:

1. User is presented a login screen
2. User enters credentials
3. App queries ServiceNow to check the credentials
4. If authenticated, app presents the workspace screen to the user
5. App fetches the list of applications records for the user and presents them in the workspace
6. When the user clicks on one of the application names on the left sideBarigation, the app fetches the list of records and presents them in the content table of the workspace

## TODO

1. show records in the content view

add a My work

## ServiceNow

<https://marco.service-now.com/now/appenginestudio/my-apps>

<https://marco.service-now.com/api/x_omni_server/useraccessservice/user-apps-access?username=Jon.Off>

<https://marco.service-now.com/api/x_omni_server/useraccessservice/user-app-tables-access?username=Jon.Off&app_scope=x_omni_demo_inspct>

## MVC Pattern in the Application

### Model-View-Controller (MVC) Overview

The MVC pattern separates an application into three main components, each with distinct responsibilities:

- **Model (M)**: Manages the application's data and business logic.
- **View (V)**: Manages the user interface and user interactions.
- **Controller (C)**: Acts as an intermediary between the model and the view, managing the flow of data.

### Component Responsibilities

#### Model (M)

- **Responsibility**: The model manages the application's data and business logic. It stores and retrieves data and should not directly interact with the view or emit events for UI updates.
- **Interaction**: The model is updated by the controller based on user interactions or data changes. The model does not directly emit events to the view.

#### View (V)

- **Responsibility**: The view manages the user interface and displays data to the user. It listens for user interactions (e.g., clicks) and emits events to the controller to inform it of these interactions.
- **Interaction**: The view receives data and updates from the controller and updates the UI accordingly. It should emit events to the controller when the user interacts with the UI.

#### Controller (C)

- **Responsibility**: The controller acts as an intermediary between the model and the view. It listens for events from the view, updates the model accordingly, and then updates the view based on changes in the model.
- **Interaction**: The controller emits events to the view after the model has been updated. It handles the flow of data and ensures that the view is updated in response to changes in the model.

### Event Handling and Emission

### 1. `EVENT_SYS_AUTHENTICATED_USER`

- **Emitted by**: Login process when the user is successfully authenticated.
- **Handled by**: The controller to fetch the list of apps the user has access to and update the model.

````javascript
// In login.js (Login Component)
function handleLoginSuccess(user) {
    EventEmitter.emit(EVENT_SYS_AUTHENTICATED_USER, user);
}



# Make sure to install cargo edit
cargo install cargo-edit




2.  **Update**:

    ```bash
    cargo update
    cargo upgrade
    bun update
    ```

cargo update: This will update the Cargo.lock file with the latest versions that are compatible with the constraints in your Cargo.toml. // Upgrade dependencies in your Cargo.toml to their latest versions.


cargo upgrade: ???
bun update: updates the node_modules directory and package-lock.json for minor and patch releases.


After updating dependencies, it’s a good idea to clean and rebuild the project to ensure everything works correctly with the updated versions:

```bash
cargo clean
cargo build
bun update  // npm run build
```
