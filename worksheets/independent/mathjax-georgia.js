// Makes function names (sin, cos, cosec, arcsec, ln, lim ...), question marks
// and words inside equations use the page's text font (Georgia), so that
// \sin in an equation matches "sin" in the text.
//
// Load it straight after the sheet's own window.MathJax = {...} script and
// before tex-svg.js. It adds to that config rather than replacing it.
//
// How it works: after MathJax has parsed each equation, every multi-letter
// upright name (however it was written: \sin, \operatorname{cosec},
// \mathrm{arccot}) and every "?" is told to use the inherited font. MathJax
// keeps treating them as operators, so spacing (sin^2 x), limits under lim
// and shrinking inside small fractions all stay as normal. Single letters
// such as the d in \mathrm{d}x are left alone.
(function () {
	function georgiaNames(math) {
		if (!math.root) return;
		const names = [];
		math.root.walkTree((node) => {
			if (!node.isKind('mi') && !node.isKind('mo')) return;
			const text = node.getText();
			const variant = node.attributes.get('mathvariant');
			if (text === '?' || (text.length > 1 && /^[A-Za-z]+$/.test(text) && (variant == null || variant === 'normal'))) {
				names.push(node);
			}
		});
		for (const node of names) node.attributes.set('fontfamily', 'inherit');
	}

	const config = (window.MathJax = window.MathJax || {});
	config.svg = config.svg || {};
	config.svg.mtextInheritFont = true;
	config.options = config.options || {};
	config.options.renderActions = config.options.renderActions || {};
	// 25: just after MathJax compiles each equation (compile is 20), before it is drawn.
	config.options.renderActions.georgiaNames = [
		25,
		(doc) => {
			for (const math of doc.math) georgiaNames(math);
		},
		(math) => georgiaNames(math)
	];
})();
