// < ======================================================
// < Imports
// < ======================================================

import { 
    FirestoreWrapper
} from "./modules/firestore-wrapper.js";

// < ======================================================
// < Declarations
// < ======================================================

/**
 * Application name used in `Firestore` document paths
 * @type {string}
 */
const APP_NAME = '2025-09-12T13-50';

/**
 * Firebase configuration object, abridged for this demo
 * 
 * @type {Object}
 * @property {string} apiKey - Firebase API key
 * @property {string} authDomain - Domain for Firebase Authentication
 * @property {string} projectId - Unique identifier for the Firebase project
 */
const firebaseConfig = {
    apiKey: "AIzaSyAx5VIksX5JeW2hk5FDf_8rhyBa6CibH84",
    authDomain: "mainframe-storage.firebaseapp.com",
    projectId: "mainframe-storage"
};

// < ======================================================
// < Element Queries
// < ======================================================

/** 
 * Record of queried elements from the DOM
 */
const queries = {

    /** @type {HTMLDivElement} */
    page: document.getElementById('page'),

    /** @type {HTMLDivElement} */
    login: document.getElementById('login-button'),

    /** @type {HTMLDivElement} */
    logout: document.getElementById('logout-button'),

}

// ~ ======================================================
// ~ Entry Point
// ~ ======================================================

// ? Run callback when all resources have loaded
window.addEventListener('load', async () => {

    // Create and initialise a `FirestoreWrapper` instance
    const wrapper = new FirestoreWrapper(APP_NAME, firebaseConfig);
    await wrapper.init();

    // Add listener for user authentication changes
    wrapper.onUserChange((user) => {
        if (user) {
            queries.login.classList.add('disabled');
            queries.logout.classList.remove('disabled');

        } else {
            queries.login.classList.remove('disabled');
            queries.logout.classList.add('disabled');
        }
    });

    // Add listener to the login button
    queries.login.addEventListener('click', async () => {
        const disabled = queries.login.classList.contains('disabled');
        if (disabled) return;
        await wrapper.login();
        await wrapper.write('test', { title: 'test', description: 'test' });
        const test = await wrapper.read('test');
        console.log(`Read and write result:`, test);
    });

    // Add listener to the logout button
    queries.logout.addEventListener('click', async () => {
        const disabled = queries.logout.classList.contains('disabled');
        if (disabled) return;
        await wrapper.logout();
    });

});