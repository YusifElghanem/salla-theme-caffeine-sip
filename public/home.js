/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/assets/js/home.js"
/*!*******************************!*\
  !*** ./src/assets/js/home.js ***!
  \*******************************/
() {

eval("{document.addEventListener('DOMContentLoaded', function () {\n  // Promo Slider Controller\n  document.querySelectorAll('[data-cs-slider]').forEach(function (slider) {\n    var _section$querySelecto, _section$querySelecto2;\n    var track = slider.querySelector('[data-cs-track]');\n    var slides = track ? track.children : [];\n    if (!track || slides.length <= 1) return;\n    var current = 0;\n    var goTo = function goTo(index) {\n      current = (index + slides.length) % slides.length;\n      track.style.transform = \"translateX(-\".concat(current * 100, \"%)\");\n    };\n    var section = slider.closest('section');\n    section === null || section === void 0 || (_section$querySelecto = section.querySelector('[data-cs-prev]')) === null || _section$querySelecto === void 0 || _section$querySelecto.addEventListener('click', function () {\n      return goTo(current - 1);\n    });\n    section === null || section === void 0 || (_section$querySelecto2 = section.querySelector('[data-cs-next]')) === null || _section$querySelecto2 === void 0 || _section$querySelecto2.addEventListener('click', function () {\n      return goTo(current + 1);\n    });\n    setInterval(function () {\n      return goTo(current + 1);\n    }, 6500);\n  });\n\n  // Dynamic Category Filter Tabs wired to <salla-products-list>\n  var tabsWrap = document.querySelector('[data-cs-cat-tabs]');\n  var productList = document.getElementById('cs-home-products');\n  if (tabsWrap && productList) {\n    tabsWrap.addEventListener('click', function (e) {\n      var btn = e.target.closest('button[data-cat-source]');\n      if (!btn) return;\n      tabsWrap.querySelectorAll('button').forEach(function (b) {\n        b.classList.remove('bg-brand-dark', 'text-white');\n        b.classList.add('text-brand-charcoal');\n      });\n      btn.classList.add('bg-brand-dark', 'text-white');\n      btn.classList.remove('text-brand-charcoal');\n      productList.setAttribute('source', btn.dataset.catSource || 'latest');\n      if (btn.dataset.catValue) {\n        productList.setAttribute('source-value', btn.dataset.catValue);\n      } else {\n        productList.removeAttribute('source-value');\n      }\n      if (typeof productList.reload === 'function') {\n        productList.reload();\n      }\n    });\n  }\n});\n\n//# sourceURL=webpack://salla-theme-caffeine-sip/./src/assets/js/home.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/assets/js/home.js"]();
/******/ 	
/******/ })()
;