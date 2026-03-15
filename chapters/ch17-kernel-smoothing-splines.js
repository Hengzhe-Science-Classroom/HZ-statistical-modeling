window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch17',
    number: 17,
    title: 'Kernel Smoothing & Splines',
    subtitle: 'Flexible Curve Fitting Without Parametric Assumptions',
    sections: [
        // ===== SECTION 1: Nonparametric Regression Motivation =====
        {
            id: 'ch17-sec01',
            title: 'Nonparametric Regression Motivation',
            content: `
                <h2>Nonparametric Regression Motivation</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Chapter Overview</div>
                    <div class="env-body">
                        <p>Parametric regression models (linear, polynomial, GLMs) assume a specific functional form for the relationship between predictors and response. When the true relationship is unknown or complex, these assumptions can lead to substantial bias. In this chapter we develop <strong>nonparametric regression</strong> methods that let the data determine the shape of the fitted curve, subject only to smoothness constraints.</p>
                        <p>We cover kernel smoothing (density estimation and regression), local polynomial methods, bandwidth selection, spline bases, smoothing splines, and the connection to penalized likelihood. These tools form the backbone of modern flexible modeling, including generalized additive models (Chapter 18).</p>
                    </div>
                </div>

                <h3>The Limitations of Parametric Models</h3>

                <p>Consider the regression problem of estimating \\(m(x) = E[Y \\mid X = x]\\) from data \\((X_1, Y_1), \\ldots, (X_n, Y_n)\\). A parametric approach assumes \\(m(x) = f(x; \\beta)\\) for some known function \\(f\\) indexed by a finite-dimensional parameter \\(\\beta\\). For example, linear regression posits \\(m(x) = \\beta_0 + \\beta_1 x\\), while polynomial regression uses \\(m(x) = \\sum_{j=0}^p \\beta_j x^j\\).</p>

                <p>These models are powerful when the assumed form is approximately correct: they are easy to fit, yield interpretable parameters, and enjoy well-understood inferential properties. However, misspecification of the functional form introduces <strong>model bias</strong> that cannot be reduced by collecting more data.</p>

                <div class="env-block example">
                    <div class="env-title">Example 17.1 (Misleading Parametric Fit)</div>
                    <div class="env-body">
                        <p>Suppose the true regression function is \\(m(x) = \\sin(2\\pi x)\\) for \\(x \\in [0, 1]\\). A linear fit \\(\\hat{m}(x) = \\hat{\\beta}_0 + \\hat{\\beta}_1 x\\) would be essentially flat (the best linear approximation to a full sine cycle), yielding large bias at every point. A cubic polynomial would capture some curvature but would still miss the oscillatory structure. No polynomial of fixed degree can adapt to the local features of \\(m\\).</p>
                    </div>
                </div>

                <h3>The Nonparametric Alternative</h3>

                <p>Nonparametric regression relaxes the assumption of a specific functional form. Instead, we assume only that \\(m\\) belongs to some broad class of smooth functions, such as the class of functions with square-integrable second derivatives:</p>
                \\[
                \\mathcal{F} = \\left\\{ m : \\int [m''(x)]^2 \\, dx < \\infty \\right\\}.
                \\]

                <div class="env-block definition">
                    <div class="env-title">Definition 17.1 (Nonparametric Regression Model)</div>
                    <div class="env-body">
                        <p>The nonparametric regression model is</p>
                        \\[
                        Y_i = m(X_i) + \\varepsilon_i, \\quad i = 1, \\ldots, n,
                        \\]
                        <p>where \\(m: \\mathbb{R} \\to \\mathbb{R}\\) is an unknown smooth function and \\(\\varepsilon_i\\) are independent errors with \\(E[\\varepsilon_i] = 0\\) and \\(\\text{Var}(\\varepsilon_i) = \\sigma^2\\). No parametric form is assumed for \\(m\\).</p>
                    </div>
                </div>

                <h3>Key Ideas and Trade-offs</h3>

                <p>Nonparametric methods estimate \\(m(x)\\) by using observations <em>near</em> \\(x\\). The central tension is the <strong>bias-variance trade-off</strong>:</p>
                <ul>
                    <li><strong>Averaging over more data</strong> (larger neighborhood) reduces variance but increases bias, because distant points may have different conditional means.</li>
                    <li><strong>Averaging over fewer data</strong> (smaller neighborhood) reduces bias but increases variance due to limited local sample size.</li>
                </ul>

                <p>This trade-off is governed by a <strong>smoothing parameter</strong> (bandwidth for kernel methods, number of knots for splines, or penalty parameter for smoothing splines). Choosing this parameter well is essential for good performance.</p>

                <div class="env-block remark">
                    <div class="env-title">Remark 17.1 (Curse of Dimensionality)</div>
                    <div class="env-body">
                        <p>Nonparametric methods work best in low dimensions. In \\(d\\) dimensions, to maintain a fixed level of local accuracy, the neighborhood must contain a fraction of data that grows exponentially with \\(d\\). This is the <em>curse of dimensionality</em>: for \\(d > 3\\) or so, fully nonparametric methods struggle without structural assumptions such as additivity (GAMs, Chapter 18) or sparsity (Chapter 20).</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition: Local Averaging</div>
                    <div class="env-body">
                        <p>The simplest nonparametric estimator is the <strong>regressogram</strong>: partition the \\(x\\)-axis into bins and estimate \\(m(x)\\) by the average \\(Y\\) in the bin containing \\(x\\). This is a local average, but it is discontinuous at bin boundaries. Kernel smoothing replaces hard bin boundaries with soft, weighted averages, producing smooth estimates. Splines take a different approach, constructing piecewise polynomial fits that are constrained to join smoothly at knot points.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Explain why increasing the degree of a polynomial regression model does not solve the problem of model misspecification in general. What can go wrong with high-degree polynomials, even if the true function is smooth?',
                    hint: 'Think about what happens at the boundaries of the data and about Runge\'s phenomenon.',
                    solution: 'High-degree polynomials can exhibit severe oscillations, especially near the boundaries of the data (Runge\'s phenomenon). A polynomial of degree \\(p\\) has \\(p+1\\) parameters, and as \\(p\\) increases, the model becomes increasingly flexible but also unstable: small changes in the data can cause large changes in the fitted curve. Moreover, polynomials are global: changing the fit in one region affects the entire curve. Unlike local methods such as kernel smoothing or splines, polynomials lack the ability to adapt differently in different parts of the domain. Increasing \\(p\\) trades bias for variance globally rather than locally, and for large \\(p\\) the variance dominates, leading to poor prediction, particularly in extrapolation.'
                },
                {
                    question: 'Consider the nonparametric regression model \\(Y_i = m(X_i) + \\varepsilon_i\\). Suppose you estimate \\(m(x_0)\\) by the sample mean of all \\(Y_i\\) such that \\(|X_i - x_0| \\leq h\\), for some bandwidth \\(h > 0\\). (a) Write the estimator formally. (b) Derive its conditional bias and variance given \\(X_1, \\ldots, X_n\\), assuming \\(m\\) is twice differentiable and the \\(X_i\\) are uniformly distributed on \\([0,1]\\).',
                    hint: 'Let \\(n_h = \\#\\{i : |X_i - x_0| \\leq h\\}\\). For the bias, use a Taylor expansion of \\(m(X_i)\\) around \\(x_0\\).',
                    solution: '(a) The local average estimator is \\[\\hat{m}(x_0) = \\frac{1}{n_h} \\sum_{i: |X_i - x_0| \\leq h} Y_i,\\] where \\(n_h = \\#\\{i : |X_i - x_0| \\leq h\\}\\). (b) Substituting \\(Y_i = m(X_i) + \\varepsilon_i\\), the conditional bias is \\[E[\\hat{m}(x_0) \\mid \\mathbf{X}] - m(x_0) = \\frac{1}{n_h} \\sum_{i: |X_i - x_0| \\leq h} [m(X_i) - m(x_0)].\\] By Taylor expansion, \\(m(X_i) \\approx m(x_0) + m\'(x_0)(X_i - x_0) + \\frac{1}{2}m\'\'(x_0)(X_i - x_0)^2\\). The linear terms cancel by symmetry (approximately), leaving bias \\(\\approx \\frac{1}{2}m\'\'(x_0) \\cdot \\frac{1}{n_h}\\sum_{i}(X_i - x_0)^2 \\approx \\frac{1}{2}m\'\'(x_0) \\cdot \\frac{h^2}{3}\\). The conditional variance is \\(\\text{Var}[\\hat{m}(x_0) \\mid \\mathbf{X}] = \\sigma^2 / n_h\\). Since \\(X_i \\sim \\text{Uniform}(0,1)\\), we have \\(E[n_h] \\approx 2nh\\), so the variance is approximately \\(\\sigma^2/(2nh)\\). This shows the trade-off: as \\(h\\) increases, bias grows as \\(O(h^2)\\) but variance decreases as \\(O(1/(nh))\\).'
                }
            ]
        },

        // ===== SECTION 2: Kernel Smoothing: Density and Regression =====
        {
            id: 'ch17-sec02',
            title: 'Kernel Smoothing: Density and Regression',
            content: `
                <h2>Kernel Smoothing: Density and Regression</h2>

                <h3>Kernel Density Estimation</h3>

                <p>Before addressing regression, we review kernel density estimation, which motivates the kernel regression estimator. Given i.i.d. observations \\(X_1, \\ldots, X_n\\) from a density \\(f\\), the kernel density estimator (KDE) is:</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 17.2 (Kernel Density Estimator)</div>
                    <div class="env-body">
                        \\[
                        \\hat{f}_h(x) = \\frac{1}{nh} \\sum_{i=1}^n K\\!\\left(\\frac{x - X_i}{h}\\right),
                        \\]
                        <p>where \\(K\\) is a <strong>kernel function</strong> satisfying \\(\\int K(u)\\,du = 1\\), and \\(h > 0\\) is the <strong>bandwidth</strong>.</p>
                    </div>
                </div>

                <p>Common kernel choices include:</p>
                <ul>
                    <li><strong>Gaussian:</strong> \\(K(u) = \\frac{1}{\\sqrt{2\\pi}} e^{-u^2/2}\\)</li>
                    <li><strong>Epanechnikov:</strong> \\(K(u) = \\frac{3}{4}(1 - u^2) \\cdot \\mathbf{1}_{|u| \\leq 1}\\) (optimal in the MISE sense)</li>
                    <li><strong>Uniform (box):</strong> \\(K(u) = \\frac{1}{2} \\cdot \\mathbf{1}_{|u| \\leq 1}\\)</li>
                    <li><strong>Tricube:</strong> \\(K(u) = \\frac{70}{81}(1 - |u|^3)^3 \\cdot \\mathbf{1}_{|u| \\leq 1}\\)</li>
                </ul>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 17.1 (MISE of KDE)</div>
                    <div class="env-body">
                        <p>Under regularity conditions, the mean integrated squared error of \\(\\hat{f}_h\\) is</p>
                        \\[
                        \\text{MISE}(h) = \\int E\\left[(\\hat{f}_h(x) - f(x))^2\\right] dx = \\frac{R(K)}{nh} + \\frac{h^4 \\mu_2(K)^2 R(f'')}{4} + o\\!\\left(\\frac{1}{nh} + h^4\\right),
                        \\]
                        <p>where \\(R(g) = \\int g^2\\), \\(\\mu_2(K) = \\int u^2 K(u)\\,du\\), and \\(R(f'') = \\int [f''(x)]^2\\,dx\\).</p>
                    </div>
                </div>

                <h3>Nadaraya-Watson Kernel Regression</h3>

                <p>Kernel ideas extend naturally to regression. The <strong>Nadaraya-Watson estimator</strong> estimates \\(m(x) = E[Y \\mid X = x]\\) as a locally weighted average:</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 17.3 (Nadaraya-Watson Estimator)</div>
                    <div class="env-body">
                        \\[
                        \\hat{m}_h(x) = \\frac{\\sum_{i=1}^n K_h(x - X_i) \\, Y_i}{\\sum_{i=1}^n K_h(x - X_i)},
                        \\]
                        <p>where \\(K_h(u) = h^{-1}K(u/h)\\). Equivalently, \\(\\hat{m}_h(x) = \\sum_{i=1}^n w_i(x) Y_i\\) with weights \\(w_i(x) = K_h(x - X_i) / \\sum_j K_h(x - X_j)\\).</p>
                    </div>
                </div>

                <div class="env-block proposition">
                    <div class="env-title">Proposition 17.1 (Bias and Variance of NW Estimator)</div>
                    <div class="env-body">
                        <p>Under standard regularity conditions with \\(f(x) > 0\\), the conditional bias and variance of the Nadaraya-Watson estimator at a point \\(x\\) are approximately:</p>
                        \\[
                        \\text{Bias}[\\hat{m}_h(x)] \\approx \\frac{h^2 \\mu_2(K)}{2} \\left[ m''(x) + \\frac{2 m'(x) f'(x)}{f(x)} \\right],
                        \\]
                        \\[
                        \\text{Var}[\\hat{m}_h(x)] \\approx \\frac{\\sigma^2 R(K)}{n h f(x)}.
                        \\]
                    </div>
                </div>

                <p>Notice the design-dependent bias term \\(2m'(x)f'(x)/f(x)\\). This is a known deficiency of the Nadaraya-Watson estimator: at design points where the density \\(f(x)\\) has a steep gradient, the estimator is biased even when \\(m\\) is linear. Local polynomial methods (Section 3) address this problem.</p>

                <div class="env-block example">
                    <div class="env-title">Example 17.2 (Effect of Bandwidth)</div>
                    <div class="env-body">
                        <p>Consider data generated from \\(Y = \\sin(2\\pi X) + \\varepsilon\\) with \\(X \\sim \\text{Uniform}(0,1)\\) and \\(\\varepsilon \\sim N(0, 0.3^2)\\). With a very small bandwidth (\\(h = 0.02\\)), the NW estimator is wiggly and interpolates the noise. With a very large bandwidth (\\(h = 0.5\\)), it is nearly flat. An intermediate bandwidth (\\(h \\approx 0.08\\)) balances bias and variance, producing a smooth curve that tracks the true sine function. The visualization below demonstrates this trade-off interactively.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch17-nadaraya-watson',
                    title: 'Nadaraya-Watson Kernel Regression',
                    description: 'Adjust the bandwidth to see how it controls the bias-variance trade-off in kernel regression. Small bandwidth leads to a wiggly estimate (high variance, low bias); large bandwidth leads to a flat estimate (low variance, high bias).',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 500, originX: 40, originY: 360
                        });

                        // Generate synthetic data: Y = sin(2*pi*X) + noise
                        var rng = function(seed) {
                            var s = seed;
                            return function() {
                                s = (s * 9301 + 49297) % 233280;
                                return s / 233280;
                            };
                        };
                        var rand = rng(42);
                        var n = 80;
                        var dataX = [];
                        var dataY = [];
                        for (var i = 0; i < n; i++) {
                            var xi = rand();
                            var noise = 0;
                            // Box-Muller for normal noise
                            var u1 = rand();
                            var u2 = rand();
                            noise = Math.sqrt(-2 * Math.log(u1 + 0.0001)) * Math.cos(2 * Math.PI * u2) * 0.3;
                            var yi = Math.sin(2 * Math.PI * xi) + noise;
                            dataX.push(xi);
                            dataY.push(yi);
                        }

                        var bandwidth = 0.08;

                        // Gaussian kernel
                        function gaussKernel(u) {
                            return Math.exp(-0.5 * u * u) / Math.sqrt(2 * Math.PI);
                        }

                        // Nadaraya-Watson estimator
                        function nwEstimate(x, h) {
                            var num = 0, den = 0;
                            for (var i = 0; i < n; i++) {
                                var w = gaussKernel((x - dataX[i]) / h);
                                num += w * dataY[i];
                                den += w;
                            }
                            return den > 1e-10 ? num / den : 0;
                        }

                        function draw() {
                            viz.clear();

                            // Manual axes since scale is unusual
                            var ctx = viz.ctx;

                            // Draw background grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            // Vertical grid lines at x = 0, 0.2, 0.4, 0.6, 0.8, 1.0
                            for (var gx = 0; gx <= 1.0; gx += 0.2) {
                                var sx = 40 + gx * 500;
                                ctx.beginPath(); ctx.moveTo(sx, 20); ctx.lineTo(sx, 360); ctx.stroke();
                            }
                            // Horizontal grid at y values
                            for (var gy = -1; gy <= 1.5; gy += 0.5) {
                                var sy = 360 - (gy + 1.2) * 140;
                                ctx.beginPath(); ctx.moveTo(40, sy); ctx.lineTo(540, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            // x-axis at y=0
                            var yZero = 360 - (0 + 1.2) * 140;
                            ctx.beginPath(); ctx.moveTo(40, yZero); ctx.lineTo(540, yZero); ctx.stroke();
                            // y-axis
                            ctx.beginPath(); ctx.moveTo(40, 20); ctx.lineTo(40, 360); ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px monospace';
                            ctx.textAlign = 'center';
                            for (var lx = 0; lx <= 1.0; lx += 0.2) {
                                ctx.fillText(lx.toFixed(1), 40 + lx * 500, 375);
                            }
                            ctx.textAlign = 'right';
                            for (var ly = -1; ly <= 1.5; ly += 0.5) {
                                var sly = 360 - (ly + 1.2) * 140;
                                ctx.fillText(ly.toFixed(1), 36, sly + 4);
                            }

                            // x-axis label
                            ctx.textAlign = 'center';
                            ctx.font = '12px monospace';
                            ctx.fillText('x', 290, 395);

                            // Plot true function
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            for (var px = 0; px <= 500; px += 2) {
                                var xv = px / 500;
                                var yv = Math.sin(2 * Math.PI * xv);
                                var screenX = 40 + px;
                                var screenY = 360 - (yv + 1.2) * 140;
                                if (px === 0) ctx.moveTo(screenX, screenY);
                                else ctx.lineTo(screenX, screenY);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Plot NW estimate
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var px2 = 0; px2 <= 500; px2 += 2) {
                                var xv2 = px2 / 500;
                                var yv2 = nwEstimate(xv2, bandwidth);
                                var screenX2 = 40 + px2;
                                var screenY2 = 360 - (yv2 + 1.2) * 140;
                                if (px2 === 0) ctx.moveTo(screenX2, screenY2);
                                else ctx.lineTo(screenX2, screenY2);
                            }
                            ctx.stroke();

                            // Plot data points
                            for (var di = 0; di < n; di++) {
                                var dsx = 40 + dataX[di] * 500;
                                var dsy = 360 - (dataY[di] + 1.2) * 140;
                                ctx.beginPath();
                                ctx.arc(dsx, dsy, 3, 0, 2 * Math.PI);
                                ctx.fillStyle = viz.colors.blue;
                                ctx.globalAlpha = 0.6;
                                ctx.fill();
                                ctx.globalAlpha = 1.0;
                            }

                            // Legend
                            ctx.font = '11px monospace';
                            ctx.textAlign = 'left';

                            ctx.setLineDash([6, 4]);
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(380, 30); ctx.lineTo(410, 30); ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('True m(x)', 415, 34);

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath(); ctx.moveTo(380, 48); ctx.lineTo(410, 48); ctx.stroke();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('NW estimate', 415, 52);

                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath(); ctx.arc(395, 66, 3, 0, 2 * Math.PI); ctx.fill();
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('Data', 415, 70);

                            // Bandwidth display
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px monospace';
                            ctx.textAlign = 'left';
                            ctx.fillText('h = ' + bandwidth.toFixed(3), 50, 35);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Bandwidth h', 0.01, 0.30, bandwidth, 0.005, function(val) {
                            bandwidth = val;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the Nadaraya-Watson estimator can be derived as the solution to a weighted least squares problem: \\(\\hat{m}_h(x) = \\arg\\min_\\theta \\sum_{i=1}^n K_h(x - X_i)(Y_i - \\theta)^2\\).',
                    hint: 'Take the derivative with respect to \\(\\theta\\), set it to zero, and solve.',
                    solution: 'Differentiating the objective \\(Q(\\theta) = \\sum_{i=1}^n K_h(x - X_i)(Y_i - \\theta)^2\\) with respect to \\(\\theta\\): \\[\\frac{dQ}{d\\theta} = -2 \\sum_{i=1}^n K_h(x - X_i)(Y_i - \\theta) = 0.\\] Solving: \\(\\sum_i K_h(x - X_i) Y_i = \\theta \\sum_i K_h(x - X_i)\\), hence \\[\\theta = \\frac{\\sum_{i=1}^n K_h(x - X_i) Y_i}{\\sum_{i=1}^n K_h(x - X_i)} = \\hat{m}_h(x).\\] This is exactly the Nadaraya-Watson estimator. The interpretation is clear: we fit a local constant by weighted least squares, where observations closer to \\(x\\) receive higher weight.'
                },
                {
                    question: 'Suppose we use the Epanechnikov kernel \\(K(u) = \\frac{3}{4}(1-u^2)\\mathbf{1}_{|u|\\leq 1}\\). Compute \\(\\mu_2(K) = \\int u^2 K(u)\\,du\\) and \\(R(K) = \\int K(u)^2\\,du\\). Then use Theorem 17.1 to find the asymptotically optimal bandwidth \\(h^*\\) for kernel density estimation in terms of \\(n\\) and \\(R(f\'\')\\).',
                    hint: 'For \\(h^*\\), minimize the MISE approximation by differentiating with respect to \\(h\\).',
                    solution: 'First, \\(\\mu_2(K) = \\int_{-1}^{1} u^2 \\cdot \\frac{3}{4}(1 - u^2)\\,du = \\frac{3}{4}\\left[\\frac{u^3}{3} - \\frac{u^5}{5}\\right]_{-1}^{1} = \\frac{3}{4} \\cdot \\frac{4}{15} = \\frac{1}{5}\\). Next, \\(R(K) = \\int_{-1}^{1} \\left[\\frac{3}{4}(1 - u^2)\\right]^2 du = \\frac{9}{16}\\int_{-1}^{1}(1 - 2u^2 + u^4)\\,du = \\frac{9}{16} \\cdot \\frac{16}{15} = \\frac{3}{5}\\). The MISE approximation is \\(\\text{MISE}(h) \\approx \\frac{3/(5)}{nh} + \\frac{h^4 (1/5)^2 R(f\'\')}{4} = \\frac{3}{5nh} + \\frac{h^4 R(f\'\')}{100}\\). Differentiating and setting to zero: \\(-\\frac{3}{5nh^2} + \\frac{h^3 R(f\'\')}{25} = 0\\), giving \\(h^5 = \\frac{15}{nR(f\'\')}\\), so \\(h^* = \\left(\\frac{15}{nR(f\'\')}\\right)^{1/5}\\). This shows the optimal bandwidth decreases as \\(n^{-1/5}\\), yielding MISE of order \\(n^{-4/5}\\).'
                }
            ]
        },

        // ===== SECTION 3: Local Polynomial Methods =====
        {
            id: 'ch17-sec03',
            title: 'Local Polynomial Methods',
            content: `
                <h2>Local Polynomial Methods</h2>

                <p>The Nadaraya-Watson estimator fits a <em>local constant</em> at each point \\(x\\). A natural generalization is to fit a local polynomial of degree \\(p\\), yielding the class of <strong>local polynomial estimators</strong>. The most important case, \\(p = 1\\), is the <strong>local linear estimator</strong>, which corrects the design-adaptive bias of NW.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 17.4 (Local Polynomial Estimator)</div>
                    <div class="env-body">
                        <p>The local polynomial estimator of degree \\(p\\) at the point \\(x\\) is \\(\\hat{m}(x) = \\hat{\\beta}_0\\), where \\((\\hat{\\beta}_0, \\ldots, \\hat{\\beta}_p)\\) solve</p>
                        \\[
                        \\min_{\\beta_0, \\ldots, \\beta_p} \\sum_{i=1}^n K_h(x - X_i) \\left[ Y_i - \\sum_{j=0}^p \\beta_j (X_i - x)^j \\right]^2.
                        \\]
                        <p>As a byproduct, \\(\\hat{\\beta}_j = \\hat{m}^{(j)}(x)/j!\\), providing estimates of the derivatives of \\(m\\).</p>
                    </div>
                </div>

                <h3>The Local Linear Estimator</h3>

                <p>For \\(p = 1\\), the local linear fit at \\(x\\) solves</p>
                \\[
                \\min_{\\beta_0, \\beta_1} \\sum_{i=1}^n K_h(x - X_i) [Y_i - \\beta_0 - \\beta_1(X_i - x)]^2.
                \\]

                <p>Defining weighted moments \\(s_j(x) = \\sum_{i=1}^n K_h(x - X_i)(X_i - x)^j\\), the solution is:</p>
                \\[
                \\hat{m}_{\\text{LL}}(x) = \\frac{\\sum_{i=1}^n [s_2(x) - (X_i - x)s_1(x)] K_h(x - X_i) Y_i}{\\sum_{i=1}^n [s_2(x) - (X_i - x)s_1(x)] K_h(x - X_i)}.
                \\]

                <div class="env-block theorem">
                    <div class="env-title">Theorem 17.2 (Properties of Local Linear Estimator)</div>
                    <div class="env-body">
                        <p>The local linear estimator has the following advantages over the Nadaraya-Watson estimator:</p>
                        <ol>
                            <li><strong>Reduced bias:</strong> The conditional bias is \\(\\text{Bias}[\\hat{m}_{\\text{LL}}(x)] \\approx \\frac{h^2}{2} \\mu_2(K) m''(x)\\), which does not depend on \\(f'(x)\\).</li>
                            <li><strong>Adaptation at boundaries:</strong> Unlike NW, the local linear estimator automatically adapts at the boundaries of the support, avoiding the boundary bias problem.</li>
                            <li><strong>100% asymptotic efficiency:</strong> The local linear estimator achieves the minimax optimal rate for estimating functions in Sobolev classes.</li>
                        </ol>
                        <p>The variance remains \\(\\text{Var}[\\hat{m}_{\\text{LL}}(x)] \\approx \\sigma^2 R(K) / [nhf(x)]\\), the same as NW.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof sketch</div>
                    <div class="env-body">
                        <p>The key insight is that the local linear estimator reproduces linear functions exactly: if \\(m(x) = a + bx\\), then \\(\\hat{m}_{\\text{LL}}(x) = a + bx\\) for all \\(x\\). This means the bias depends only on the curvature \\(m''(x)\\) and not on the interaction between \\(m'(x)\\) and \\(f'(x)\\). Formally, one can show that the effective weights \\(w_i^{\\text{LL}}(x)\\) satisfy \\(\\sum_i w_i^{\\text{LL}}(x) = 1\\) and \\(\\sum_i w_i^{\\text{LL}}(x)(X_i - x) = 0\\), ensuring that linear terms in the Taylor expansion of \\(m\\) around \\(x\\) contribute zero bias. The boundary adaptation follows from the fact that these moment conditions hold even when \\(x\\) is near the boundary, where the kernel is asymmetric.</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <h3>Higher-Order Local Polynomials</h3>

                <p>Local polynomials of degree \\(p\\) reproduce polynomials of degree \\(\\leq p\\) exactly, so their bias depends on \\(m^{(p+1)}\\). However, the variance increases with \\(p\\), so there is a trade-off. In practice:</p>
                <ul>
                    <li>Use \\(p = 1\\) (local linear) for estimating \\(m(x)\\) itself.</li>
                    <li>Use \\(p = 3\\) (local cubic) for estimating \\(m'(x)\\) or \\(m''(x)\\).</li>
                    <li>Odd \\(p\\) is generally preferred over even \\(p\\) for interior points due to simpler bias expressions.</li>
                </ul>

                <div class="env-block remark">
                    <div class="env-title">Remark 17.2 (Matrix Formulation)</div>
                    <div class="env-body">
                        <p>The local polynomial estimator can be written in matrix form. Let \\(\\mathbf{X}_x\\) be the \\(n \\times (p+1)\\) design matrix with rows \\([1, (X_i - x), \\ldots, (X_i - x)^p]\\), and let \\(\\mathbf{W}_x = \\text{diag}(K_h(x - X_1), \\ldots, K_h(x - X_n))\\). Then</p>
                        \\[
                        \\hat{\\boldsymbol{\\beta}}(x) = (\\mathbf{X}_x^\\top \\mathbf{W}_x \\mathbf{X}_x)^{-1} \\mathbf{X}_x^\\top \\mathbf{W}_x \\mathbf{Y},
                        \\]
                        <p>and \\(\\hat{m}(x) = \\mathbf{e}_1^\\top \\hat{\\boldsymbol{\\beta}}(x)\\), where \\(\\mathbf{e}_1 = (1, 0, \\ldots, 0)^\\top\\).</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Show that the Nadaraya-Watson estimator is a special case of the local polynomial estimator with \\(p = 0\\). Then explain intuitively why the bias of NW depends on \\(f\'(x)\\) but the bias of the local linear estimator does not.',
                    hint: 'For \\(p = 0\\), the optimization reduces to a single parameter \\(\\beta_0\\). For the intuition about bias, think about what happens when the design density is asymmetric around \\(x\\).',
                    solution: 'For \\(p = 0\\), the local polynomial optimization is \\(\\min_{\\beta_0} \\sum_i K_h(x - X_i)(Y_i - \\beta_0)^2\\). Setting the derivative to zero gives \\(\\beta_0 = \\sum_i K_h(x - X_i) Y_i / \\sum_i K_h(x - X_i)\\), which is the Nadaraya-Watson estimator. For the bias intuition: when the design density \\(f\\) has a gradient at \\(x\\), there are more data points on one side of \\(x\\) than the other. The NW estimator (local constant) averages \\(Y_i\\) with weights determined only by distance \\(|X_i - x|\\), so the asymmetry in data density pulls the estimate toward the side with more data. If \\(m\\) has a nonzero slope, this asymmetry biases the estimate. The local linear estimator corrects this by fitting a line rather than a constant; the slope absorbs the linear trend, so the remaining bias depends only on curvature \\(m\'\'(x)\\), not on the interaction of \\(m\'(x)\\) and \\(f\'(x)\\).'
                },
                {
                    question: 'Consider the boundary of the support, say \\(x = 0\\) with data on \\([0, 1]\\). The kernel \\(K_h(0 - X_i)\\) only sees data to the right. (a) Explain qualitatively why the NW estimator has \\(O(h)\\) bias at the boundary, rather than the \\(O(h^2)\\) bias at interior points. (b) Show that the local linear estimator maintains \\(O(h^2)\\) bias even at the boundary.',
                    hint: 'At the boundary, the kernel is truncated on one side. For NW, the first moment of the kernel weights, \\(\\sum_i w_i(x)(X_i - x)\\), is no longer zero.',
                    solution: '(a) At an interior point, the kernel is symmetric, so the weighted average of \\((X_i - x)\\) is approximately zero, and the leading bias term comes from the quadratic part of the Taylor expansion, giving \\(O(h^2)\\). At the boundary \\(x = 0\\), the kernel is truncated: only data with \\(X_i \\geq 0\\) contribute. The weighted average of \\((X_i - x)\\) is no longer zero; it is \\(O(h)\\). Multiplied by \\(m\'(x)\\), this gives an \\(O(h)\\) bias term. (b) The local linear estimator satisfies \\(\\sum_i w_i^{\\text{LL}}(x)(X_i - x) = 0\\) by construction (this is one of the normal equations of the weighted least squares). This condition holds regardless of whether the kernel is symmetric or truncated at the boundary. Therefore, the linear bias term vanishes, and the leading bias remains \\(O(h^2)\\) from the quadratic term in the Taylor expansion, even at the boundary.'
                }
            ]
        },

        // ===== SECTION 4: Choosing Bandwidth =====
        {
            id: 'ch17-sec04',
            title: 'Choosing Bandwidth',
            content: `
                <h2>Choosing Bandwidth</h2>

                <p>The bandwidth \\(h\\) is the single most important choice in kernel smoothing. Too small, and the estimate is noisy; too large, and it misses important features. We now discuss principled methods for choosing \\(h\\).</p>

                <h3>Mean Squared Error Decomposition</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 17.5 (MSE and MISE)</div>
                    <div class="env-body">
                        <p>The pointwise <strong>mean squared error</strong> of the estimator \\(\\hat{m}_h(x)\\) is</p>
                        \\[
                        \\text{MSE}(x; h) = E[(\\hat{m}_h(x) - m(x))^2] = \\text{Bias}^2(x; h) + \\text{Var}(x; h).
                        \\]
                        <p>The <strong>mean integrated squared error</strong> is \\(\\text{MISE}(h) = \\int \\text{MSE}(x; h) \\, dx\\).</p>
                    </div>
                </div>

                <p>From the bias-variance expressions for the local linear estimator:</p>
                \\[
                \\text{MSE}(x; h) \\approx \\underbrace{\\frac{h^4 \\mu_2(K)^2 [m''(x)]^2}{4}}_{\\text{Bias}^2} + \\underbrace{\\frac{\\sigma^2 R(K)}{nhf(x)}}_{\\text{Variance}}.
                \\]

                <p>The bias-squared term increases as \\(h^4\\) while the variance term decreases as \\(1/(nh)\\). The optimal bandwidth minimizes the sum.</p>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 17.3 (Optimal Bandwidth for Local Linear Regression)</div>
                    <div class="env-body">
                        <p>The MISE-optimal bandwidth for the local linear estimator with a symmetric kernel \\(K\\) is</p>
                        \\[
                        h^* = \\left( \\frac{\\sigma^2 R(K)}{n \\mu_2(K)^2 \\int [m''(x)]^2 f(x)^{-1} \\, dx} \\right)^{1/5} \\cdot C_K,
                        \\]
                        <p>where \\(C_K\\) is a constant depending on the kernel. This gives \\(h^* = O(n^{-1/5})\\) and \\(\\text{MISE}^* = O(n^{-4/5})\\).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 17.3 (The \\(n^{-4/5}\\) Rate)</div>
                    <div class="env-body">
                        <p>The optimal MISE rate \\(n^{-4/5}\\) is slower than the parametric rate \\(n^{-1}\\). This is the price of nonparametric flexibility. For \\(d\\)-dimensional kernel regression, the rate becomes \\(n^{-4/(4+d)}\\), illustrating the curse of dimensionality.</p>
                    </div>
                </div>

                <h3>Practical Bandwidth Selection</h3>

                <p>The optimal \\(h^*\\) depends on unknowns (\\(m''\\), \\(\\sigma^2\\), \\(f\\)). Practical methods include:</p>

                <h4>Cross-Validation</h4>
                <p><strong>Leave-one-out cross-validation</strong> (LOOCV) selects \\(h\\) to minimize</p>
                \\[
                \\text{CV}(h) = \\frac{1}{n} \\sum_{i=1}^n (Y_i - \\hat{m}_{h, -i}(X_i))^2,
                \\]
                <p>where \\(\\hat{m}_{h, -i}(X_i)\\) is the estimator computed without observation \\(i\\). For linear smoothers (including NW and local linear), this can be computed efficiently:</p>
                \\[
                \\text{CV}(h) = \\frac{1}{n} \\sum_{i=1}^n \\left( \\frac{Y_i - \\hat{m}_h(X_i)}{1 - S_{ii}} \\right)^2,
                \\]
                <p>where \\(S_{ii}\\) is the \\(i\\)-th diagonal element of the smoother matrix \\(\\mathbf{S}\\) (the "hat matrix" analogue).</p>

                <h4>Generalized Cross-Validation (GCV)</h4>
                <p>GCV replaces the individual \\(S_{ii}\\) with their average \\(\\text{tr}(\\mathbf{S})/n\\):</p>
                \\[
                \\text{GCV}(h) = \\frac{n^{-1} \\sum_i (Y_i - \\hat{m}_h(X_i))^2}{(1 - \\text{tr}(\\mathbf{S})/n)^2}.
                \\]

                <h4>Plug-in Methods</h4>
                <p>Plug-in methods estimate \\(m''\\) and \\(\\sigma^2\\) from the data (using a pilot bandwidth) and substitute into the formula for \\(h^*\\). The Sheather-Jones method for density estimation is a well-known example. These methods have faster convergence rates for bandwidth selection than cross-validation (\\(n^{-5/14}\\) vs. \\(n^{-1/10}\\) for bandwidth error), but require more assumptions.</p>

                <div class="env-block example">
                    <div class="env-title">Example 17.3 (CV Bandwidth Selection)</div>
                    <div class="env-body">
                        <p>In practice, one evaluates \\(\\text{CV}(h)\\) over a grid of bandwidth values and selects the minimizer. A logarithmic grid is recommended since the optimal bandwidth can vary over orders of magnitude. Typical grids span from \\(h_{\\min} = c/n^{2/5}\\) to \\(h_{\\max} = c \\cdot \\text{range}(X)\\) with 50 to 100 grid points.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch17-mse-decomposition',
                    title: 'MSE Decomposition: Bias-Variance Trade-off',
                    description: 'The MSE of a kernel regression estimator decomposes into bias-squared and variance. Drag the slider to see how bandwidth affects each component. The optimal bandwidth minimizes their sum.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 1, originX: 60, originY: 340
                        });

                        // Parameters for illustration
                        var mpp = 2.0;   // |m''(x)|^2 curvature
                        var sigma2 = 0.25; // noise variance
                        var nObs = 100;
                        var muK = 1.0 / 5.0; // mu_2 for Epanechnikov
                        var RK = 3.0 / 5.0;  // R(K) for Epanechnikov
                        var fx = 1.0;         // design density at x

                        function biasSquared(h) {
                            return h * h * h * h * muK * muK * mpp / 4.0;
                        }

                        function variance(h) {
                            return sigma2 * RK / (nObs * h * fx);
                        }

                        function mse(h) {
                            return biasSquared(h) + variance(h);
                        }

                        // Find optimal h
                        var hOpt = Math.pow(sigma2 * RK / (nObs * muK * muK * mpp * fx), 1.0 / 5.0);

                        var currentH = 0.15;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var plotLeft = 60;
                            var plotRight = 540;
                            var plotTop = 30;
                            var plotBottom = 340;
                            var plotW = plotRight - plotLeft;
                            var plotH = plotBottom - plotTop;

                            var hMin = 0.02;
                            var hMax = 0.50;

                            // Find max MSE for y-scaling
                            var yMax = 0;
                            for (var hh = hMin; hh <= hMax; hh += 0.005) {
                                var m = mse(hh);
                                if (m > yMax) yMax = m;
                            }
                            yMax = Math.min(yMax, 0.15);
                            yMax *= 1.1;

                            function toSX(h) { return plotLeft + (h - hMin) / (hMax - hMin) * plotW; }
                            function toSY(v) { return plotBottom - (v / yMax) * plotH; }

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var gh = 0.05; gh <= hMax; gh += 0.05) {
                                var gsx = toSX(gh);
                                ctx.beginPath(); ctx.moveTo(gsx, plotTop); ctx.lineTo(gsx, plotBottom); ctx.stroke();
                            }
                            for (var gv = 0; gv <= yMax; gv += 0.02) {
                                var gsy = toSY(gv);
                                ctx.beginPath(); ctx.moveTo(plotLeft, gsy); ctx.lineTo(plotRight, gsy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotRight, plotBottom); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotTop); ctx.lineTo(plotLeft, plotBottom); ctx.stroke();

                            // Tick labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px monospace';
                            ctx.textAlign = 'center';
                            for (var tl = 0.05; tl <= hMax; tl += 0.05) {
                                ctx.fillText(tl.toFixed(2), toSX(tl), plotBottom + 15);
                            }
                            ctx.textAlign = 'right';
                            for (var tv = 0; tv <= yMax; tv += 0.02) {
                                ctx.fillText(tv.toFixed(2), plotLeft - 5, toSY(tv) + 4);
                            }

                            // Axis labels
                            ctx.textAlign = 'center';
                            ctx.font = '12px monospace';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('Bandwidth h', (plotLeft + plotRight) / 2, plotBottom + 35);
                            ctx.save();
                            ctx.translate(15, (plotTop + plotBottom) / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('MSE', 0, 0);
                            ctx.restore();

                            // Plot bias^2
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var step = 0.002;
                            for (var ph = hMin; ph <= hMax; ph += step) {
                                var sx = toSX(ph);
                                var sy = toSY(Math.min(biasSquared(ph), yMax));
                                if (ph <= hMin + step) ctx.moveTo(sx, sy);
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Plot variance
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var ph2 = hMin; ph2 <= hMax; ph2 += step) {
                                var sx2 = toSX(ph2);
                                var sy2 = toSY(Math.min(variance(ph2), yMax));
                                if (ph2 <= hMin + step) ctx.moveTo(sx2, sy2);
                                else ctx.lineTo(sx2, sy2);
                            }
                            ctx.stroke();

                            // Plot MSE
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var ph3 = hMin; ph3 <= hMax; ph3 += step) {
                                var sx3 = toSX(ph3);
                                var sy3 = toSY(Math.min(mse(ph3), yMax));
                                if (ph3 <= hMin + step) ctx.moveTo(sx3, sy3);
                                else ctx.lineTo(sx3, sy3);
                            }
                            ctx.stroke();

                            // Optimal bandwidth marker
                            if (hOpt >= hMin && hOpt <= hMax) {
                                ctx.setLineDash([4, 4]);
                                ctx.strokeStyle = viz.colors.green;
                                ctx.lineWidth = 1;
                                var optSx = toSX(hOpt);
                                ctx.beginPath(); ctx.moveTo(optSx, plotTop); ctx.lineTo(optSx, plotBottom); ctx.stroke();
                                ctx.setLineDash([]);
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = '10px monospace';
                                ctx.textAlign = 'center';
                                ctx.fillText('h* = ' + hOpt.toFixed(3), optSx, plotTop - 5);
                            }

                            // Current bandwidth marker
                            if (currentH >= hMin && currentH <= hMax) {
                                ctx.setLineDash([2, 2]);
                                ctx.strokeStyle = viz.colors.white;
                                ctx.lineWidth = 1;
                                var curSx = toSX(currentH);
                                ctx.beginPath(); ctx.moveTo(curSx, plotTop); ctx.lineTo(curSx, plotBottom); ctx.stroke();
                                ctx.setLineDash([]);

                                // Show decomposition values
                                var bsVal = biasSquared(currentH);
                                var varVal = variance(currentH);
                                var mseVal = mse(currentH);

                                // Dot on MSE curve
                                ctx.beginPath();
                                ctx.arc(curSx, toSY(Math.min(mseVal, yMax)), 5, 0, 2 * Math.PI);
                                ctx.fillStyle = viz.colors.orange;
                                ctx.fill();

                                // Info box
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '11px monospace';
                                ctx.textAlign = 'left';
                                ctx.fillText('h = ' + currentH.toFixed(3), 370, plotTop + 15);
                                ctx.fillStyle = viz.colors.blue;
                                ctx.fillText('Bias^2 = ' + bsVal.toFixed(5), 370, plotTop + 30);
                                ctx.fillStyle = viz.colors.teal;
                                ctx.fillText('Var    = ' + varVal.toFixed(5), 370, plotTop + 45);
                                ctx.fillStyle = viz.colors.orange;
                                ctx.fillText('MSE    = ' + mseVal.toFixed(5), 370, plotTop + 60);
                            }

                            // Legend
                            ctx.font = '11px monospace';
                            ctx.textAlign = 'left';
                            var ly0 = plotTop + 80;

                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(370, ly0); ctx.lineTo(400, ly0); ctx.stroke();
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('Bias^2', 405, ly0 + 4);

                            ctx.strokeStyle = viz.colors.teal;
                            ctx.beginPath(); ctx.moveTo(370, ly0 + 18); ctx.lineTo(400, ly0 + 18); ctx.stroke();
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('Variance', 405, ly0 + 22);

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath(); ctx.moveTo(370, ly0 + 36); ctx.lineTo(400, ly0 + 36); ctx.stroke();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('MSE', 405, ly0 + 40);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Bandwidth h', 0.02, 0.50, currentH, 0.005, function(val) {
                            currentH = val;
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Sample size n', 20, 500, nObs, 10, function(val) {
                            nObs = val;
                            hOpt = Math.pow(sigma2 * RK / (nObs * muK * muK * mpp * fx), 1.0 / 5.0);
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the MISE-optimal bandwidth for the local linear estimator scales as \\(h^* \\propto n^{-1/5}\\). What is the resulting optimal MISE rate? Compare this to the parametric rate \\(n^{-1}\\).',
                    hint: 'The MISE has the form \\(C_1 h^4 + C_2 / (nh)\\). Minimize by differentiation.',
                    solution: 'The approximate MISE is \\(\\text{MISE}(h) \\approx C_1 h^4 + C_2 / (nh)\\), where \\(C_1 = \\frac{\\mu_2(K)^2}{4} \\int [m\'\'(x)]^2 dx\\) and \\(C_2 = \\frac{\\sigma^2 R(K)}{\\int f(x) dx}\\). Taking the derivative: \\(\\frac{d}{dh} \\text{MISE} = 4C_1 h^3 - C_2/(nh^2) = 0\\), giving \\(h^5 = C_2/(4nC_1)\\), so \\(h^* = (C_2/(4nC_1))^{1/5} \\propto n^{-1/5}\\). Substituting back: \\(\\text{MISE}^* = C_1 (n^{-1/5})^4 + C_2/(n \\cdot n^{-1/5}) = C_1 n^{-4/5} + C_2 n^{-4/5} \\propto n^{-4/5}\\). This is slower than the parametric rate \\(n^{-1}\\). The ratio \\(n^{-4/5}/n^{-1} = n^{1/5} \\to \\infty\\), meaning nonparametric estimation is necessarily less efficient. For example, with \\(n = 1000\\), the nonparametric MSE is roughly \\(1000^{1/5} \\approx 4\\) times larger than what a correctly specified parametric model would achieve.'
                },
                {
                    question: 'In leave-one-out cross-validation, the GCV approximation replaces individual leverage values \\(S_{ii}\\) with their average \\(\\text{tr}(\\mathbf{S})/n\\). (a) Why is this computationally advantageous? (b) Under what conditions might this approximation be poor?',
                    hint: 'Think about the smoother matrix \\(\\mathbf{S}\\) and when individual leverage values might vary substantially.',
                    solution: '(a) Computing individual \\(S_{ii}\\) requires forming the entire \\(n \\times n\\) smoother matrix \\(\\mathbf{S}\\) or using special formulas for each observation. This is \\(O(n^2)\\) or worse. The GCV approximation only requires \\(\\text{tr}(\\mathbf{S})\\), which equals the effective degrees of freedom and can often be computed more efficiently. The denominator \\((1 - \\text{tr}(\\mathbf{S})/n)^2\\) is constant across all observations, simplifying the computation. (b) The GCV approximation is poor when leverage values \\(S_{ii}\\) vary substantially across observations. This happens when: (i) the design is highly uneven (clustered data), so observations in sparse regions have high leverage; (ii) the bandwidth is very small, making local sample sizes vary greatly; (iii) there are observations near the boundary, which tend to have higher leverage. In these cases, averaging the leverages masks the fact that some observations are much more influential than others, and GCV can select bandwidths that are too small.'
                }
            ]
        },

        // ===== SECTION 5: Spline Bases: Truncated Power, B-splines =====
        {
            id: 'ch17-sec05',
            title: 'Spline Bases: Truncated Power, B-splines',
            content: `
                <h2>Spline Bases: Truncated Power, B-splines</h2>

                <p>Splines offer an alternative approach to nonparametric regression. Instead of local averaging, splines construct piecewise polynomial functions that are constrained to join smoothly at specified <strong>knot</strong> locations. Spline regression is fundamentally a basis expansion method: we choose a set of basis functions and fit a linear model in the expanded feature space.</p>

                <h3>Piecewise Polynomials and Knots</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 17.6 (Polynomial Spline)</div>
                    <div class="env-body">
                        <p>A <strong>polynomial spline of degree \\(d\\)</strong> with knots \\(\\xi_1 < \\xi_2 < \\cdots < \\xi_K\\) on \\([a, b]\\) is a function \\(s: [a, b] \\to \\mathbb{R}\\) such that:</p>
                        <ol>
                            <li>On each interval \\((\\xi_k, \\xi_{k+1})\\), \\(s\\) is a polynomial of degree \\(\\leq d\\).</li>
                            <li>\\(s\\) is \\((d-1)\\) times continuously differentiable on \\([a, b]\\).</li>
                        </ol>
                        <p>The space of such splines has dimension \\(K + d + 1\\).</p>
                    </div>
                </div>

                <h3>Truncated Power Basis</h3>

                <p>A natural basis for the spline space consists of the polynomial basis plus truncated power functions:</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 17.7 (Truncated Power Basis)</div>
                    <div class="env-body">
                        <p>The truncated power basis for cubic splines (\\(d = 3\\)) with knots \\(\\xi_1, \\ldots, \\xi_K\\) consists of the \\(K + 4\\) functions:</p>
                        \\[
                        1, \\; x, \\; x^2, \\; x^3, \\; (x - \\xi_1)_+^3, \\; (x - \\xi_2)_+^3, \\; \\ldots, \\; (x - \\xi_K)_+^3,
                        \\]
                        <p>where \\((x - \\xi)_+^3 = \\max(0, x - \\xi)^3\\) is the truncated power function.</p>
                    </div>
                </div>

                <p>The truncated power basis is conceptually simple but numerically problematic: the basis functions are highly correlated for closely spaced knots, leading to an ill-conditioned design matrix.</p>

                <h3>B-spline Basis</h3>

                <p>The <strong>B-spline basis</strong> resolves the numerical issues of the truncated power basis. B-splines are locally supported, nonnegative, and form a partition of unity.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 17.8 (B-splines via Recurrence)</div>
                    <div class="env-body">
                        <p>Given an extended knot sequence \\(t_1 \\leq t_2 \\leq \\cdots \\leq t_{K+2d+2}\\), the B-splines of degree \\(d\\) are defined recursively:</p>
                        <p><strong>Degree 0:</strong></p>
                        \\[
                        B_{j,0}(x) = \\begin{cases} 1 & \\text{if } t_j \\leq x < t_{j+1}, \\\\ 0 & \\text{otherwise.} \\end{cases}
                        \\]
                        <p><strong>Degree \\(d \\geq 1\\):</strong></p>
                        \\[
                        B_{j,d}(x) = \\frac{x - t_j}{t_{j+d} - t_j} B_{j,d-1}(x) + \\frac{t_{j+d+1} - x}{t_{j+d+1} - t_{j+1}} B_{j+1,d-1}(x),
                        \\]
                        <p>with the convention \\(0/0 = 0\\).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 17.4 (Properties of B-splines)</div>
                    <div class="env-body">
                        <p>B-splines of degree \\(d\\) satisfy:</p>
                        <ol>
                            <li><strong>Local support:</strong> \\(B_{j,d}(x) = 0\\) for \\(x \\notin [t_j, t_{j+d+1})\\). Each B-spline spans at most \\(d+1\\) knot intervals.</li>
                            <li><strong>Nonnegativity:</strong> \\(B_{j,d}(x) \\geq 0\\) for all \\(x\\).</li>
                            <li><strong>Partition of unity:</strong> \\(\\sum_j B_{j,d}(x) = 1\\) for all \\(x\\) in the interior of the knot domain.</li>
                            <li><strong>Smoothness:</strong> \\(B_{j,d} \\in C^{d-1}\\), i.e., \\(d-1\\) times continuously differentiable at each knot.</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 17.4 (Cubic B-spline Regression)</div>
                    <div class="env-body">
                        <p>For cubic splines (\\(d = 3\\)) with \\(K\\) interior knots, we have \\(K + 4\\) B-spline basis functions. The regression model is</p>
                        \\[
                        Y_i = \\sum_{j=1}^{K+4} \\beta_j B_{j,3}(X_i) + \\varepsilon_i.
                        \\]
                        <p>This is an ordinary linear regression in the basis-expanded features \\(B_{1,3}(X_i), \\ldots, B_{K+4,3}(X_i)\\). The fitted curve is \\(\\hat{m}(x) = \\sum_j \\hat{\\beta}_j B_{j,3}(x)\\). The smoothness of the fit is controlled by the number and placement of knots.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 17.4 (Knot Placement)</div>
                    <div class="env-body">
                        <p>Common strategies for placing knots include: (i) equally spaced knots, (ii) knots at quantiles of \\(X\\) (ensuring roughly equal numbers of data points per interval), and (iii) data-driven knot selection using model selection criteria (AIC, BIC). Quantile-based knots are generally preferred because they adapt to the design density.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch17-bspline-basis',
                    title: 'B-spline Basis Functions',
                    description: 'Visualize cubic B-spline basis functions. Adjust the number of interior knots and drag the knot positions to see how the basis functions change. Each B-spline has local support spanning only a few knot intervals.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 1, originX: 50, originY: 360
                        });

                        var numKnots = 4;
                        var degree = 3;

                        // Colors for basis functions
                        var basisColors = [
                            '#58a6ff', '#3fb950', '#f0883e', '#bc8cff', '#f85149',
                            '#d29922', '#f778ba', '#3fb9a0', '#79c0ff', '#7ee787',
                            '#ffa657', '#d2a8ff', '#ff7b72', '#e3b341', '#ff9bce'
                        ];

                        function getKnots(nInterior) {
                            var knots = [];
                            for (var i = 0; i <= nInterior + 1; i++) {
                                knots.push(i / (nInterior + 1));
                            }
                            return knots;
                        }

                        // de Boor's algorithm for B-spline evaluation
                        function bsplineBasis(x, j, d, t) {
                            if (d === 0) {
                                if (j === t.length - 2) {
                                    return (t[j] <= x && x <= t[j + 1]) ? 1 : 0;
                                }
                                return (t[j] <= x && x < t[j + 1]) ? 1 : 0;
                            }
                            var left = 0, right = 0;
                            var denom1 = t[j + d] - t[j];
                            if (denom1 > 1e-10) {
                                left = ((x - t[j]) / denom1) * bsplineBasis(x, j, d - 1, t);
                            }
                            var denom2 = t[j + d + 1] - t[j + 1];
                            if (denom2 > 1e-10) {
                                right = ((t[j + d + 1] - x) / denom2) * bsplineBasis(x, j + 1, d - 1, t);
                            }
                            return left + right;
                        }

                        function makeExtendedKnots(interiorKnots, d) {
                            var t = [];
                            // d+1 copies of boundary knots
                            for (var i = 0; i <= d; i++) t.push(0);
                            for (var k = 0; k < interiorKnots.length; k++) {
                                t.push(interiorKnots[k]);
                            }
                            for (var i2 = 0; i2 <= d; i2++) t.push(1);
                            return t;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var plotLeft = 50;
                            var plotRight = 540;
                            var plotTop = 30;
                            var plotBottom = 340;
                            var plotW = plotRight - plotLeft;
                            var plotH = plotBottom - plotTop;

                            var interiorKnots = [];
                            for (var i = 1; i <= numKnots; i++) {
                                interiorKnots.push(i / (numKnots + 1));
                            }
                            var extKnots = makeExtendedKnots(interiorKnots, degree);
                            var nBasis = interiorKnots.length + degree + 1;

                            function toSX(xv) { return plotLeft + xv * plotW; }
                            function toSY(yv) { return plotBottom - yv * plotH; }

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var gx = 0; gx <= 1.0; gx += 0.1) {
                                var gsx = toSX(gx);
                                ctx.beginPath(); ctx.moveTo(gsx, plotTop); ctx.lineTo(gsx, plotBottom); ctx.stroke();
                            }
                            for (var gy = 0; gy <= 1.0; gy += 0.2) {
                                var gsy = toSY(gy);
                                ctx.beginPath(); ctx.moveTo(plotLeft, gsy); ctx.lineTo(plotRight, gsy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotRight, plotBottom); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotTop); ctx.lineTo(plotLeft, plotBottom); ctx.stroke();

                            // Tick labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px monospace';
                            ctx.textAlign = 'center';
                            for (var tl = 0; tl <= 1.0; tl += 0.2) {
                                ctx.fillText(tl.toFixed(1), toSX(tl), plotBottom + 15);
                            }
                            ctx.textAlign = 'right';
                            for (var tv = 0; tv <= 1.0; tv += 0.2) {
                                ctx.fillText(tv.toFixed(1), plotLeft - 5, toSY(tv) + 4);
                            }

                            // Axis labels
                            ctx.textAlign = 'center';
                            ctx.font = '12px monospace';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('x', (plotLeft + plotRight) / 2, plotBottom + 35);

                            // Draw knot positions
                            ctx.setLineDash([3, 3]);
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 1;
                            for (var ki = 0; ki < interiorKnots.length; ki++) {
                                var ksx = toSX(interiorKnots[ki]);
                                ctx.beginPath(); ctx.moveTo(ksx, plotTop); ctx.lineTo(ksx, plotBottom); ctx.stroke();
                            }
                            ctx.setLineDash([]);

                            // Draw each B-spline basis function
                            var steps = 300;
                            for (var bi = 0; bi < nBasis; bi++) {
                                var color = basisColors[bi % basisColors.length];
                                ctx.strokeStyle = color;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                var started = false;
                                for (var si = 0; si <= steps; si++) {
                                    var xv = si / steps;
                                    var yv = bsplineBasis(xv, bi, degree, extKnots);
                                    var sx = toSX(xv);
                                    var sy = toSY(Math.min(yv, 1.05));
                                    if (!started) { ctx.moveTo(sx, sy); started = true; }
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                            }

                            // Draw sum (should be 1)
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([2, 4]);
                            ctx.beginPath();
                            for (var si2 = 0; si2 <= steps; si2++) {
                                var xv2 = si2 / steps;
                                var sumVal = 0;
                                for (var bj = 0; bj < nBasis; bj++) {
                                    sumVal += bsplineBasis(xv2, bj, degree, extKnots);
                                }
                                var sx2 = toSX(xv2);
                                var sy2 = toSY(sumVal);
                                if (si2 === 0) ctx.moveTo(sx2, sy2);
                                else ctx.lineTo(sx2, sy2);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Title and info
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '12px monospace';
                            ctx.textAlign = 'left';
                            ctx.fillText('Cubic B-splines: ' + nBasis + ' basis functions, ' + numKnots + ' interior knots', plotLeft + 5, plotTop - 10);

                            // Legend for sum
                            ctx.setLineDash([2, 4]);
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotRight - 130, plotTop + 10); ctx.lineTo(plotRight - 100, plotTop + 10); ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '10px monospace';
                            ctx.fillText('Sum = 1', plotRight - 95, plotTop + 14);

                            // Knot label
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.fillText('Knots (dashed)', plotRight - 130, plotTop + 28);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Interior knots K', 1, 10, numKnots, 1, function(val) {
                            numKnots = val;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that a cubic spline with \\(K\\) interior knots has \\(K + 4\\) degrees of freedom. Explain why this is the dimension of the truncated power basis.',
                    hint: 'Count the number of free parameters: polynomial coefficients plus one truncated power function per knot.',
                    solution: 'A cubic spline with \\(K\\) interior knots divides the domain into \\(K + 1\\) intervals. On each interval, we have a cubic polynomial with 4 coefficients, giving \\(4(K+1)\\) parameters total. At each interior knot, we impose continuity of the function, first derivative, and second derivative (3 conditions per knot), giving \\(3K\\) constraints. The dimension is \\(4(K+1) - 3K = K + 4\\). The truncated power basis \\(\\{1, x, x^2, x^3, (x-\\xi_1)_+^3, \\ldots, (x-\\xi_K)_+^3\\}\\) has exactly \\(K + 4\\) functions. Each truncated power function \\((x-\\xi_k)_+^3\\) is \\(C^2\\) (it is zero for \\(x < \\xi_k\\) and cubic for \\(x \\geq \\xi_k\\), with the function, first derivative, and second derivative all continuous at \\(\\xi_k\\)). Any cubic spline can be written as a unique linear combination of these basis functions, confirming that they span the \\((K+4)\\)-dimensional spline space.'
                },
                {
                    question: 'Explain the computational advantage of B-splines over the truncated power basis. Specifically, consider the design matrix \\(\\mathbf{B}\\) with entries \\(B_{ij} = B_{j,d}(X_i)\\). What is the structure of \\(\\mathbf{B}^\\top \\mathbf{B}\\), and why does this matter for regression fitting?',
                    hint: 'Think about the local support property and the resulting sparsity pattern.',
                    solution: 'B-splines of degree \\(d\\) have local support: each \\(B_{j,d}(x)\\) is nonzero only on \\(d+1\\) consecutive knot intervals. This means the design matrix \\(\\mathbf{B}\\) is banded (or nearly banded when data are sorted), with at most \\(d+1\\) nonzero entries per row. Consequently, the Gram matrix \\(\\mathbf{B}^\\top \\mathbf{B}\\) is banded with bandwidth \\(d\\), meaning \\((\\mathbf{B}^\\top \\mathbf{B})_{jk} = 0\\) whenever \\(|j - k| > d\\). This banded structure allows the normal equations \\(\\mathbf{B}^\\top \\mathbf{B} \\hat{\\boldsymbol{\\beta}} = \\mathbf{B}^\\top \\mathbf{Y}\\) to be solved in \\(O(n \\cdot d^2)\\) time using banded Cholesky decomposition, rather than the \\(O((K+d+1)^3)\\) cost of general matrix inversion. In contrast, the truncated power basis functions are globally supported (for \\(x > \\xi_k\\), all \\((x - \\xi_k)_+^d\\) are nonzero), so the design matrix is dense. Moreover, for closely spaced knots, the truncated power basis functions are nearly collinear, leading to severe ill-conditioning. B-splines avoid both problems: the condition number of \\(\\mathbf{B}^\\top \\mathbf{B}\\) is much smaller and grows slowly with \\(K\\).'
                }
            ]
        },

        // ===== SECTION 6: Natural and Smoothing Splines =====
        {
            id: 'ch17-sec06',
            title: 'Natural and Smoothing Splines',
            content: `
                <h2>Natural and Smoothing Splines</h2>

                <h3>Natural Cubic Splines</h3>

                <p>Unconstrained cubic splines can behave erratically near the boundaries of the data, since there are no data beyond the boundary knots to constrain the cubic terms. <strong>Natural cubic splines</strong> address this by imposing additional constraints.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 17.9 (Natural Cubic Spline)</div>
                    <div class="env-body">
                        <p>A <strong>natural cubic spline</strong> with knots \\(\\xi_1 < \\cdots < \\xi_K\\) is a cubic spline that is additionally <em>linear</em> beyond the boundary knots, i.e., \\(s''(x) = 0\\) for \\(x < \\xi_1\\) and \\(x > \\xi_K\\). This imposes 4 additional constraints (second and third derivatives equal zero at each boundary), reducing the dimension from \\(K + 4\\) to \\(K\\).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 17.5</div>
                    <div class="env-body">
                        <p>The linearity constraint at the boundaries is a form of regularization. In the tails, where data are sparse, the natural spline defaults to the simplest possible behavior (a straight line), avoiding wild extrapolation. This is usually a very sensible default in practice.</p>
                    </div>
                </div>

                <h3>Smoothing Splines</h3>

                <p>Rather than choosing the number and location of knots, <strong>smoothing splines</strong> place a knot at every unique data point and control complexity through a roughness penalty.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 17.10 (Smoothing Spline)</div>
                    <div class="env-body">
                        <p>The <strong>cubic smoothing spline</strong> estimator is the function \\(\\hat{m}\\) that minimizes</p>
                        \\[
                        \\sum_{i=1}^n (Y_i - m(X_i))^2 + \\lambda \\int [m''(x)]^2 \\, dx,
                        \\]
                        <p>over all twice-differentiable functions \\(m\\). The parameter \\(\\lambda \\geq 0\\) controls the trade-off between fidelity to the data (first term) and smoothness (second term).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 17.5 (Reinsch, 1967)</div>
                    <div class="env-body">
                        <p>The minimizer of the penalized criterion exists, is unique, and is a <strong>natural cubic spline</strong> with knots at the unique values of \\(X_1, \\ldots, X_n\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof (sketch)</div>
                    <div class="env-body">
                        <p>Let \\(\\tilde{m}\\) be any twice-differentiable function achieving a finite value of the criterion, and let \\(\\hat{m}\\) be the natural cubic spline interpolating \\(\\tilde{m}\\) at the data points \\(X_1, \\ldots, X_n\\). Since \\(\\hat{m}(X_i) = \\tilde{m}(X_i)\\) for all \\(i\\), the data-fidelity terms are identical. For the roughness penalty, one can show (using integration by parts and the natural boundary conditions) that</p>
                        \\[
                        \\int [\\tilde{m}''(x)]^2 \\, dx = \\int [\\hat{m}''(x)]^2 \\, dx + \\int [\\tilde{m}''(x) - \\hat{m}''(x)]^2 \\, dx \\geq \\int [\\hat{m}''(x)]^2 \\, dx.
                        \\]
                        <p>Therefore \\(\\hat{m}\\) achieves a criterion value no larger than \\(\\tilde{m}\\). Since this holds for every \\(\\tilde{m}\\), the minimizer must be a natural cubic spline.</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <h3>The Smoother Matrix and Effective Degrees of Freedom</h3>

                <p>Since the smoothing spline is a linear smoother, we can write \\(\\hat{\\mathbf{m}} = \\mathbf{S}_\\lambda \\mathbf{Y}\\) for some \\(n \\times n\\) matrix \\(\\mathbf{S}_\\lambda\\). The <strong>effective degrees of freedom</strong> is defined as</p>
                \\[
                \\text{df}(\\lambda) = \\text{tr}(\\mathbf{S}_\\lambda).
                \\]

                <p>Key limiting behaviors:</p>
                <ul>
                    <li>\\(\\lambda \\to 0\\): \\(\\hat{m}\\) interpolates the data, \\(\\text{df} \\to n\\).</li>
                    <li>\\(\\lambda \\to \\infty\\): \\(\\hat{m}\\) converges to the OLS linear fit, \\(\\text{df} \\to 2\\).</li>
                </ul>

                <p>The smoothing parameter \\(\\lambda\\) is typically chosen by cross-validation (LOOCV or GCV) applied with \\(\\text{df}(\\lambda)\\) in place of the number of parameters.</p>

                <div class="env-block example">
                    <div class="env-title">Example 17.5 (Smoothing Spline Computation)</div>
                    <div class="env-body">
                        <p>Let \\(\\mathbf{N}\\) be the \\(n \\times n\\) matrix of natural cubic spline basis functions evaluated at the data, and let \\(\\boldsymbol{\\Omega}\\) be the \\(n \\times n\\) penalty matrix with entries \\(\\Omega_{jk} = \\int N_j''(x) N_k''(x)\\,dx\\). The smoothing spline coefficients solve</p>
                        \\[
                        (\\mathbf{N}^\\top \\mathbf{N} + \\lambda \\boldsymbol{\\Omega}) \\hat{\\boldsymbol{\\beta}} = \\mathbf{N}^\\top \\mathbf{Y}.
                        \\]
                        <p>The smoother matrix is \\(\\mathbf{S}_\\lambda = \\mathbf{N}(\\mathbf{N}^\\top \\mathbf{N} + \\lambda \\boldsymbol{\\Omega})^{-1} \\mathbf{N}^\\top\\). Efficient algorithms exploit the banded structure of \\(\\boldsymbol{\\Omega}\\) to compute the solution in \\(O(n)\\) time.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Consider the smoothing spline criterion \\(\\sum_i (Y_i - m(X_i))^2 + \\lambda \\int [m\'\'(x)]^2 dx\\). (a) What happens when \\(\\lambda = 0\\)? (b) What happens when \\(\\lambda \\to \\infty\\)? (c) Explain why the penalty \\(\\int [m\'\'(x)]^2 dx\\) is zero for linear functions and positive for all other twice-differentiable functions.',
                    hint: 'For part (c), note that \\(m\'\'(x) = 0\\) everywhere if and only if \\(m\\) is linear.',
                    solution: '(a) When \\(\\lambda = 0\\), the criterion reduces to \\(\\sum_i (Y_i - m(X_i))^2\\), which is minimized by any function that interpolates the data exactly, i.e., \\(m(X_i) = Y_i\\) for all \\(i\\). Among all natural cubic splines, the interpolating natural cubic spline achieves this. (b) When \\(\\lambda \\to \\infty\\), the penalty term dominates, so the minimizer must have \\(\\int [m\'\'(x)]^2 dx\\) as small as possible. The minimum value is zero, achieved by linear functions \\(m(x) = a + bx\\). The data-fidelity term then selects the best linear function, which is the ordinary least squares line. (c) If \\(m(x) = a + bx\\), then \\(m\'\'(x) = 0\\) everywhere, so \\(\\int [m\'\'(x)]^2 dx = 0\\). Conversely, if \\(\\int [m\'\'(x)]^2 dx = 0\\) and \\(m\'\'\\) is continuous, then \\(m\'\'(x) = 0\\) for all \\(x\\), which implies \\(m\\) is at most linear. Any nonlinear twice-differentiable function has \\(m\'\'(x) \\neq 0\\) on some interval, making the penalty strictly positive.'
                },
                {
                    question: 'The effective degrees of freedom of a smoothing spline is \\(\\text{df}(\\lambda) = \\text{tr}(\\mathbf{S}_\\lambda)\\). Show that each eigenvalue of \\(\\mathbf{S}_\\lambda\\) lies in \\([0, 1]\\), and hence \\(0 \\leq \\text{df}(\\lambda) \\leq n\\). (Assume that \\(\\mathbf{N}\\) is the identity, so \\(\\mathbf{S}_\\lambda = (\\mathbf{I} + \\lambda \\boldsymbol{\\Omega})^{-1}\\) with \\(\\boldsymbol{\\Omega}\\) positive semidefinite.)',
                    hint: 'If \\(\\boldsymbol{\\Omega}\\) has eigenvalues \\(\\omega_k \\geq 0\\), what are the eigenvalues of \\((\\mathbf{I} + \\lambda \\boldsymbol{\\Omega})^{-1}\\)?',
                    solution: 'Since \\(\\boldsymbol{\\Omega}\\) is positive semidefinite, it has eigenvalues \\(\\omega_1, \\ldots, \\omega_n \\geq 0\\). The matrix \\(\\mathbf{I} + \\lambda \\boldsymbol{\\Omega}\\) has eigenvalues \\(1 + \\lambda \\omega_k\\), so \\(\\mathbf{S}_\\lambda = (\\mathbf{I} + \\lambda \\boldsymbol{\\Omega})^{-1}\\) has eigenvalues \\(\\rho_k = 1/(1 + \\lambda \\omega_k)\\). Since \\(\\lambda \\geq 0\\) and \\(\\omega_k \\geq 0\\), we have \\(1 + \\lambda \\omega_k \\geq 1\\), so \\(0 < \\rho_k \\leq 1\\). (If \\(\\omega_k = 0\\), then \\(\\rho_k = 1\\); as \\(\\lambda \\omega_k \\to \\infty\\), \\(\\rho_k \\to 0\\).) The trace is \\(\\text{df}(\\lambda) = \\sum_{k=1}^n \\rho_k\\). Since each \\(\\rho_k \\in (0, 1]\\), we get \\(0 < \\text{df}(\\lambda) \\leq n\\). When \\(\\lambda = 0\\), all \\(\\rho_k = 1\\) and \\(\\text{df} = n\\). As \\(\\lambda \\to \\infty\\), only the eigenvalues corresponding to \\(\\omega_k = 0\\) remain at 1; for a cubic smoothing spline, \\(\\boldsymbol{\\Omega}\\) has exactly 2 zero eigenvalues (corresponding to the linear functions), so \\(\\text{df} \\to 2\\).'
                }
            ]
        },

        // ===== SECTION 7: The Connection to Penalized Likelihood =====
        {
            id: 'ch17-sec07',
            title: 'The Connection to Penalized Likelihood',
            content: `
                <h2>The Connection to Penalized Likelihood</h2>

                <p>The smoothing spline framework extends naturally to broader settings through <strong>penalized likelihood</strong>. This connection unifies many nonparametric and semiparametric methods and reveals deep links to Bayesian estimation and reproducing kernel Hilbert spaces.</p>

                <h3>Penalized Likelihood Framework</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 17.11 (Penalized Likelihood Estimator)</div>
                    <div class="env-body">
                        <p>Given observations \\((X_i, Y_i)\\), the penalized likelihood estimator of \\(m\\) maximizes</p>
                        \\[
                        \\ell(m) - \\frac{\\lambda}{2} J(m),
                        \\]
                        <p>where \\(\\ell(m) = \\sum_{i=1}^n \\log f(Y_i \\mid m(X_i))\\) is the log-likelihood and \\(J(m) = \\int [m''(x)]^2\\,dx\\) is a roughness penalty. The parameter \\(\\lambda \\geq 0\\) controls the trade-off between fit and smoothness.</p>
                    </div>
                </div>

                <p>When the response is Gaussian with constant variance, the negative log-likelihood is proportional to \\(\\sum_i (Y_i - m(X_i))^2\\), and maximizing the penalized likelihood is equivalent to the smoothing spline problem. For non-Gaussian responses (binary, count, survival data), this framework yields <strong>penalized GLMs</strong> and <strong>penalized Cox models</strong>.</p>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 17.6 (Penalized Likelihood and Natural Splines)</div>
                    <div class="env-body">
                        <p>For any log-concave likelihood, the solution to the penalized likelihood problem with roughness penalty \\(J(m) = \\int [m^{(d)}(x)]^2 dx\\) is a natural spline of degree \\(2d - 1\\) with knots at the data points. For \\(d = 2\\) (second-derivative penalty), it is a natural cubic spline.</p>
                    </div>
                </div>

                <h3>Connection to Ridge Regression</h3>

                <p>When \\(m\\) is expressed in a basis expansion \\(m(x) = \\sum_j \\beta_j B_j(x)\\), the penalty becomes</p>
                \\[
                J(m) = \\int [m''(x)]^2 dx = \\boldsymbol{\\beta}^\\top \\boldsymbol{\\Omega} \\boldsymbol{\\beta},
                \\]
                <p>where \\(\\Omega_{jk} = \\int B_j''(x) B_k''(x)\\,dx\\). The penalized least squares criterion is</p>
                \\[
                \\|\\mathbf{Y} - \\mathbf{B}\\boldsymbol{\\beta}\\|^2 + \\lambda \\boldsymbol{\\beta}^\\top \\boldsymbol{\\Omega} \\boldsymbol{\\beta},
                \\]
                <p>which is a <strong>generalized ridge regression</strong> problem. The solution is</p>
                \\[
                \\hat{\\boldsymbol{\\beta}} = (\\mathbf{B}^\\top \\mathbf{B} + \\lambda \\boldsymbol{\\Omega})^{-1} \\mathbf{B}^\\top \\mathbf{Y}.
                \\]

                <div class="env-block remark">
                    <div class="env-title">Remark 17.6 (Ordinary Ridge as a Special Case)</div>
                    <div class="env-body">
                        <p>If we use an orthonormal basis and set \\(\\boldsymbol{\\Omega} = \\mathbf{I}\\), we recover ordinary ridge regression. The smoothing spline uses the specific penalty matrix \\(\\boldsymbol{\\Omega}\\) that penalizes curvature, not coefficient magnitude, making it a geometrically natural choice for curve estimation.</p>
                    </div>
                </div>

                <h3>Bayesian Interpretation</h3>

                <p>The penalized likelihood estimator has a Bayesian interpretation. If we place a Gaussian process prior on \\(m\\) with precision proportional to \\(J(m)\\), then the penalized likelihood estimator is the posterior mode (MAP estimate).</p>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 17.7 (Bayesian Equivalence)</div>
                    <div class="env-body">
                        <p>The cubic smoothing spline with penalty parameter \\(\\lambda\\) is the posterior mean (and mode) under the following Bayesian model:</p>
                        \\[
                        Y_i \\mid m \\sim N(m(X_i), \\sigma^2), \\quad m \\sim \\text{GP}(0, \\sigma^2 \\lambda^{-1} \\mathcal{K}),
                        \\]
                        <p>where \\(\\text{GP}\\) denotes a Gaussian process with covariance kernel \\(\\mathcal{K}\\) determined by the reproducing kernel of the Sobolev space \\(W^{2,2}\\).</p>
                    </div>
                </div>

                <h3>Reproducing Kernel Hilbert Space (RKHS) Perspective</h3>

                <p>The abstract framework for penalized estimation is the theory of RKHS. The penalty \\(J(m) = \\|m\\|_{\\mathcal{H}}^2\\) is a squared norm in a Hilbert space \\(\\mathcal{H}\\) of smooth functions. The <strong>representer theorem</strong> (Kimeldorf and Wahba, 1971) states that the minimizer of any penalized empirical risk in an RKHS can be written as a finite linear combination of kernel evaluations at the data points:</p>
                \\[
                \\hat{m}(x) = \\sum_{i=1}^n \\alpha_i \\mathcal{K}(x, X_i),
                \\]
                <p>where \\(\\mathcal{K}\\) is the reproducing kernel of \\(\\mathcal{H}\\). This result is the foundation of kernel methods in machine learning (support vector machines, Gaussian processes) and connects directly to the smoothing spline being a natural cubic spline with knots at all data points.</p>

                <div class="env-block example">
                    <div class="env-title">Example 17.6 (Penalized Logistic Regression with Splines)</div>
                    <div class="env-body">
                        <p>For binary data \\(Y_i \\in \\{0, 1\\}\\), we can model \\(\\text{logit}\\, P(Y_i = 1 \\mid X_i) = m(X_i)\\) and estimate \\(m\\) by maximizing</p>
                        \\[
                        \\sum_{i=1}^n \\left[ Y_i \\, m(X_i) - \\log(1 + e^{m(X_i)}) \\right] - \\frac{\\lambda}{2} \\int [m''(x)]^2 dx.
                        \\]
                        <p>By Theorem 17.6, the solution is a natural cubic spline. The fitting is done by penalized iteratively reweighted least squares (PIRLS), which alternates between computing working responses and fitting a weighted smoothing spline. This is the computational engine behind generalized additive models (Chapter 18).</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition: The Unifying Theme</div>
                    <div class="env-body">
                        <p>All methods in this chapter share a common structure: they estimate \\(m(x)\\) by balancing <strong>fit to data</strong> against <strong>complexity/roughness</strong>. Kernel smoothers control complexity through bandwidth; regression splines through the number of knots; smoothing splines and penalized methods through the penalty parameter \\(\\lambda\\). The penalized likelihood framework provides a unified language for all these approaches and extends them to non-Gaussian responses, multiple predictors (via additive models), and Bayesian inference.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Show that the smoothing spline criterion \\(\\sum_i (Y_i - m(X_i))^2 + \\lambda \\int [m\'\'(x)]^2 dx\\) can be written as a penalized regression problem \\(\\|\\mathbf{Y} - \\mathbf{N}\\boldsymbol{\\beta}\\|^2 + \\lambda \\boldsymbol{\\beta}^\\top \\boldsymbol{\\Omega} \\boldsymbol{\\beta}\\), and derive the solution. How does this relate to ridge regression?',
                    hint: 'Express \\(m(x)\\) in the natural cubic spline basis, then identify the penalty matrix.',
                    solution: 'Let \\(N_1, \\ldots, N_n\\) be the natural cubic spline basis functions with knots at \\(X_1, \\ldots, X_n\\). Write \\(m(x) = \\sum_{j=1}^n \\beta_j N_j(x)\\). The data fidelity term becomes \\(\\sum_i (Y_i - \\sum_j \\beta_j N_j(X_i))^2 = \\|\\mathbf{Y} - \\mathbf{N}\\boldsymbol{\\beta}\\|^2\\), where \\(\\mathbf{N}_{ij} = N_j(X_i)\\). The roughness penalty becomes \\(\\int [m\'\'(x)]^2 dx = \\int [\\sum_j \\beta_j N_j\'\'(x)]^2 dx = \\sum_{j,k} \\beta_j \\beta_k \\int N_j\'\'(x) N_k\'\'(x)\\,dx = \\boldsymbol{\\beta}^\\top \\boldsymbol{\\Omega} \\boldsymbol{\\beta}\\), where \\(\\Omega_{jk} = \\int N_j\'\'(x) N_k\'\'(x)\\,dx\\). The criterion is \\(\\|\\mathbf{Y} - \\mathbf{N}\\boldsymbol{\\beta}\\|^2 + \\lambda \\boldsymbol{\\beta}^\\top \\boldsymbol{\\Omega} \\boldsymbol{\\beta}\\). Differentiating with respect to \\(\\boldsymbol{\\beta}\\) and setting to zero: \\(-2\\mathbf{N}^\\top(\\mathbf{Y} - \\mathbf{N}\\boldsymbol{\\beta}) + 2\\lambda \\boldsymbol{\\Omega}\\boldsymbol{\\beta} = 0\\), giving \\(\\hat{\\boldsymbol{\\beta}} = (\\mathbf{N}^\\top \\mathbf{N} + \\lambda \\boldsymbol{\\Omega})^{-1} \\mathbf{N}^\\top \\mathbf{Y}\\). This is a generalized ridge regression: standard ridge has \\(\\boldsymbol{\\Omega} = \\mathbf{I}\\), penalizing all coefficients equally, while smoothing splines use the curvature-based penalty \\(\\boldsymbol{\\Omega}\\), which penalizes higher-frequency components more heavily.'
                },
                {
                    question: 'Consider the representer theorem: the solution to \\(\\min_m \\sum_i L(Y_i, m(X_i)) + \\lambda \\|m\\|_{\\mathcal{H}}^2\\) in an RKHS \\(\\mathcal{H}\\) with kernel \\(\\mathcal{K}\\) has the form \\(\\hat{m}(x) = \\sum_{i=1}^n \\alpha_i \\mathcal{K}(x, X_i)\\). (a) Why is this result remarkable from a computational standpoint? (b) How does the choice of kernel \\(\\mathcal{K}\\) relate to the smoothness assumptions on \\(m\\)?',
                    hint: 'Think about the dimensionality of the optimization problem: originally infinite-dimensional, but the representer theorem reduces it to \\(n\\) parameters.',
                    solution: '(a) The representer theorem is remarkable because it reduces an infinite-dimensional optimization problem (finding the best function \\(m\\) in a function space) to a finite-dimensional one (finding \\(n\\) coefficients \\(\\alpha_1, \\ldots, \\alpha_n\\)). Without this result, we would need to search over all functions in the RKHS, which is an infinite-dimensional space. The theorem says the optimal solution lies in the \\(n\\)-dimensional subspace spanned by \\(\\{\\mathcal{K}(\\cdot, X_1), \\ldots, \\mathcal{K}(\\cdot, X_n)\\}\\). This makes computation tractable: we solve \\((\\mathbf{K} + \\lambda \\mathbf{I})\\boldsymbol{\\alpha} = \\mathbf{Y}\\) (for squared loss), where \\(K_{ij} = \\mathcal{K}(X_i, X_j)\\). (b) The kernel \\(\\mathcal{K}\\) determines which functions are "smooth" (have small RKHS norm). A kernel with rapid decay (e.g., Gaussian RBF with small length-scale) defines smoothness as having slowly varying local averages. A polynomial kernel allows only polynomial-like functions. The Sobolev kernel used in cubic smoothing splines measures smoothness by the integrated squared second derivative. Different kernels encode different prior beliefs about the function class, and the choice of kernel is as important as the choice of \\(\\lambda\\).'
                }
            ]
        }
    ]
});
