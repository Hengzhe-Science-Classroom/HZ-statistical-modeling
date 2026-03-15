window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch18',
    number: 18,
    title: 'Generalized Additive Models',
    subtitle: 'Nonlinear Effects Without Specifying Functional Form',
    sections: [
        // ============================================================
        // Section 1: Motivation: When Linearity Fails
        // ============================================================
        {
            id: 'ch18-sec01',
            title: 'Motivation: When Linearity Fails',
            content: `
                <h2>Motivation: When Linearity Fails</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Chapter Overview</div>
                    <div class="env-body">
                        <p>In this chapter we study <strong>Generalized Additive Models (GAMs)</strong>, a flexible class of models that replace each linear predictor term \\(\\beta_j x_j\\) with a smooth, nonparametric function \\(f_j(x_j)\\). GAMs retain the interpretability of additive structure while relaxing the assumption that every covariate enters linearly. We will cover the additive model structure, backfitting and penalized estimation, smoothing parameter selection, multivariate extensions, non-Gaussian responses, and diagnostics.</p>
                    </div>
                </div>

                <p>Classical linear models assume that the conditional mean of the response is a linear function of the predictors:</p>
                \\[
                    E[Y \\mid X_1, \\ldots, X_p] = \\beta_0 + \\beta_1 X_1 + \\cdots + \\beta_p X_p.
                \\]
                <p>This assumption is both a blessing and a curse. Linearity enables clean inference, simple interpretation, and efficient computation. But real-world relationships often exhibit curvature, thresholds, or saturation effects that a straight line cannot capture.</p>

                <div class="env-block example">
                    <div class="env-title">Example 18.1 (Environmental Epidemiology)</div>
                    <div class="env-body">
                        <p>Consider modeling daily mortality counts as a function of ambient temperature. The relationship is typically U-shaped or J-shaped: both extreme cold and extreme heat elevate risk, with a broad minimum around moderate temperatures. No polynomial of low degree captures this shape reliably across the entire range, and choosing the "right" polynomial degree is itself a modeling decision that can bias results.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Detecting Nonlinearity</div>
                    <div class="env-body">
                        <p>A <strong>partial residual plot</strong> (also called a component-plus-residual plot) for predictor \\(X_j\\) plots</p>
                        \\[
                            e_i + \\hat{\\beta}_j x_{ij} \\quad \\text{versus} \\quad x_{ij},
                        \\]
                        <p>where \\(e_i\\) are the ordinary least-squares residuals and \\(\\hat{\\beta}_j\\) is the estimated coefficient. If the true relationship is linear, the points should scatter randomly around the line \\(y = \\hat{\\beta}_j x\\). Systematic curvature in the partial residual plot signals that a linear term is inadequate.</p>
                    </div>
                </div>

                <p>One could attempt to fix nonlinearity by including polynomial terms \\(X_j^2, X_j^3, \\ldots\\) or by manually choosing transformations (log, square root). But these approaches require the analyst to guess the functional form. <strong>GAMs automate this process</strong>: they let the data determine the shape of each covariate's effect, controlled by a smoothness penalty rather than a rigid parametric specification.</p>

                <div class="env-block remark">
                    <div class="env-title">Remark (Historical Context)</div>
                    <div class="env-body">
                        <p>GAMs were introduced by Hastie and Tibshirani (1986, 1990) as an extension of generalized linear models. The key insight is that the additive structure \\(\\sum_j f_j(x_j)\\) is flexible enough to capture many nonlinear patterns while still being interpretable, since each \\(f_j\\) can be plotted individually. The comprehensive treatment appears in Hastie, Tibshirani, and Friedman (2009), <em>The Elements of Statistical Learning</em>, Chapter 9.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch18-partial-residual',
                    title: 'Partial Residual Plots Revealing Nonlinearity',
                    description: 'Compare linear fit with the true nonlinear relationship using partial residual plots. Adjust the curvature to see how departures from linearity appear in the residuals.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 50, originX: 80, originY: 340 });

                        var curvature = 1.0;
                        var noiseLevel = 0.3;
                        var seed = 42;

                        // Seeded pseudo-random
                        function seededRandom(s) {
                            var x = Math.sin(s) * 10000;
                            return x - Math.floor(x);
                        }

                        // True nonlinear function: f(x) = x + curvature * sin(2x)
                        function trueF(x, curv) {
                            return x + curv * Math.sin(2 * x);
                        }

                        // Generate data
                        function generateData(n, curv, noise) {
                            var xs = [], ys = [];
                            for (var i = 0; i < n; i++) {
                                var xi = 0.5 + (i / (n - 1)) * 7.5;
                                var yi = trueF(xi, curv) + (seededRandom(seed + i * 7) - 0.5) * 2 * noise * 3;
                                xs.push(xi);
                                ys.push(yi);
                            }
                            return { xs: xs, ys: ys };
                        }

                        // OLS fit
                        function olsFit(xs, ys) {
                            var n = xs.length;
                            var mx = VizEngine.mean(xs);
                            var my = VizEngine.mean(ys);
                            var sxy = 0, sxx = 0;
                            for (var i = 0; i < n; i++) {
                                sxy += (xs[i] - mx) * (ys[i] - my);
                                sxx += (xs[i] - mx) * (xs[i] - mx);
                            }
                            var b1 = sxy / sxx;
                            var b0 = my - b1 * mx;
                            return { b0: b0, b1: b1 };
                        }

                        function draw() {
                            viz.clear();

                            var data = generateData(60, curvature, noiseLevel);
                            var xs = data.xs;
                            var ys = data.ys;
                            var fit = olsFit(xs, ys);

                            // Compute residuals and partial residuals
                            var partialRes = [];
                            for (var i = 0; i < xs.length; i++) {
                                var predicted = fit.b0 + fit.b1 * xs[i];
                                var resid = ys[i] - predicted;
                                partialRes.push(resid + fit.b1 * xs[i]);
                            }

                            // Axis labels
                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';

                            // Draw axes manually
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(80, 340);
                            ctx.lineTo(540, 340);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(80, 340);
                            ctx.lineTo(80, 30);
                            ctx.stroke();

                            // X-axis ticks
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = 0; t <= 8; t += 2) {
                                var sx = 80 + t * 50;
                                ctx.fillText(t.toString(), sx, 344);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(sx, 30);
                                ctx.lineTo(sx, 340);
                                ctx.stroke();
                            }

                            // Y-axis ticks
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            var yMin = -2, yMax = 12;
                            for (var yt = 0; yt <= 12; yt += 2) {
                                var sy = 340 - (yt - yMin) / (yMax - yMin) * 310;
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(yt.toString(), 74, sy);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(80, sy);
                                ctx.lineTo(540, sy);
                                ctx.stroke();
                            }

                            function toScreenLocal(x, y) {
                                var px = 80 + x * 50;
                                var py = 340 - (y - yMin) / (yMax - yMin) * 310;
                                return [px, py];
                            }

                            // Draw partial residual points
                            for (var i = 0; i < xs.length; i++) {
                                var pos = toScreenLocal(xs[i], partialRes[i]);
                                ctx.fillStyle = viz.colors.blue + '99';
                                ctx.beginPath();
                                ctx.arc(pos[0], pos[1], 3, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // Draw linear component line
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var p1 = toScreenLocal(0, fit.b1 * 0);
                            var p2 = toScreenLocal(8, fit.b1 * 8);
                            ctx.moveTo(p1[0], p1[1]);
                            ctx.lineTo(p2[0], p2[1]);
                            ctx.stroke();

                            // Draw true function
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var started = false;
                            for (var s = 0; s <= 200; s++) {
                                var xv = 0.5 + s / 200 * 7.5;
                                var yv = trueF(xv, curvature);
                                var pp = toScreenLocal(xv, yv);
                                if (!started) { ctx.moveTo(pp[0], pp[1]); started = true; }
                                else { ctx.lineTo(pp[0], pp[1]); }
                            }
                            ctx.stroke();

                            // Legend
                            viz.screenText('Partial Residual Plot', 310, 16, viz.colors.white, 14, 'center', 'top');
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(350, 38, 16, 3);
                            viz.screenText('Linear fit', 372, 40, viz.colors.orange, 11, 'left', 'middle');
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillRect(350, 54, 16, 3);
                            viz.screenText('True f(x)', 372, 56, viz.colors.green, 11, 'left', 'middle');
                            viz.screenText('x', 540, 355, viz.colors.text, 12, 'right', 'top');
                            viz.screenText('e + bx', 40, 30, viz.colors.text, 12, 'center', 'bottom');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Curvature', 0, 3, curvature, 0.1, function(v) {
                            curvature = v;
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Noise', 0.1, 1.5, noiseLevel, 0.1, function(v) {
                            noiseLevel = v;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Consider a simple linear regression \\(Y = \\beta_0 + \\beta_1 X + \\varepsilon\\) fitted to data where the true relationship is \\(E[Y \\mid X] = 3 + 2\\sin(X)\\). What pattern would you expect to see in (a) the ordinary residual plot \\(e_i\\) versus \\(X_i\\), and (b) the partial residual plot \\(e_i + \\hat{\\beta}_1 X_i\\) versus \\(X_i\\)?',
                    hint: 'Think about what systematic structure the linear fit misses.',
                    solution: '(a) In the ordinary residual plot, the residuals \\(e_i = Y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 X_i\\) would show a sinusoidal pattern. Because the true function involves \\(\\sin(X)\\), the linear fit captures only the average linear trend through the sine curve, leaving periodic curvature in the residuals. (b) The partial residual plot adds back the linear component: \\(e_i + \\hat{\\beta}_1 X_i\\). This plot would display a clear sinusoidal shape centered around the fitted linear slope, directly revealing the nonlinear relationship \\(2\\sin(X)\\) plus the linear trend. The partial residual plot is more informative because it shows the functional form of the missing nonlinearity rather than just the residual deviations.'
                },
                {
                    question: 'Explain why including polynomial terms \\(X^2, X^3, \\ldots, X^k\\) to address nonlinearity can be problematic. Give at least three distinct reasons why a GAM approach may be preferable.',
                    hint: 'Consider issues related to model selection, extrapolation, multicollinearity, and interpretability.',
                    solution: 'Three key problems with polynomial regression: (1) <strong>Degree selection:</strong> The analyst must choose \\(k\\), and the optimal degree is unknown. Underfitting misses the true curvature; overfitting leads to wild oscillations (Runge phenomenon), especially near the boundaries. (2) <strong>Global influence:</strong> Polynomials are global basis functions. Adding or removing a data point at one end of the range can drastically change the fitted curve everywhere, making polynomial fits unstable. (3) <strong>Multicollinearity:</strong> Powers \\(X, X^2, X^3, \\ldots\\) are highly correlated, inflating variance of coefficient estimates and making individual coefficients hard to interpret. GAMs address these issues by using local basis functions (e.g., splines) whose influence is confined to a neighborhood, by automatically selecting the effective degree of smoothness via penalized estimation and cross-validation, and by decomposing the model into interpretable additive components \\(f_j(X_j)\\).'
                }
            ]
        },

        // ============================================================
        // Section 2: The Additive Model Structure
        // ============================================================
        {
            id: 'ch18-sec02',
            title: 'The Additive Model Structure',
            content: `
                <h2>The Additive Model Structure</h2>

                <div class="env-block definition">
                    <div class="env-title">Definition 18.1 (Additive Model)</div>
                    <div class="env-body">
                        <p>An <strong>additive model</strong> specifies the conditional mean of the response \\(Y\\) given predictors \\(X_1, \\ldots, X_p\\) as</p>
                        \\[
                            E[Y \\mid X_1, \\ldots, X_p] = \\alpha + \\sum_{j=1}^{p} f_j(X_j),
                        \\]
                        <p>where \\(\\alpha\\) is an overall intercept and each \\(f_j\\) is a smooth, unspecified function subject to the identifiability constraint \\(E[f_j(X_j)] = 0\\) for all \\(j\\). Errors are assumed to satisfy \\(\\text{Var}(\\varepsilon) = \\sigma^2\\).</p>
                    </div>
                </div>

                <p>The constraint \\(E[f_j(X_j)] = 0\\) is essential for identifiability: without it, one could add a constant to \\(f_1\\) and subtract it from \\(f_2\\) without changing the model fit. In practice, this is enforced by centering each smooth function so that \\(\\sum_{i=1}^n f_j(x_{ij}) = 0\\).</p>

                <div class="env-block remark">
                    <div class="env-title">Remark (Additive Structure as a Middle Ground)</div>
                    <div class="env-body">
                        <p>The additive model sits between two extremes:</p>
                        <ul>
                            <li><strong>Parametric linear model:</strong> \\(E[Y \\mid X] = \\alpha + \\sum_j \\beta_j X_j\\). Fully specified, interpretable, but potentially misspecified.</li>
                            <li><strong>Fully nonparametric model:</strong> \\(E[Y \\mid X] = m(X_1, \\ldots, X_p)\\). Maximally flexible, but suffers from the curse of dimensionality; estimating a general \\(p\\)-dimensional surface requires data that grows exponentially in \\(p\\).</li>
                        </ul>
                        <p>By restricting to an additive structure, the GAM avoids the curse of dimensionality (each \\(f_j\\) is a univariate smooth) while still allowing each predictor to enter nonlinearly.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 18.2 (Smoother Matrix)</div>
                    <div class="env-body">
                        <p>Let \\(\\mathbf{f}_j = (f_j(x_{1j}), \\ldots, f_j(x_{nj}))^\\top\\) be the vector of smooth function evaluations. A <strong>smoother</strong> \\(\\mathcal{S}_j\\) is a linear operator (matrix \\(\\mathbf{S}_j\\)) such that</p>
                        \\[
                            \\hat{\\mathbf{f}}_j = \\mathbf{S}_j \\mathbf{y}^*,
                        \\]
                        <p>where \\(\\mathbf{y}^*\\) is an appropriate partial residual vector. The matrix \\(\\mathbf{S}_j\\) depends on the predictor values \\(x_{1j}, \\ldots, x_{nj}\\) and a smoothing parameter \\(\\lambda_j\\). Examples include cubic smoothing spline smoothers, local polynomial regression (loess), and penalized B-spline (P-spline) smoothers.</p>
                    </div>
                </div>

                <p>In the spline framework that is most commonly used, each \\(f_j\\) is represented as a linear combination of basis functions:</p>
                \\[
                    f_j(x) = \\sum_{k=1}^{K_j} \\beta_{jk} \\, B_{jk}(x),
                \\]
                <p>where \\(B_{jk}\\) are B-spline or thin plate regression spline basis functions. The smoothness of \\(f_j\\) is controlled by a penalty on the integrated squared second derivative:</p>
                \\[
                    \\int \\left[ f_j''(x) \\right]^2 \\, dx = \\boldsymbol{\\beta}_j^\\top \\mathbf{P}_j \\boldsymbol{\\beta}_j,
                \\]
                <p>where \\(\\mathbf{P}_j\\) is the penalty matrix for the \\(j\\)-th smooth. As \\(\\lambda_j \\to 0\\), the smooth interpolates the data; as \\(\\lambda_j \\to \\infty\\), the smooth degenerates to a straight line (for a second-derivative penalty).</p>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 18.1 (Effective Degrees of Freedom)</div>
                    <div class="env-body">
                        <p>For a penalized regression spline smoother with smoother matrix \\(\\mathbf{S}_j(\\lambda_j)\\), the <strong>effective degrees of freedom</strong> (EDF) is defined as</p>
                        \\[
                            \\text{edf}_j = \\operatorname{tr}(\\mathbf{S}_j).
                        \\]
                        <p>The EDF satisfies \\(1 \\leq \\text{edf}_j \\leq K_j\\), where \\(K_j\\) is the dimension of the basis. When \\(\\lambda_j \\to \\infty\\), \\(\\text{edf}_j \\to 1\\) (linear), and when \\(\\lambda_j \\to 0\\), \\(\\text{edf}_j \\to K_j\\) (fully flexible).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-body">
                        <p>The smoother matrix for a penalized spline is \\(\\mathbf{S}_j = \\mathbf{B}_j(\\mathbf{B}_j^\\top \\mathbf{B}_j + \\lambda_j \\mathbf{P}_j)^{-1} \\mathbf{B}_j^\\top\\), where \\(\\mathbf{B}_j\\) is the \\(n \\times K_j\\) basis matrix. Using the identity for traces of projection-like matrices, as \\(\\lambda_j \\to 0\\), \\(\\mathbf{S}_j \\to \\mathbf{B}_j(\\mathbf{B}_j^\\top \\mathbf{B}_j)^{-1} \\mathbf{B}_j^\\top\\) with trace \\(K_j\\). As \\(\\lambda_j \\to \\infty\\), the penalty forces all basis coefficients corresponding to curvature to zero, leaving only the linear component with trace 1 (for a second-order penalty with the constant absorbed into the intercept).</p>
                    </div>
                    <div class="qed">∎</div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Consider an additive model with \\(p = 3\\) predictors and intercept \\(\\alpha\\). How many parameters does one need to specify to fully define the model if each \\(f_j\\) is represented by a cubic spline with \\(K = 10\\) basis functions? Compare this with the number of parameters in a full multivariate cubic tensor-product basis.',
                    hint: 'Count the basis coefficients for the additive model (accounting for the centering constraint) and for the tensor product.',
                    solution: 'In the additive model, each \\(f_j\\) has \\(K = 10\\) basis coefficients, but the centering constraint \\(\\sum_i f_j(x_{ij}) = 0\\) removes one degree of freedom per smooth, leaving \\(10 - 1 = 9\\) free coefficients per smooth. With \\(p = 3\\) smooths and one intercept, the total is \\(1 + 3 \\times 9 = 28\\) parameters. A full tensor-product cubic spline basis in three dimensions would have \\(10^3 = 1000\\) basis functions. The additive model achieves its flexibility with roughly 28 parameters versus 1000 for the full nonparametric fit. This dramatic reduction is the essence of the additive model: it avoids the curse of dimensionality by restricting to additive structure.'
                },
                {
                    question: 'Show that the identifiability constraint \\(E[f_j(X_j)] = 0\\) is necessary. Specifically, if \\(f_1(X_1) + f_2(X_2) = g_1(X_1) + g_2(X_2)\\) for all \\(X_1, X_2\\), and both decompositions have centered components, prove that \\(f_1 = g_1\\) and \\(f_2 = g_2\\).',
                    hint: 'Take expectations with respect to each variable separately.',
                    solution: 'Suppose \\(f_1(X_1) + f_2(X_2) = g_1(X_1) + g_2(X_2)\\) for all \\((X_1, X_2)\\). Then \\(f_1(X_1) - g_1(X_1) = g_2(X_2) - f_2(X_2)\\) for all \\(X_1, X_2\\). The left side depends only on \\(X_1\\), and the right side depends only on \\(X_2\\). For this equality to hold for all values, both sides must equal a constant \\(c\\). So \\(f_1(x) = g_1(x) + c\\) and \\(f_2(x) = g_2(x) - c\\). Now applying the centering constraint: \\(E[f_1(X_1)] = E[g_1(X_1)] + c = 0 + c = c\\). But we also require \\(E[f_1(X_1)] = 0\\), so \\(c = 0\\). Therefore \\(f_1 = g_1\\) and \\(f_2 = g_2\\). Without the centering constraint, the decomposition is only determined up to additive constants.'
                }
            ]
        },

        // ============================================================
        // Section 3: Backfitting and Penalized Estimation
        // ============================================================
        {
            id: 'ch18-sec03',
            title: 'Backfitting and Penalized Estimation',
            content: `
                <h2>Backfitting and Penalized Estimation</h2>

                <p>Given an additive model \\(Y = \\alpha + \\sum_{j=1}^{p} f_j(X_j) + \\varepsilon\\), how do we simultaneously estimate all \\(p\\) smooth functions? There are two main approaches: the <strong>backfitting algorithm</strong> and <strong>penalized regression</strong>.</p>

                <h3>The Backfitting Algorithm</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 18.3 (Backfitting Algorithm)</div>
                    <div class="env-body">
                        <p>The <strong>backfitting algorithm</strong> (Breiman and Friedman, 1985; Hastie and Tibshirani, 1990) iteratively estimates each smooth function by fitting a univariate smoother to the <em>partial residuals</em> with respect to all other smooth functions:</p>
                        <ol>
                            <li>Initialize: \\(\\hat{\\alpha} = \\bar{Y}\\), \\(\\hat{f}_j \\equiv 0\\) for all \\(j\\).</li>
                            <li>Cycle through \\(j = 1, 2, \\ldots, p, 1, 2, \\ldots\\):</li>
                        </ol>
                        \\[
                            \\hat{f}_j \\leftarrow \\mathcal{S}_j \\left( Y - \\hat{\\alpha} - \\sum_{k \\neq j} \\hat{f}_k(X_k) \\right)
                        \\]
                        <ol start="3">
                            <li>Repeat until convergence: \\(\\max_j \\| \\hat{f}_j^{(\\text{new})} - \\hat{f}_j^{(\\text{old})} \\| < \\epsilon\\).</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 18.2 (Convergence of Backfitting)</div>
                    <div class="env-body">
                        <p>If each smoother \\(\\mathcal{S}_j\\) is a symmetric, positive semi-definite linear operator with eigenvalues in \\([0, 1]\\), then the backfitting algorithm converges to a solution of the system of normal equations</p>
                        \\[
                            \\hat{\\mathbf{f}}_j = \\mathbf{S}_j \\left( \\mathbf{y} - \\hat{\\alpha} \\mathbf{1} - \\sum_{k \\neq j} \\hat{\\mathbf{f}}_k \\right), \\quad j = 1, \\ldots, p.
                        \\]
                        <p>Moreover, the solution is unique if the combined smoother matrix \\(\\mathbf{S} = \\sum_j \\mathbf{S}_j - \\sum_{j < k} \\mathbf{S}_j \\mathbf{S}_k + \\cdots\\) is positive definite on the space orthogonal to constants.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition for Backfitting</div>
                    <div class="env-body">
                        <p>Backfitting is a form of <strong>block coordinate descent</strong>. At each step, we hold all smooth functions except \\(f_j\\) fixed, and optimize over \\(f_j\\) alone. Because each univariate smooth is a well-understood problem (e.g., a cubic smoothing spline fit), the iteration decomposes a high-dimensional problem into a sequence of one-dimensional problems. Convergence is typically rapid, often requiring fewer than 10 cycles.</p>
                    </div>
                </div>

                <h3>Penalized Regression Approach</h3>

                <p>An alternative (and now more common) approach treats the entire additive model as a single penalized regression problem. Represent each \\(f_j\\) in a spline basis:</p>
                \\[
                    f_j(x) = \\sum_{k=1}^{K_j} \\beta_{jk} B_{jk}(x).
                \\]
                <p>Stack the basis matrices into a combined design matrix \\(\\mathbf{X} = [\\mathbf{1} \\mid \\mathbf{B}_1 \\mid \\cdots \\mid \\mathbf{B}_p]\\) and form the block-diagonal penalty matrix \\(\\mathbf{P} = \\text{blockdiag}(\\mathbf{0}, \\lambda_1 \\mathbf{P}_1, \\ldots, \\lambda_p \\mathbf{P}_p)\\). The penalized least squares objective is:</p>
                \\[
                    \\| \\mathbf{y} - \\mathbf{X} \\boldsymbol{\\beta} \\|^2 + \\boldsymbol{\\beta}^\\top \\mathbf{P} \\boldsymbol{\\beta}.
                \\]

                <div class="env-block theorem">
                    <div class="env-title">Theorem 18.3 (Penalized Least Squares Solution)</div>
                    <div class="env-body">
                        <p>The minimizer of the penalized least squares criterion is</p>
                        \\[
                            \\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^\\top \\mathbf{X} + \\mathbf{P})^{-1} \\mathbf{X}^\\top \\mathbf{y},
                        \\]
                        <p>and the fitted values are \\(\\hat{\\mathbf{y}} = \\mathbf{X} \\hat{\\boldsymbol{\\beta}} = \\mathbf{A} \\mathbf{y}\\), where the hat matrix is \\(\\mathbf{A} = \\mathbf{X}(\\mathbf{X}^\\top \\mathbf{X} + \\mathbf{P})^{-1} \\mathbf{X}^\\top\\).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Backfitting vs. Penalized Regression)</div>
                    <div class="env-body">
                        <p>Both approaches yield the same solution when the smoothers are linear and derived from the same penalty structure. The penalized regression approach has the advantage of fitting all smoothing parameters simultaneously (via GCV or REML), whereas classical backfitting treats the smoothing parameters as fixed. Modern GAM software (e.g., R's <code>mgcv</code> package by Simon Wood) uses the penalized regression framework almost exclusively.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch18-backfitting-animation',
                    title: 'Backfitting Iteration Converging to Solution',
                    description: 'Watch the backfitting algorithm iteratively refine two smooth function estimates. Step through iterations to see convergence.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 1, originX: 0, originY: 0 });

                        // True functions
                        function f1True(x) { return 2 * Math.sin(1.5 * x); }
                        function f2True(x) { return 0.8 * x - 0.1 * x * x; }

                        // Generate data
                        var n = 80;
                        var x1 = [], x2 = [], y = [];
                        for (var i = 0; i < n; i++) {
                            var u1 = 0.5 + 5.5 * (i + 0.5) / n;
                            var u2 = 0.3 + 5.7 * ((i * 7 + 3) % n) / n;
                            x1.push(u1);
                            x2.push(u2);
                            var noise = VizEngine.randomNormal(0, 0.5);
                            y.push(f1True(u1) + f2True(u2) + noise);
                        }

                        var alpha = VizEngine.mean(y);

                        // Simple Nadaraya-Watson smoother
                        function smooth(xvals, residuals, bandwidth) {
                            var sortIdx = [];
                            for (var i = 0; i < xvals.length; i++) sortIdx.push(i);
                            sortIdx.sort(function(a, b) { return xvals[a] - xvals[b]; });

                            var fitted = new Array(xvals.length);
                            for (var i = 0; i < xvals.length; i++) {
                                var x0 = xvals[i];
                                var wSum = 0, wySum = 0;
                                for (var j = 0; j < xvals.length; j++) {
                                    var d = (xvals[j] - x0) / bandwidth;
                                    var w = Math.exp(-0.5 * d * d);
                                    wSum += w;
                                    wySum += w * residuals[j];
                                }
                                fitted[i] = wSum > 0 ? wySum / wSum : 0;
                            }
                            // Center
                            var m = VizEngine.mean(fitted);
                            for (var i = 0; i < fitted.length; i++) fitted[i] -= m;
                            return fitted;
                        }

                        // Run backfitting for maxIter iterations, store history
                        var maxIter = 20;
                        var bw = 0.8;
                        var f1History = [];
                        var f2History = [];

                        var f1Est = new Array(n).fill(0);
                        var f2Est = new Array(n).fill(0);
                        f1History.push(f1Est.slice());
                        f2History.push(f2Est.slice());

                        for (var iter = 0; iter < maxIter; iter++) {
                            // Update f1: partial residuals wrt f2
                            var pRes1 = [];
                            for (var i = 0; i < n; i++) {
                                pRes1.push(y[i] - alpha - f2Est[i]);
                            }
                            f1Est = smooth(x1, pRes1, bw);

                            // Update f2: partial residuals wrt f1
                            var pRes2 = [];
                            for (var i = 0; i < n; i++) {
                                pRes2.push(y[i] - alpha - f1Est[i]);
                            }
                            f2Est = smooth(x2, pRes2, bw);

                            f1History.push(f1Est.slice());
                            f2History.push(f2Est.slice());
                        }

                        var currentIter = 0;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Layout: two panels side by side
                            var panelW = 260, panelH = 320;
                            var leftX = 30, rightX = 300;
                            var topY = 50;

                            // Title
                            viz.screenText('Backfitting: Iteration ' + currentIter, 280, 18, viz.colors.white, 14, 'center', 'top');

                            // --- Left panel: f1 ---
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(leftX, topY, panelW, panelH);

                            viz.screenText('f1(x1)', leftX + panelW / 2, topY - 8, viz.colors.blue, 12, 'center', 'bottom');

                            var x1Min = 0, x1Max = 6.5, yMin = -4, yMax = 4;
                            function toP1(xv, yv) {
                                var px = leftX + (xv - x1Min) / (x1Max - x1Min) * panelW;
                                var py = topY + panelH - (yv - yMin) / (yMax - yMin) * panelH;
                                return [px, py];
                            }

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.3;
                            for (var g = -3; g <= 3; g++) {
                                var gp = toP1(x1Min, g);
                                ctx.beginPath(); ctx.moveTo(leftX, gp[1]); ctx.lineTo(leftX + panelW, gp[1]); ctx.stroke();
                            }

                            // Zero line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 0.8;
                            var z1 = toP1(0, 0);
                            ctx.beginPath(); ctx.moveTo(leftX, z1[1]); ctx.lineTo(leftX + panelW, z1[1]); ctx.stroke();

                            // True f1 curve
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([5, 3]);
                            ctx.beginPath();
                            var started = false;
                            for (var s = 0; s <= 100; s++) {
                                var xv = x1Min + s / 100 * (x1Max - x1Min);
                                var yv = f1True(xv);
                                // Center f1True relative to data
                                var pp = toP1(xv, yv);
                                if (pp[1] < topY || pp[1] > topY + panelH) { started = false; continue; }
                                if (!started) { ctx.moveTo(pp[0], pp[1]); started = true; }
                                else ctx.lineTo(pp[0], pp[1]);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Current estimate
                            var f1Now = f1History[currentIter];
                            // Sort by x1 for plotting
                            var idx1 = [];
                            for (var i = 0; i < n; i++) idx1.push(i);
                            idx1.sort(function(a, b) { return x1[a] - x1[b]; });

                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            started = false;
                            for (var si = 0; si < idx1.length; si++) {
                                var ii = idx1[si];
                                var pp = toP1(x1[ii], f1Now[ii]);
                                if (pp[1] < topY || pp[1] > topY + panelH) { started = false; continue; }
                                if (!started) { ctx.moveTo(pp[0], pp[1]); started = true; }
                                else ctx.lineTo(pp[0], pp[1]);
                            }
                            ctx.stroke();

                            // --- Right panel: f2 ---
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(rightX, topY, panelW, panelH);

                            viz.screenText('f2(x2)', rightX + panelW / 2, topY - 8, viz.colors.orange, 12, 'center', 'bottom');

                            var x2Min = 0, x2Max = 6.5;
                            function toP2(xv, yv) {
                                var px = rightX + (xv - x2Min) / (x2Max - x2Min) * panelW;
                                var py = topY + panelH - (yv - yMin) / (yMax - yMin) * panelH;
                                return [px, py];
                            }

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.3;
                            for (var g = -3; g <= 3; g++) {
                                var gp = toP2(x2Min, g);
                                ctx.beginPath(); ctx.moveTo(rightX, gp[1]); ctx.lineTo(rightX + panelW, gp[1]); ctx.stroke();
                            }

                            // Zero line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 0.8;
                            var z2 = toP2(0, 0);
                            ctx.beginPath(); ctx.moveTo(rightX, z2[1]); ctx.lineTo(rightX + panelW, z2[1]); ctx.stroke();

                            // True f2 curve
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([5, 3]);
                            ctx.beginPath();
                            started = false;
                            for (var s = 0; s <= 100; s++) {
                                var xv = x2Min + s / 100 * (x2Max - x2Min);
                                var yv = f2True(xv);
                                var pp = toP2(xv, yv);
                                if (pp[1] < topY || pp[1] > topY + panelH) { started = false; continue; }
                                if (!started) { ctx.moveTo(pp[0], pp[1]); started = true; }
                                else ctx.lineTo(pp[0], pp[1]);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Current estimate
                            var f2Now = f2History[currentIter];
                            var idx2 = [];
                            for (var i = 0; i < n; i++) idx2.push(i);
                            idx2.sort(function(a, b) { return x2[a] - x2[b]; });

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            started = false;
                            for (var si = 0; si < idx2.length; si++) {
                                var ii = idx2[si];
                                var pp = toP2(x2[ii], f2Now[ii]);
                                if (pp[1] < topY || pp[1] > topY + panelH) { started = false; continue; }
                                if (!started) { ctx.moveTo(pp[0], pp[1]); started = true; }
                                else ctx.lineTo(pp[0], pp[1]);
                            }
                            ctx.stroke();

                            // Legend
                            ctx.setLineDash([5, 3]);
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(70, 388); ctx.lineTo(90, 388); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('True', 95, 388, viz.colors.green, 11, 'left', 'middle');

                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(140, 388); ctx.lineTo(160, 388); ctx.stroke();
                            viz.screenText('Estimate', 165, 388, viz.colors.blue, 11, 'left', 'middle');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Iteration', 0, maxIter, 0, 1, function(v) {
                            currentIter = Math.round(v);
                            draw();
                        });

                        VizEngine.createButton(controls, 'Animate', function() {
                            currentIter = 0;
                            var interval = setInterval(function() {
                                currentIter++;
                                if (currentIter > maxIter) {
                                    clearInterval(interval);
                                    return;
                                }
                                draw();
                            }, 300);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Consider a two-predictor additive model \\(Y = \\alpha + f_1(X_1) + f_2(X_2) + \\varepsilon\\). Suppose \\(X_1\\) and \\(X_2\\) are orthogonal (uncorrelated) in the sample. Show that the backfitting algorithm converges in exactly one cycle.',
                    hint: 'When predictors are orthogonal, the smoother for \\(X_1\\) does not change the partial residuals relevant to \\(X_2\\) and vice versa.',
                    solution: 'When \\(X_1\\) and \\(X_2\\) are orthogonal in the sample, the smoother matrices satisfy \\(\\mathbf{S}_1 \\mathbf{S}_2 = \\mathbf{0}\\) (or more precisely, the smoothers project onto orthogonal subspaces). In the first pass, \\(\\hat{f}_1\\) is obtained by smoothing \\(Y - \\bar{Y}\\) against \\(X_1\\). Because \\(X_1 \\perp X_2\\), the component of \\(Y\\) that depends on \\(X_2\\) is orthogonal to the space spanned by \\(X_1\\), so it does not affect the smooth of \\(f_1\\). Similarly, \\(\\hat{f}_2\\) is obtained by smoothing \\(Y - \\bar{Y} - \\hat{f}_1\\) against \\(X_2\\), and since \\(\\hat{f}_1\\) lies in the column space of \\(\\mathbf{S}_1\\) which is orthogonal to \\(X_2\\), we get the same result as if we had smoothed \\(Y - \\bar{Y}\\) directly. In the second cycle, the partial residuals are unchanged, so the algorithm has converged. This shows that orthogonality decouples the estimation of the two smooths.'
                },
                {
                    question: 'Write out the penalized least squares criterion for a GAM with two smooths, each using a cubic B-spline basis with \\(K_1 = 8\\) and \\(K_2 = 12\\) basis functions. How many total parameters are estimated? What is the dimension of the penalty matrix?',
                    hint: 'Include the intercept in the design matrix.',
                    solution: 'The combined parameter vector is \\(\\boldsymbol{\\beta} = (\\alpha, \\boldsymbol{\\beta}_1^\\top, \\boldsymbol{\\beta}_2^\\top)^\\top\\) with \\(1 + 8 + 12 = 21\\) parameters. The design matrix is \\(\\mathbf{X} = [\\mathbf{1} \\mid \\mathbf{B}_1 \\mid \\mathbf{B}_2]\\), which is \\(n \\times 21\\). The block-diagonal penalty matrix is \\(\\mathbf{P} = \\text{blockdiag}(0, \\lambda_1 \\mathbf{P}_1, \\lambda_2 \\mathbf{P}_2)\\), a \\(21 \\times 21\\) matrix where the \\((1,1)\\) entry is 0 (no penalty on the intercept), the \\(8 \\times 8\\) block \\(\\lambda_1 \\mathbf{P}_1\\) penalizes the curvature of \\(f_1\\), and the \\(12 \\times 12\\) block \\(\\lambda_2 \\mathbf{P}_2\\) penalizes the curvature of \\(f_2\\). The criterion is \\(\\|\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}\\|^2 + \\boldsymbol{\\beta}^\\top \\mathbf{P} \\boldsymbol{\\beta} = \\sum_{i=1}^n (y_i - \\alpha - \\sum_{k=1}^{8} \\beta_{1k} B_{1k}(x_{i1}) - \\sum_{k=1}^{12} \\beta_{2k} B_{2k}(x_{i2}))^2 + \\lambda_1 \\boldsymbol{\\beta}_1^\\top \\mathbf{P}_1 \\boldsymbol{\\beta}_1 + \\lambda_2 \\boldsymbol{\\beta}_2^\\top \\mathbf{P}_2 \\boldsymbol{\\beta}_2\\).'
                }
            ]
        },

        // ============================================================
        // Section 4: Choosing Smoothing Parameters
        // ============================================================
        {
            id: 'ch18-sec04',
            title: 'Choosing Smoothing Parameters',
            content: `
                <h2>Choosing Smoothing Parameters</h2>

                <p>The smoothing parameters \\(\\lambda_1, \\ldots, \\lambda_p\\) control the trade-off between fidelity to the data and smoothness of the estimated functions. Choosing these parameters is the most critical practical decision in fitting a GAM.</p>

                <h3>Generalized Cross-Validation (GCV)</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 18.4 (GCV Score)</div>
                    <div class="env-body">
                        <p>The <strong>generalized cross-validation</strong> score for a GAM with hat matrix \\(\\mathbf{A}(\\boldsymbol{\\lambda})\\) is</p>
                        \\[
                            \\text{GCV}(\\boldsymbol{\\lambda}) = \\frac{n \\sum_{i=1}^n (y_i - \\hat{y}_i)^2}{\\left[ n - \\operatorname{tr}(\\mathbf{A}) \\right]^2} = \\frac{n \\cdot \\text{RSS}}{(n - \\text{edf})^2},
                        \\]
                        <p>where \\(\\text{edf} = \\operatorname{tr}(\\mathbf{A})\\) is the total effective degrees of freedom. GCV is a rotation-invariant approximation to leave-one-out cross-validation.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 18.4 (GCV as Proxy for Prediction Error)</div>
                    <div class="env-body">
                        <p>Under the model \\(\\mathbf{y} = \\boldsymbol{\\mu} + \\boldsymbol{\\varepsilon}\\) with \\(\\boldsymbol{\\varepsilon} \\sim (\\mathbf{0}, \\sigma^2 \\mathbf{I})\\), the expected GCV score satisfies</p>
                        \\[
                            E[\\text{GCV}(\\boldsymbol{\\lambda})] \\approx \\frac{1}{n} \\sum_{i=1}^{n} E[(\\hat{y}_i^{(-i)} - \\mu_i)^2] + \\sigma^2,
                        \\]
                        <p>where \\(\\hat{y}_i^{(-i)}\\) is the leave-one-out prediction. Thus minimizing GCV approximately minimizes the average squared prediction error.</p>
                    </div>
                </div>

                <h3>Restricted Maximum Likelihood (REML)</h3>

                <p>An alternative approach treats the spline coefficients as random effects and selects \\(\\boldsymbol{\\lambda}\\) by maximizing the restricted log-likelihood:</p>
                \\[
                    \\ell_{\\text{REML}}(\\boldsymbol{\\lambda}, \\sigma^2) = -\\frac{1}{2} \\left[ (n - p^*) \\log(2\\pi\\sigma^2) + \\log|\\mathbf{X}^\\top \\mathbf{X} + \\mathbf{P}| - \\log|\\mathbf{P}^+| + \\frac{1}{\\sigma^2} \\mathbf{y}^\\top (\\mathbf{I} - \\mathbf{A}) \\mathbf{y} \\right],
                \\]
                <p>where \\(\\mathbf{P}^+\\) denotes the pseudo-determinant of \\(\\mathbf{P}\\) (product of nonzero eigenvalues) and \\(p^*\\) is the number of unpenalized parameters.</p>

                <div class="env-block remark">
                    <div class="env-title">Remark (GCV vs. REML)</div>
                    <div class="env-body">
                        <p>GCV has a tendency to <strong>undersmooth</strong> in some situations, particularly with small samples or when there are multiple smoothing parameters. REML is generally more stable and is the default in modern implementations such as <code>mgcv::gam()</code>. The mixed model connection (viewing smooth penalties as random effect precision matrices) also provides a principled framework for approximate confidence intervals via the Bayesian posterior of the penalized coefficients.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 18.2 (Smoothing Parameter Behavior)</div>
                    <div class="env-body">
                        <p>For a single smooth \\(f(x)\\) with \\(n = 100\\) observations, the GCV score as a function of \\(\\log(\\lambda)\\) typically has a bowl shape:</p>
                        <ul>
                            <li>At \\(\\lambda \\approx 0\\): near-interpolation, RSS is small but edf is large, making the denominator small and GCV large (overfitting).</li>
                            <li>At the minimum of GCV: optimal trade-off between bias and variance.</li>
                            <li>At \\(\\lambda \\to \\infty\\): the fit degenerates to a straight line, RSS grows, and GCV increases again (underfitting).</li>
                        </ul>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch18-gcv-score',
                    title: 'GCV Score as Function of Smoothing Parameter',
                    description: 'Explore how the GCV score changes with the smoothing parameter. The left panel shows the fitted curve; the right panel shows the GCV landscape.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 1, originX: 0, originY: 0 });

                        // True function
                        function fTrue(x) {
                            return 2 * Math.sin(1.2 * x) + 0.5 * Math.cos(2.5 * x);
                        }

                        // Generate data
                        var n = 60;
                        var xData = [], yData = [];
                        for (var i = 0; i < n; i++) {
                            var xi = 0.3 + 6.0 * i / (n - 1);
                            xData.push(xi);
                            yData.push(fTrue(xi) + VizEngine.randomNormal(0, 0.6));
                        }

                        // Nadaraya-Watson smoother with given bandwidth
                        function nwSmooth(xData, yData, bandwidth, xEval) {
                            var fitted = [];
                            for (var e = 0; e < xEval.length; e++) {
                                var x0 = xEval[e];
                                var wSum = 0, wySum = 0;
                                for (var j = 0; j < xData.length; j++) {
                                    var d = (xData[j] - x0) / bandwidth;
                                    var w = Math.exp(-0.5 * d * d);
                                    wSum += w;
                                    wySum += w * yData[j];
                                }
                                fitted.push(wSum > 0 ? wySum / wSum : 0);
                            }
                            return fitted;
                        }

                        // Compute approximate GCV for a given bandwidth
                        function computeGCV(bw) {
                            var fitted = nwSmooth(xData, yData, bw, xData);
                            var rss = 0;
                            // Approximate edf using the diagonal of the smoother matrix
                            var traceS = 0;
                            for (var i = 0; i < n; i++) {
                                rss += (yData[i] - fitted[i]) * (yData[i] - fitted[i]);
                                // Approximate S_ii by kernel weight ratio
                                var x0 = xData[i];
                                var wSum = 0;
                                var wi = 0;
                                for (var j = 0; j < n; j++) {
                                    var d = (xData[j] - x0) / bw;
                                    var w = Math.exp(-0.5 * d * d);
                                    wSum += w;
                                    if (j === i) wi = w;
                                }
                                traceS += wi / wSum;
                            }
                            var denom = (1 - traceS / n);
                            if (denom < 0.01) denom = 0.01;
                            return rss / n / (denom * denom);
                        }

                        // Precompute GCV for a range of bandwidths
                        var logLamMin = -2.5, logLamMax = 1.5;
                        var nGCV = 80;
                        var gcvVals = [], bwVals = [];
                        for (var g = 0; g <= nGCV; g++) {
                            var logLam = logLamMin + g / nGCV * (logLamMax - logLamMin);
                            var bw = Math.exp(logLam);
                            bwVals.push(bw);
                            gcvVals.push(computeGCV(bw));
                        }

                        var currentLogLam = 0;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var bw = Math.exp(currentLogLam);

                            // --- Left panel: fitted curve ---
                            var lx = 30, ly = 40, lw = 240, lh = 310;
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(lx, ly, lw, lh);

                            viz.screenText('Fitted Curve (bw=' + bw.toFixed(2) + ')', lx + lw / 2, ly - 10, viz.colors.white, 11, 'center', 'bottom');

                            var xMin = 0, xMax = 7, yMin = -4, yMax = 4;
                            function toLeft(xv, yv) {
                                return [lx + (xv - xMin) / (xMax - xMin) * lw,
                                        ly + lh - (yv - yMin) / (yMax - yMin) * lh];
                            }

                            // Data points
                            for (var i = 0; i < n; i++) {
                                var pp = toLeft(xData[i], yData[i]);
                                if (pp[1] >= ly && pp[1] <= ly + lh) {
                                    ctx.fillStyle = viz.colors.blue + '66';
                                    ctx.beginPath();
                                    ctx.arc(pp[0], pp[1], 2.5, 0, Math.PI * 2);
                                    ctx.fill();
                                }
                            }

                            // True function
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            var started = false;
                            for (var s = 0; s <= 120; s++) {
                                var xv = xMin + s / 120 * (xMax - xMin);
                                var yv = fTrue(xv);
                                var pp = toLeft(xv, yv);
                                if (pp[1] < ly || pp[1] > ly + lh) { started = false; continue; }
                                if (!started) { ctx.moveTo(pp[0], pp[1]); started = true; }
                                else ctx.lineTo(pp[0], pp[1]);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Smooth estimate
                            var xEval = [];
                            for (var s = 0; s <= 120; s++) xEval.push(xMin + 0.3 + s / 120 * 5.7);
                            var fHat = nwSmooth(xData, yData, bw, xEval);

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            started = false;
                            for (var s = 0; s < xEval.length; s++) {
                                var pp = toLeft(xEval[s], fHat[s]);
                                if (pp[1] < ly || pp[1] > ly + lh) { started = false; continue; }
                                if (!started) { ctx.moveTo(pp[0], pp[1]); started = true; }
                                else ctx.lineTo(pp[0], pp[1]);
                            }
                            ctx.stroke();

                            // --- Right panel: GCV ---
                            var rx = 310, ry = 40, rw = 220, rh = 310;
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(rx, ry, rw, rh);

                            viz.screenText('GCV Score', rx + rw / 2, ry - 10, viz.colors.white, 11, 'center', 'bottom');

                            var gcvMin = Infinity, gcvMax = -Infinity;
                            for (var g = 0; g < gcvVals.length; g++) {
                                if (gcvVals[g] < gcvMin) gcvMin = gcvVals[g];
                                if (gcvVals[g] > gcvMax) gcvMax = gcvVals[g];
                            }
                            // Cap gcvMax for display
                            gcvMax = Math.min(gcvMax, gcvMin * 8);
                            var gcvRange = gcvMax - gcvMin;
                            gcvMin -= gcvRange * 0.05;
                            gcvMax += gcvRange * 0.05;

                            function toRight(ll, gv) {
                                return [rx + (ll - logLamMin) / (logLamMax - logLamMin) * rw,
                                        ry + rh - (gv - gcvMin) / (gcvMax - gcvMin) * rh];
                            }

                            // GCV curve
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            started = false;
                            for (var g = 0; g < gcvVals.length; g++) {
                                var gv = Math.min(gcvVals[g], gcvMax);
                                var ll = logLamMin + g / nGCV * (logLamMax - logLamMin);
                                var pp = toRight(ll, gv);
                                if (pp[1] < ry || pp[1] > ry + rh) { started = false; continue; }
                                if (!started) { ctx.moveTo(pp[0], pp[1]); started = true; }
                                else ctx.lineTo(pp[0], pp[1]);
                            }
                            ctx.stroke();

                            // Current position marker
                            var curGCV = computeGCV(bw);
                            var curGCVDisplay = Math.min(curGCV, gcvMax);
                            var mp = toRight(currentLogLam, curGCVDisplay);
                            if (mp[1] >= ry && mp[1] <= ry + rh) {
                                ctx.fillStyle = viz.colors.red;
                                ctx.beginPath();
                                ctx.arc(mp[0], mp[1], 5, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // Vertical line at current
                            ctx.strokeStyle = viz.colors.red + '66';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            ctx.moveTo(mp[0], ry);
                            ctx.lineTo(mp[0], ry + rh);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Axis labels
                            viz.screenText('log(bw)', rx + rw / 2, ry + rh + 14, viz.colors.text, 10, 'center', 'top');

                            // Legend bottom
                            ctx.setLineDash([4, 3]);
                            ctx.strokeStyle = viz.colors.green;
                            ctx.beginPath(); ctx.moveTo(50, 380); ctx.lineTo(70, 380); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('True', 75, 380, viz.colors.green, 10, 'left', 'middle');

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(120, 380); ctx.lineTo(140, 380); ctx.stroke();
                            viz.screenText('Fit', 145, 380, viz.colors.orange, 10, 'left', 'middle');

                            viz.screenText('GCV = ' + curGCV.toFixed(3), rx + rw / 2, ry + rh + 28, viz.colors.teal, 10, 'center', 'top');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'log(bandwidth)', -2.5, 1.5, 0, 0.05, function(v) {
                            currentLogLam = v;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Derive the GCV formula starting from the leave-one-out cross-validation score. The LOO-CV score is \\(\\text{CV} = \\frac{1}{n} \\sum_{i=1}^n (y_i - \\hat{y}_i^{(-i)})^2\\). Using the shortcut formula \\(y_i - \\hat{y}_i^{(-i)} = \\frac{y_i - \\hat{y}_i}{1 - A_{ii}}\\), show how replacing \\(A_{ii}\\) by its average \\(\\operatorname{tr}(\\mathbf{A})/n\\) yields the GCV criterion.',
                    hint: 'Start with the LOO shortcut and apply the approximation uniformly.',
                    solution: 'The LOO-CV score with the shortcut formula is \\(\\text{CV} = \\frac{1}{n} \\sum_{i=1}^n \\left( \\frac{y_i - \\hat{y}_i}{1 - A_{ii}} \\right)^2\\). The diagonal elements \\(A_{ii}\\) of the hat matrix (leverage values) vary across observations. The GCV approximation replaces each \\(A_{ii}\\) with its average \\(\\bar{A} = \\operatorname{tr}(\\mathbf{A})/n\\): \\(\\text{GCV} = \\frac{1}{n} \\sum_{i=1}^n \\left( \\frac{y_i - \\hat{y}_i}{1 - \\operatorname{tr}(\\mathbf{A})/n} \\right)^2 = \\frac{\\frac{1}{n} \\sum_{i=1}^n (y_i - \\hat{y}_i)^2}{(1 - \\operatorname{tr}(\\mathbf{A})/n)^2} = \\frac{n \\cdot \\text{RSS}}{(n - \\text{edf})^2}\\). This approximation is computationally attractive because it requires only the trace of \\(\\mathbf{A}\\) rather than all \\(n\\) diagonal elements, and it is invariant under rotation of the response vector.'
                },
                {
                    question: 'Explain the connection between penalized spline estimation in a GAM and mixed effects models. Specifically, show how the penalty \\(\\lambda \\boldsymbol{\\beta}^\\top \\mathbf{P} \\boldsymbol{\\beta}\\) can be interpreted as a normal prior on the spline coefficients, and explain why REML is a natural criterion for selecting \\(\\lambda\\).',
                    hint: 'Write the penalized likelihood as a marginal likelihood and identify the variance components.',
                    solution: 'The penalized log-likelihood \\(-\\frac{1}{2\\sigma^2} \\|\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}\\|^2 - \\frac{\\lambda}{2\\sigma^2} \\boldsymbol{\\beta}^\\top \\mathbf{P} \\boldsymbol{\\beta}\\) is equivalent to the log-posterior of \\(\\boldsymbol{\\beta}\\) under the model \\(\\mathbf{y} \\mid \\boldsymbol{\\beta} \\sim N(\\mathbf{X}\\boldsymbol{\\beta}, \\sigma^2 \\mathbf{I})\\) with a (possibly improper) normal prior \\(\\boldsymbol{\\beta} \\sim N(\\mathbf{0}, \\sigma^2 \\lambda^{-1} \\mathbf{P}^{-})\\), where \\(\\mathbf{P}^{-}\\) is a generalized inverse. This is precisely a mixed model: the unpenalized coefficients (intercept, linear terms) are fixed effects, and the penalized spline coefficients are random effects with precision \\(\\lambda \\mathbf{P}\\). The smoothing parameter \\(\\lambda\\) plays the role of the ratio \\(\\sigma^2 / \\tau^2\\), where \\(\\tau^2\\) is the random effect variance. REML estimates variance components by maximizing the likelihood after integrating out the fixed effects, which avoids the downward bias of ML. This is exactly the right criterion for selecting \\(\\lambda\\), as it produces more stable, less variable smoothing parameter estimates than GCV.'
                }
            ]
        },

        // ============================================================
        // Section 5: Multivariate Smooths and Interactions
        // ============================================================
        {
            id: 'ch18-sec05',
            title: 'Multivariate Smooths and Interactions',
            content: `
                <h2>Multivariate Smooths and Interactions</h2>

                <p>The basic additive model assumes no interactions between predictors: each covariate contributes independently through its own smooth function. This restriction can be relaxed by including multivariate smooth terms.</p>

                <h3>Tensor Product Smooths</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 18.5 (Tensor Product Smooth)</div>
                    <div class="env-body">
                        <p>A <strong>tensor product smooth</strong> of two variables \\(X_1\\) and \\(X_2\\) is defined as</p>
                        \\[
                            f_{12}(x_1, x_2) = \\sum_{j=1}^{K_1} \\sum_{k=1}^{K_2} \\beta_{jk} \\, B_{1j}(x_1) \\, B_{2k}(x_2),
                        \\]
                        <p>where \\(\\{B_{1j}\\}\\) and \\(\\{B_{2k}\\}\\) are marginal basis functions. The tensor product basis is constructed by taking all pairwise products of the marginal bases, giving \\(K_1 \\cdot K_2\\) basis functions in total.</p>
                    </div>
                </div>

                <p>The corresponding penalty for a tensor product smooth is more subtle than for a univariate smooth. We need to penalize lack of smoothness in both directions:</p>
                \\[
                    J(f_{12}) = \\lambda_1 \\int\\int \\left( \\frac{\\partial^2 f_{12}}{\\partial x_1^2} \\right)^2 dx_1 \\, dx_2 + \\lambda_2 \\int\\int \\left( \\frac{\\partial^2 f_{12}}{\\partial x_2^2} \\right)^2 dx_1 \\, dx_2.
                \\]

                <div class="env-block remark">
                    <div class="env-title">Remark (Tensor Product vs. Isotropic Smooths)</div>
                    <div class="env-body">
                        <p>There is an important distinction between <strong>tensor product smooths</strong> and <strong>isotropic smooths</strong> (e.g., thin plate regression splines applied to multiple variables):</p>
                        <ul>
                            <li><strong>Isotropic smooths</strong> treat all inputs on the same scale. They are appropriate when the variables are measured in comparable units (e.g., spatial coordinates in meters). The penalty is based on Euclidean distance in the joint space.</li>
                            <li><strong>Tensor product smooths</strong> allow different amounts of smoothness in different directions and are scale-invariant. They are appropriate when variables are measured in different units (e.g., temperature in Celsius and humidity in percent).</li>
                        </ul>
                        <p>In R's <code>mgcv</code>, <code>te(x1, x2)</code> specifies a tensor product smooth, while <code>s(x1, x2)</code> specifies an isotropic smooth.</p>
                    </div>
                </div>

                <h3>Decomposing Interactions</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 18.6 (ANOVA Decomposition for Smooths)</div>
                    <div class="env-body">
                        <p>A tensor product smooth \\(f_{12}(x_1, x_2)\\) can be decomposed as</p>
                        \\[
                            f_{12}(x_1, x_2) = f_1(x_1) + f_2(x_2) + f_{12}^{\\text{int}}(x_1, x_2),
                        \\]
                        <p>where \\(f_1\\) and \\(f_2\\) are the main effects and \\(f_{12}^{\\text{int}}\\) is the interaction (the part that cannot be expressed as a sum of univariate functions). In <code>mgcv</code>, the <code>ti(x1, x2)</code> basis explicitly separates the interaction component, enabling significance testing of whether the interaction is needed.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 18.3 (Spatial-Temporal Interaction)</div>
                    <div class="env-body">
                        <p>In an environmental study, daily ozone concentration may depend on both temperature and wind speed. A model with main effects plus interaction can be written as:</p>
                        \\[
                            E[\\text{ozone}] = \\alpha + f_1(\\text{temp}) + f_2(\\text{wind}) + f_{12}^{\\text{int}}(\\text{temp}, \\text{wind}).
                        \\]
                        <p>The interaction term \\(f_{12}^{\\text{int}}\\) captures the fact that the effect of temperature on ozone may differ at different wind speeds. Testing whether the interaction is needed involves comparing the model with and without the \\(f_{12}^{\\text{int}}\\) term using an approximate F-test based on the difference in effective degrees of freedom.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 18.5 (Curse of Dimensionality for Smooths)</div>
                    <div class="env-body">
                        <p>For a \\(d\\)-dimensional smooth estimated with \\(n\\) observations, the optimal convergence rate for the integrated squared error is \\(O(n^{-4/(4+d)})\\) under a second-order smoothness assumption. Specifically:</p>
                        <ul>
                            <li>\\(d = 1\\): convergence rate \\(n^{-4/5}\\)</li>
                            <li>\\(d = 2\\): convergence rate \\(n^{-2/3}\\)</li>
                            <li>\\(d = 3\\): convergence rate \\(n^{-4/7}\\)</li>
                        </ul>
                        <p>This rapid degradation with dimension \\(d\\) means that multivariate smooths are practical only for \\(d \\leq 3\\) or \\(4\\) with typical sample sizes.</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning (Identifiability with Overlapping Smooths)</div>
                    <div class="env-body">
                        <p>Including both main effect smooths \\(f_1(x_1)\\) and \\(f_2(x_2)\\) alongside a full tensor product smooth \\(f_{12}(x_1, x_2)\\) creates identifiability problems, because the main effects appear in both the individual smooths and the tensor product. Use <code>ti()</code> for the interaction component only, or use <code>te()</code> alone without separate main effects.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'A tensor product smooth of \\(X_1\\) and \\(X_2\\) uses marginal bases of dimensions \\(K_1 = 6\\) and \\(K_2 = 8\\). (a) How many basis functions does the tensor product have? (b) How many parameters describe the pure interaction \\(f_{12}^{\\text{int}}(x_1, x_2)\\) in the ANOVA decomposition, given that the main effects \\(f_1\\) and \\(f_2\\) account for \\(K_1 + K_2 - 1\\) parameters (after centering)?',
                    hint: 'The interaction is everything in the tensor product that cannot be captured by the main effects.',
                    solution: '(a) The tensor product has \\(K_1 \\times K_2 = 6 \\times 8 = 48\\) basis functions. (b) The main effects account for \\(K_1 + K_2 - 1 = 6 + 8 - 1 = 13\\) parameters (we subtract 1 because the centering constraints on \\(f_1\\) and \\(f_2\\) each remove one parameter, and the overall intercept is shared). The pure interaction therefore has \\(48 - 13 = 35\\) parameters. In general, for a two-way tensor product, the interaction has \\(K_1 K_2 - K_1 - K_2 + 1 = (K_1 - 1)(K_2 - 1) = 5 \\times 7 = 35\\) free parameters, which corresponds to all pairwise combinations of the non-constant marginal basis functions.'
                },
                {
                    question: 'Explain why an isotropic smooth \\(s(x_1, x_2)\\) is inappropriate when \\(x_1\\) is measured in years (range 0-80) and \\(x_2\\) is measured in milligrams per liter (range 0-0.5). What would happen if you used an isotropic smooth without rescaling?',
                    hint: 'Think about how Euclidean distance is computed and what "equally smooth in all directions" means.',
                    solution: 'An isotropic smooth penalizes roughness based on Euclidean distance in the \\((x_1, x_2)\\) space. If \\(x_1\\) ranges over \\([0, 80]\\) and \\(x_2\\) ranges over \\([0, 0.5]\\), then a unit change in \\(x_1\\) (1 year) and a unit change in \\(x_2\\) (1 mg/L) are treated as equivalent in the distance computation. But 1 mg/L covers twice the entire range of \\(x_2\\), while 1 year is only 1/80 of the range of \\(x_1\\). The result is that the smooth would be dominated by variation in the \\(x_1\\) direction, effectively ignoring \\(x_2\\). The fitted surface would be nearly constant in \\(x_2\\) and wiggly in \\(x_1\\). A tensor product smooth avoids this problem because it applies separate penalties in each direction, allowing different smoothness in years versus concentration. If one must use an isotropic smooth, the variables should be rescaled to comparable ranges first.'
                }
            ]
        },

        // ============================================================
        // Section 6: GAMs with Non-Gaussian Responses
        // ============================================================
        {
            id: 'ch18-sec06',
            title: 'GAMs with Non-Gaussian Responses',
            content: `
                <h2>GAMs with Non-Gaussian Responses</h2>

                <p>Just as generalized linear models (GLMs) extend linear regression to non-Gaussian response distributions, <strong>generalized additive models</strong> extend the additive model to the full exponential family. A GAM for a response from the exponential family has the form:</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 18.7 (Generalized Additive Model)</div>
                    <div class="env-body">
                        <p>Let \\(Y_i\\) follow a distribution from the exponential family with mean \\(\\mu_i = E[Y_i]\\). A <strong>generalized additive model</strong> specifies</p>
                        \\[
                            g(\\mu_i) = \\alpha + \\sum_{j=1}^{p} f_j(x_{ij}),
                        \\]
                        <p>where \\(g(\\cdot)\\) is a known link function. Special cases include:</p>
                        <ul>
                            <li><strong>Gaussian GAM:</strong> \\(g(\\mu) = \\mu\\) (identity link), \\(Y \\sim N(\\mu, \\sigma^2)\\)</li>
                            <li><strong>Logistic GAM:</strong> \\(g(\\mu) = \\log\\frac{\\mu}{1 - \\mu}\\) (logit link), \\(Y \\sim \\text{Bernoulli}(\\mu)\\)</li>
                            <li><strong>Poisson GAM:</strong> \\(g(\\mu) = \\log(\\mu)\\) (log link), \\(Y \\sim \\text{Poisson}(\\mu)\\)</li>
                        </ul>
                    </div>
                </div>

                <h3>Penalized Iteratively Reweighted Least Squares (P-IRLS)</h3>

                <p>Estimation of a GAM with non-Gaussian responses combines the IRLS algorithm from GLM theory with the penalized regression framework:</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 18.8 (P-IRLS Algorithm)</div>
                    <div class="env-body">
                        <p>At iteration \\(t\\):</p>
                        <ol>
                            <li>Compute the current linear predictor \\(\\eta_i^{(t)} = g(\\hat{\\mu}_i^{(t)})\\) and working weights \\(w_i^{(t)} = \\frac{1}{V(\\hat{\\mu}_i^{(t)}) [g'(\\hat{\\mu}_i^{(t)})]^2}\\).</li>
                            <li>Form the working response (pseudo-data): \\(z_i^{(t)} = \\eta_i^{(t)} + (y_i - \\hat{\\mu}_i^{(t)}) g'(\\hat{\\mu}_i^{(t)})\\).</li>
                            <li>Solve the weighted penalized least squares problem:</li>
                        </ol>
                        \\[
                            \\hat{\\boldsymbol{\\beta}}^{(t+1)} = \\arg\\min_{\\boldsymbol{\\beta}} \\sum_{i=1}^n w_i^{(t)} (z_i^{(t)} - \\mathbf{x}_i^\\top \\boldsymbol{\\beta})^2 + \\boldsymbol{\\beta}^\\top \\mathbf{P} \\boldsymbol{\\beta}.
                        \\]
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 18.6 (P-IRLS Solution)</div>
                    <div class="env-body">
                        <p>The weighted penalized least squares step has the closed-form solution</p>
                        \\[
                            \\hat{\\boldsymbol{\\beta}}^{(t+1)} = (\\mathbf{X}^\\top \\mathbf{W}^{(t)} \\mathbf{X} + \\mathbf{P})^{-1} \\mathbf{X}^\\top \\mathbf{W}^{(t)} \\mathbf{z}^{(t)},
                        \\]
                        <p>where \\(\\mathbf{W}^{(t)} = \\text{diag}(w_1^{(t)}, \\ldots, w_n^{(t)})\\). The hat matrix at convergence is \\(\\mathbf{A} = \\mathbf{X}(\\mathbf{X}^\\top \\mathbf{W} \\mathbf{X} + \\mathbf{P})^{-1} \\mathbf{X}^\\top \\mathbf{W}\\), and the effective degrees of freedom is \\(\\text{edf} = \\operatorname{tr}(\\mathbf{A})\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 18.4 (Poisson GAM for Species Counts)</div>
                    <div class="env-body">
                        <p>An ecologist counts the number of a particular bird species observed along transects, recorded alongside elevation (meters) and vegetation density (percent cover). The Poisson GAM is:</p>
                        \\[
                            \\log E[\\text{count}_i] = \\alpha + f_1(\\text{elevation}_i) + f_2(\\text{vegetation}_i).
                        \\]
                        <p>The log link ensures predicted counts are positive. The smooth \\(f_1\\) might reveal a hump-shaped relationship with elevation (peak abundance at mid-elevations), while \\(f_2\\) might show a monotone increasing relationship with vegetation density. Neither shape needs to be specified in advance.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Smoothing Parameter Selection for Non-Gaussian GAMs)</div>
                    <div class="env-body">
                        <p>For non-Gaussian GAMs, the GCV criterion generalizes to the <strong>UBRE</strong> (Un-Biased Risk Estimator) criterion for known scale parameter families (e.g., Poisson, binomial). REML-based methods work by Laplace-approximating the marginal likelihood. In practice, <code>mgcv</code> uses an outer iteration that optimizes the smoothing parameters using REML at each P-IRLS convergence, nested within the P-IRLS iterations.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch18-poisson-gam',
                    title: 'Poisson GAM with Smooth Rate Function',
                    description: 'A Poisson GAM where the log-rate is a smooth function of a covariate. Adjust the true function shape and observe the fitted smooth on the link scale and response scale.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 1, originX: 0, originY: 0 });

                        var amplitude = 1.5;
                        var showRaw = true;

                        // True log-rate function
                        function logRate(x, amp) {
                            return 1.0 + amp * Math.sin(0.8 * x) - 0.05 * (x - 4) * (x - 4);
                        }

                        // Generate Poisson data
                        function generateData(n, amp) {
                            var xs = [], ys = [];
                            for (var i = 0; i < n; i++) {
                                var xi = 0.5 + 7.0 * i / (n - 1);
                                var lr = logRate(xi, amp);
                                var rate = Math.exp(lr);
                                // Poisson sample via rejection
                                var L = Math.exp(-rate);
                                var k = 0, p = 1;
                                do {
                                    k++;
                                    p *= Math.random();
                                } while (p > L);
                                ys.push(k - 1);
                                xs.push(xi);
                            }
                            return { xs: xs, ys: ys };
                        }

                        // Kernel smooth on log(y+0.5) as rough GAM approximation
                        function smoothLogRate(xData, yData, bw, xEval) {
                            var logY = [];
                            for (var i = 0; i < yData.length; i++) {
                                logY.push(Math.log(yData[i] + 0.5));
                            }
                            var fitted = [];
                            for (var e = 0; e < xEval.length; e++) {
                                var x0 = xEval[e];
                                var wSum = 0, wySum = 0;
                                for (var j = 0; j < xData.length; j++) {
                                    var d = (xData[j] - x0) / bw;
                                    var w = Math.exp(-0.5 * d * d);
                                    wSum += w;
                                    wySum += w * logY[j];
                                }
                                fitted.push(wSum > 0 ? wySum / wSum : 0);
                            }
                            return fitted;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var data = generateData(80, amplitude);
                            var xs = data.xs, ys = data.ys;

                            // Layout: two panels
                            var lx = 30, ly = 40, lw = 240, lh = 310;
                            var rx = 310, ry = 40, rw = 220, rh = 310;

                            // --- Left panel: Response scale ---
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(lx, ly, lw, lh);
                            viz.screenText('Response Scale (counts)', lx + lw / 2, ly - 10, viz.colors.white, 11, 'center', 'bottom');

                            var xMin = 0, xMax = 8;
                            var yMaxResp = 0;
                            for (var i = 0; i < ys.length; i++) {
                                if (ys[i] > yMaxResp) yMaxResp = ys[i];
                            }
                            yMaxResp = Math.max(yMaxResp, 10) * 1.1;
                            var yMinResp = -0.5;

                            function toLeft(xv, yv) {
                                return [lx + (xv - xMin) / (xMax - xMin) * lw,
                                        ly + lh - (yv - yMinResp) / (yMaxResp - yMinResp) * lh];
                            }

                            // Data points
                            for (var i = 0; i < xs.length; i++) {
                                var pp = toLeft(xs[i], ys[i]);
                                if (pp[1] >= ly && pp[1] <= ly + lh) {
                                    ctx.fillStyle = viz.colors.blue + '88';
                                    ctx.beginPath();
                                    ctx.arc(pp[0], pp[1], 3, 0, Math.PI * 2);
                                    ctx.fill();
                                }
                            }

                            // True rate curve (response scale)
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            var started = false;
                            for (var s = 0; s <= 150; s++) {
                                var xv = 0.5 + s / 150 * 7.0;
                                var yv = Math.exp(logRate(xv, amplitude));
                                var pp = toLeft(xv, yv);
                                if (pp[1] < ly || pp[1] > ly + lh) { started = false; continue; }
                                if (!started) { ctx.moveTo(pp[0], pp[1]); started = true; }
                                else ctx.lineTo(pp[0], pp[1]);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Fitted smooth (response scale)
                            var xEval = [];
                            for (var s = 0; s <= 100; s++) xEval.push(0.5 + s / 100 * 7.0);
                            var fittedLog = smoothLogRate(xs, ys, 0.7, xEval);

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            started = false;
                            for (var s = 0; s < xEval.length; s++) {
                                var yv = Math.exp(fittedLog[s]);
                                var pp = toLeft(xEval[s], yv);
                                if (pp[1] < ly || pp[1] > ly + lh) { started = false; continue; }
                                if (!started) { ctx.moveTo(pp[0], pp[1]); started = true; }
                                else ctx.lineTo(pp[0], pp[1]);
                            }
                            ctx.stroke();

                            // --- Right panel: Link scale ---
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(rx, ry, rw, rh);
                            viz.screenText('Link Scale (log rate)', rx + rw / 2, ry - 10, viz.colors.white, 11, 'center', 'bottom');

                            var logMin = -2, logMax = 5;
                            function toRight(xv, yv) {
                                return [rx + (xv - xMin) / (xMax - xMin) * rw,
                                        ry + rh - (yv - logMin) / (logMax - logMin) * rh];
                            }

                            // True log-rate
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            started = false;
                            for (var s = 0; s <= 150; s++) {
                                var xv = 0.5 + s / 150 * 7.0;
                                var yv = logRate(xv, amplitude);
                                var pp = toRight(xv, yv);
                                if (pp[1] < ry || pp[1] > ry + rh) { started = false; continue; }
                                if (!started) { ctx.moveTo(pp[0], pp[1]); started = true; }
                                else ctx.lineTo(pp[0], pp[1]);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Fitted log-rate
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            started = false;
                            for (var s = 0; s < xEval.length; s++) {
                                var pp = toRight(xEval[s], fittedLog[s]);
                                if (pp[1] < ry || pp[1] > ry + rh) { started = false; continue; }
                                if (!started) { ctx.moveTo(pp[0], pp[1]); started = true; }
                                else ctx.lineTo(pp[0], pp[1]);
                            }
                            ctx.stroke();

                            // Log(y+0.5) data points on link scale
                            if (showRaw) {
                                for (var i = 0; i < xs.length; i++) {
                                    var logYi = Math.log(ys[i] + 0.5);
                                    var pp = toRight(xs[i], logYi);
                                    if (pp[1] >= ry && pp[1] <= ry + rh) {
                                        ctx.fillStyle = viz.colors.purple + '55';
                                        ctx.beginPath();
                                        ctx.arc(pp[0], pp[1], 2, 0, Math.PI * 2);
                                        ctx.fill();
                                    }
                                }
                            }

                            // Legend
                            ctx.setLineDash([4, 3]);
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(50, 385); ctx.lineTo(70, 385); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('True', 75, 385, viz.colors.green, 10, 'left', 'middle');

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(120, 385); ctx.lineTo(140, 385); ctx.stroke();
                            viz.screenText('GAM fit', 145, 385, viz.colors.orange, 10, 'left', 'middle');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Signal amplitude', 0.5, 3.0, amplitude, 0.1, function(v) {
                            amplitude = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'New sample', function() {
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For a Poisson GAM with log link, write out the working weights \\(w_i\\) and working response \\(z_i\\) used in the P-IRLS algorithm. Recall that for the Poisson distribution, \\(V(\\mu) = \\mu\\) and for the log link, \\(g(\\mu) = \\log(\\mu)\\), so \\(g\'(\\mu) = 1/\\mu\\).',
                    hint: 'Substitute the Poisson variance function and log link derivative into the general IRLS formulas.',
                    solution: 'For the Poisson with log link: the variance function is \\(V(\\mu_i) = \\mu_i\\) and the link derivative is \\(g\'(\\mu_i) = 1/\\mu_i\\). The working weights are \\(w_i = \\frac{1}{V(\\mu_i) [g\'(\\mu_i)]^2} = \\frac{1}{\\mu_i \\cdot (1/\\mu_i)^2} = \\frac{1}{\\mu_i / \\mu_i^2} = \\mu_i\\). The working response is \\(z_i = \\eta_i + (y_i - \\mu_i) g\'(\\mu_i) = \\log(\\mu_i) + (y_i - \\mu_i) \\cdot \\frac{1}{\\mu_i} = \\log(\\mu_i) + \\frac{y_i - \\mu_i}{\\mu_i} = \\log(\\mu_i) + \\frac{y_i}{\\mu_i} - 1\\). So the P-IRLS step fits a weighted penalized regression with weights \\(\\mu_i\\) (current fitted values) and pseudo-data \\(z_i = \\log(\\hat{\\mu}_i) + (y_i - \\hat{\\mu}_i)/\\hat{\\mu}_i\\).'
                },
                {
                    question: 'A logistic GAM for binary outcome \\(Y \\in \\{0, 1\\}\\) has the form \\(\\text{logit}(P(Y = 1)) = \\alpha + f_1(X_1) + f_2(X_2)\\). Explain why the effective degrees of freedom of the smooths might differ from their values in a Gaussian GAM fitted to the same data, even with the same smoothing parameters.',
                    hint: 'Consider how the working weights affect the hat matrix.',
                    solution: 'In a Gaussian GAM, the hat matrix is \\(\\mathbf{A} = \\mathbf{X}(\\mathbf{X}^\\top \\mathbf{X} + \\mathbf{P})^{-1} \\mathbf{X}^\\top\\). In a logistic GAM, the hat matrix at convergence is \\(\\mathbf{A} = \\mathbf{X}(\\mathbf{X}^\\top \\mathbf{W} \\mathbf{X} + \\mathbf{P})^{-1} \\mathbf{X}^\\top \\mathbf{W}\\), where \\(\\mathbf{W} = \\text{diag}(\\hat{\\mu}_i(1 - \\hat{\\mu}_i))\\) contains the binomial variance evaluated at the fitted probabilities. The working weights \\(w_i = \\hat{\\mu}_i(1 - \\hat{\\mu}_i)\\) are largest when \\(\\hat{\\mu}_i \\approx 0.5\\) and smallest near 0 or 1. This means observations near the decision boundary receive more weight in determining the smooth, effectively changing the local "sample size." Consequently, the effective degrees of freedom \\(\\text{edf} = \\operatorname{tr}(\\mathbf{A})\\) depends on the distribution of fitted probabilities, and will generally differ from the Gaussian case even with identical \\(\\lambda\\) values and the same predictor values.'
                },
                {
                    question: 'Consider a Poisson GAM fitted to data with substantial overdispersion (i.e., the variance is much larger than the mean). What problem does this cause, and how can it be addressed? Discuss at least two approaches.',
                    hint: 'Think about what overdispersion implies for the working weights and for inference.',
                    solution: 'Overdispersion (variance exceeding the Poisson mean) causes two problems in a Poisson GAM: (1) The working weights \\(w_i = \\hat{\\mu}_i\\) are too large because they assume \\(\\text{Var}(Y_i) = \\mu_i\\) when the true variance is larger. This leads to overly confident (narrow) confidence intervals and overly significant p-values for smooth terms. (2) The GCV or UBRE criteria for smoothing parameter selection assume the correct variance, leading to undersmoothing. Approaches to address this include: (a) <strong>Quasi-Poisson GAM:</strong> Introduce a dispersion parameter \\(\\phi\\) so that \\(\\text{Var}(Y_i) = \\phi \\mu_i\\). The dispersion \\(\\phi\\) is estimated from the Pearson statistic and used to scale confidence intervals and test statistics. (b) <strong>Negative binomial GAM:</strong> Use a negative binomial distribution, which has \\(\\text{Var}(Y) = \\mu + \\mu^2/\\theta\\), allowing the variance to grow quadratically with the mean. The parameter \\(\\theta\\) can be estimated alongside the smooth functions. (c) <strong>Tweedie GAM:</strong> Use a Tweedie distribution with power variance function \\(\\text{Var}(Y) = \\phi \\mu^p\\), which nests Poisson (\\(p = 1\\)) and gamma (\\(p = 2\\)) as special cases.'
                }
            ]
        },

        // ============================================================
        // Section 7: Diagnostics: Residuals and Concurvity
        // ============================================================
        {
            id: 'ch18-sec07',
            title: 'Diagnostics: Residuals and Concurvity',
            content: `
                <h2>Diagnostics: Residuals and Concurvity</h2>

                <p>As with any statistical model, fitting a GAM is only half the task. We must also check whether the model assumptions are satisfied and whether the fitted smooths are reliable.</p>

                <h3>Residual Diagnostics for GAMs</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 18.9 (Residuals for GAMs)</div>
                    <div class="env-body">
                        <p>Several types of residuals are used for GAM diagnostics:</p>
                        <ul>
                            <li><strong>Response residuals:</strong> \\(e_i = y_i - \\hat{\\mu}_i\\).</li>
                            <li><strong>Pearson residuals:</strong> \\(r_i^P = \\frac{y_i - \\hat{\\mu}_i}{\\sqrt{V(\\hat{\\mu}_i)}}\\), standardized by the estimated variance function.</li>
                            <li><strong>Deviance residuals:</strong> \\(r_i^D = \\text{sign}(y_i - \\hat{\\mu}_i) \\sqrt{d_i}\\), where \\(d_i\\) is the \\(i\\)-th contribution to the deviance.</li>
                        </ul>
                        <p>For well-specified Gaussian GAMs, deviance residuals are equivalent to response residuals. For non-Gaussian GAMs, deviance residuals often have distributions closer to normality than Pearson residuals.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Key Diagnostic Plots</div>
                    <div class="env-body">
                        <p>The essential diagnostic plots for a GAM are:</p>
                        <ol>
                            <li><strong>QQ plot of deviance residuals:</strong> checks the distributional assumption. Departure from the reference line indicates misspecification of the error distribution.</li>
                            <li><strong>Residuals vs. linear predictor:</strong> checks for heteroscedasticity and systematic patterns.</li>
                            <li><strong>Residuals vs. each covariate:</strong> remaining structure suggests that the smooth is not flexible enough (increase basis dimension \\(K\\)).</li>
                            <li><strong>Response vs. fitted values:</strong> should lie near the 45-degree line.</li>
                        </ol>
                    </div>
                </div>

                <h3>Basis Dimension Checking</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 18.10 (Basis Dimension Check)</div>
                    <div class="env-body">
                        <p>If the effective degrees of freedom \\(\\text{edf}_j\\) of a smooth is close to its basis dimension \\(K_j - 1\\) (the maximum possible), the basis may be too small to represent the true function. The <code>gam.check()</code> function in <code>mgcv</code> performs a simulation-based test:</p>
                        <ol>
                            <li>Compute the residuals of the smooth: \\(e_{ij}^{(j)} = y_i - \\hat{\\alpha} - \\sum_{k \\neq j} \\hat{f}_k(x_{ik})\\).</li>
                            <li>Test whether a smooth of the residuals \\(e_{ij}^{(j)}\\) against \\(x_{ij}\\) with a larger basis detects additional structure.</li>
                        </ol>
                        <p>A significant result suggests increasing \\(K_j\\).</p>
                    </div>
                </div>

                <h3>Concurvity</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 18.11 (Concurvity)</div>
                    <div class="env-body">
                        <p><strong>Concurvity</strong> is the nonlinear analogue of multicollinearity. It occurs when one smooth function can be well approximated by a combination of the other smooth functions. Formally, the concurvity of the \\(j\\)-th smooth is</p>
                        \\[
                            C_j = 1 - \\frac{\\| \\hat{\\mathbf{f}}_j - \\mathbf{P}_{-j} \\hat{\\mathbf{f}}_j \\|^2}{\\| \\hat{\\mathbf{f}}_j \\|^2},
                        \\]
                        <p>where \\(\\mathbf{P}_{-j}\\) is the projection onto the space spanned by all other smooth terms. When \\(C_j \\approx 1\\), the \\(j\\)-th smooth is nearly redundant given the others, leading to unstable estimates and wide confidence intervals.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 18.5 (Concurvity in Practice)</div>
                    <div class="env-body">
                        <p>In a model for air pollution health effects with smooths for temperature, humidity, and barometric pressure, these three meteorological variables are often strongly related (warm days tend to be humid, etc.). The resulting concurvity can make it difficult to separate the individual effects. The <code>concurvity()</code> function in <code>mgcv</code> reports three measures: "worst" (upper bound on concurvity), "observed" (concurvity at the observed coefficient values), and "estimate" (based on the overall model). Values above 0.8 warrant concern.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 18.7 (Approximate Confidence Intervals for GAMs)</div>
                    <div class="env-body">
                        <p>Under the mixed model interpretation of a GAM, approximate pointwise confidence intervals for \\(f_j(x)\\) are</p>
                        \\[
                            \\hat{f}_j(x) \\pm z_{\\alpha/2} \\sqrt{\\hat{\\sigma}^2 \\, \\mathbf{b}_j(x)^\\top (\\mathbf{X}^\\top \\mathbf{W} \\mathbf{X} + \\mathbf{P})^{-1} \\mathbf{b}_j(x)},
                        \\]
                        <p>where \\(\\mathbf{b}_j(x)\\) is the vector of basis function values at \\(x\\) (with zeros for all other terms). These intervals have "across-the-function" coverage properties, meaning that the actual coverage probability averaged over the range of \\(x\\) is close to the nominal level, even though pointwise coverage may vary.</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning (Interpreting GAM Confidence Intervals)</div>
                    <div class="env-body">
                        <p>The confidence intervals from a GAM are conditional on the estimated smoothing parameters. They do not account for the uncertainty in selecting \\(\\lambda\\). In regions of sparse data (e.g., the tails of the predictor distribution), the intervals may be unrealistically narrow because the penalty pulls the smooth toward linearity without reflecting how uncertain that extrapolation is. Always examine the rug plot (tick marks showing data locations) along with the fitted smooth to assess where the smooth is well-supported by data.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Summary of GAM Workflow)</div>
                    <div class="env-body">
                        <p>A complete GAM analysis typically follows these steps:</p>
                        <ol>
                            <li><strong>Exploratory analysis:</strong> partial residual plots from an initial linear model to detect nonlinearity.</li>
                            <li><strong>Model specification:</strong> choose response distribution, link function, and which terms are smooth vs. parametric.</li>
                            <li><strong>Fitting:</strong> use P-IRLS with REML-based smoothing parameter selection.</li>
                            <li><strong>Diagnostics:</strong> residual plots, basis dimension checks, concurvity assessment.</li>
                            <li><strong>Refinement:</strong> increase basis dimension if needed, add interactions, try alternative distributions.</li>
                            <li><strong>Inference:</strong> interpret smooth plots with confidence bands, report approximate p-values for smooth terms.</li>
                        </ol>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'A GAM is fitted with \\(K = 10\\) basis functions for a particular smooth term, and the estimated effective degrees of freedom is \\(\\text{edf} = 8.7\\). What does this suggest, and what action should the analyst take?',
                    hint: 'The maximum possible edf is \\(K - 1 = 9\\). How close is 8.7 to this maximum?',
                    solution: 'An edf of 8.7 out of a maximum of \\(K - 1 = 9\\) means the smooth is using 97% of its available flexibility. This is a strong signal that the basis dimension may be too small: the smooth "wants" more wiggliness than the basis can provide, but the penalty is preventing it from fully using the available degrees of freedom. The analyst should increase \\(K\\) (e.g., to 20 or 30) and refit. If the edf stabilizes at a value well below the new \\(K - 1\\), the original basis was indeed too restrictive. If the edf continues to climb toward the new maximum, this might indicate genuine high-frequency variation in the data, or it could signal that the model is fitting noise. In the latter case, the analyst should consider whether the data-generating process truly has such complex structure, or whether additional covariates should be included.'
                },
                {
                    question: 'Define concurvity and explain how it differs from multicollinearity. Give an example where multicollinearity is low but concurvity is high.',
                    hint: 'Think of a case where two variables have a nonlinear but not linear relationship.',
                    solution: 'Multicollinearity refers to linear relationships among predictors: \\(X_j \\approx c_0 + \\sum_{k \\neq j} c_k X_k\\). Concurvity generalizes this to nonlinear relationships: \\(f_j(X_j) \\approx \\sum_{k \\neq j} h_k(X_k)\\) for some smooth functions \\(h_k\\). An example where multicollinearity is low but concurvity is high: let \\(X_1 \\sim \\text{Uniform}(-1, 1)\\) and \\(X_2 = X_1^2 + \\varepsilon\\) where \\(\\varepsilon\\) is small noise. The linear correlation \\(\\text{Cor}(X_1, X_2) \\approx 0\\) because the relationship is symmetric around zero. Standard VIF diagnostics would not flag a problem. However, the smooth \\(f_1(X_1)\\) and \\(f_2(X_2)\\) are nearly confounded: since \\(X_2 \\approx X_1^2\\), any quadratic shape in \\(f_1\\) could equivalently be expressed through \\(f_2\\). This concurvity makes the individual smooth estimates unstable, even though the overall model fit is good.'
                }
            ]
        }
    ]
});
