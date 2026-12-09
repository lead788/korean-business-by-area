'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	searchBusinessesByRegion: { path: "/rest/biz_search_region", method: "POST" },
	searchNearbyBusinesses: { path: "/rest/biz_search_nearby", method: "POST" },
	searchBusinessesByScale: { path: "/rest/biz_search_scale", method: "POST" },
};

/** 지역별 사업자 검색 */
function searchBusinessesByRegion(input, options) {
	return request(OPS.searchBusinessesByRegion, input, options);
}

/** 위치 반경 기반 사업자 검색 */
function searchNearbyBusinesses(input, options) {
	return request(OPS.searchNearbyBusinesses, input, options);
}

/** 근로자수·기업 규모별 검색 */
function searchBusinessesByScale(input, options) {
	return request(OPS.searchBusinessesByScale, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		searchBusinessesByRegion: bind(searchBusinessesByRegion),
		searchNearbyBusinesses: bind(searchNearbyBusinesses),
		searchBusinessesByScale: bind(searchBusinessesByScale),
	};
}

module.exports = searchBusinessesByRegion;
module.exports.default = searchBusinessesByRegion;
Object.assign(module.exports, { searchBusinessesByRegion, searchNearbyBusinesses, searchBusinessesByScale, createClient, ApickError });
