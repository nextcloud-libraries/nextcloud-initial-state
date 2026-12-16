/**
 * SPDX-FileCopyrightText: 2025 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

declare interface Window {
	_nc_initial_state?: Map<string, unknown> & {
		/** Provided by Nextcloud 36 and later */
		hasState?(app: string, key: string): boolean
		/** Provided by Nextcloud 36 and later */
		getState?(app: string, key: string): unknown
	}
}
