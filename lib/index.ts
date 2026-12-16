/**
 * SPDX-FileCopyrightText: 2019 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * @param app app ID, e.g. "mail"
 * @param key name of the property
 * @param fallback optional parameter to use as default value
 * @throws {Error} if the key can't be found
 */
export function loadState<T>(app: string, key: string, fallback?: T): T {
	const states = window._nc_initial_state
	if (states?.hasState && states.getState) {
		// Nextcloud 36 and later provide all initial states through `window._nc_initial_state`
		if (states.hasState(app, key)) {
			return states.getState(app, key) as T
		}
	} else {
		const selector = `#initial-state-${app}-${key}`
		window._nc_initial_state ??= new Map<string, unknown>()
		if (window._nc_initial_state.has(selector)) {
			return window._nc_initial_state.get(selector) as T
		}

		const elem = document.querySelector<HTMLInputElement>(selector)
		if (elem !== null) {
			try {
				const parsedValue = JSON.parse(atob(elem.value))
				window._nc_initial_state.set(selector, parsedValue)
				return parsedValue
			} catch (error) {
				console.error('[@nextcloud/initial-state] Could not parse initial state', { key, app, error })

				if (fallback !== undefined) {
					return fallback
				}
				throw new Error(`Could not parse initial state ${key} of ${app}`, { cause: error })
			}
		}
	}

	if (fallback !== undefined) {
		return fallback
	}
	throw new Error(`Could not find initial state ${key} of ${app}`)
}
