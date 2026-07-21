/**
 * @typedef {'Low' | 'Medium' | 'High'} Priority
 */

/**
 * @typedef {Object} Survey
 * @property {string} id
 * @property {string} siteName
 * @property {string} clientName
 * @property {string} description
 * @property {Priority} priority
 * @property {string} date - ISO string
 * @property {string|null} photoUri
 * @property {string|null} photoCapturedAt
 * @property {string|null} contactName
 * @property {string|null} contactNumber
 * @property {number|null} latitude
 * @property {number|null} longitude
 * @property {number|null} accuracy
 * @property {string} notes
 * @property {string} createdAt
 * @property {'draft' | 'submitted'} status
 */

export const Priorities = ['Low', 'Medium', 'High'];
