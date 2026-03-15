window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch20',
    number: 20,
    title: 'Regularized Regression',
    subtitle: 'Penalized Estimation for High-Dimensional Data',
    sections: [
        // ============================================================
        // Section 1: Why Regularize? Overfitting and the Curse of Dimensionality
        // ============================================================
        {
            id: 'ch20-sec01',
            title: 'Why Regularize? Overfitting and the Curse of Dimensionality',
            content: `
                <h2>Why Regularize? Overfitting and the Curse of Dimensionality</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Chapter Roadmap</div>
                    <div class="env-body">
                        <p>This chapter introduces <strong>regularized regression</strong>, a family of techniques that constrain coefficient estimates to improve prediction and interpretability, especially when the number of predictors is large relative to the sample size. We cover ridge regression, the lasso, elastic net, their geometric interpretations, cross-validation for tuning, and connections to Bayesian inference.</p>
                        <ul>
                            <li><strong>Section 1:</strong> Overfitting and the curse of dimensionality</li>
                            <li><strong>Section 2:</strong> Ridge regression (L2 penalty)</li>
                            <li><strong>Section 3:</strong> The lasso (L1 penalty)</li>
                            <li><strong>Section 4:</strong> Elastic net (combining L1 and L2)</li>
                            <li><strong>Section 5:</strong> Geometry of regularization</li>
                            <li><strong>Section 6:</strong> Choosing the tuning parameter via cross-validation</li>
                            <li><strong>Section 7:</strong> Connections to Bayesian priors</li>
                        </ul>
                    </div>
                </div>

                <p>In classical linear regression, we minimize the residual sum of squares:</p>
                \\[
                    \\hat{\\boldsymbol{\\beta}}_{\\text{OLS}} = \\arg\\min_{\\boldsymbol{\\beta}} \\| \\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta} \\|_2^2.
                \\]
                <p>When \\(p\\) (the number of predictors) is small relative to \\(n\\) (the sample size), OLS works well. But when \\(p\\) grows, several problems emerge:</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 20.1 (Overfitting)</div>
                    <div class="env-body">
                        <p>A model <strong>overfits</strong> when it captures noise in the training data rather than the underlying signal, leading to poor generalization on unseen data. Formally, overfitting occurs when the training error \\(\\text{Err}_{\\text{train}}\\) is much smaller than the true prediction error \\(\\text{Err}_{\\text{test}}\\).</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">The Bias-Variance Tradeoff</div>
                    <div class="env-body">
                        <p>For a new observation \\(x_0\\), the expected prediction error decomposes as:</p>
                        \\[
                            \\mathbb{E}[(Y_0 - \\hat{f}(x_0))^2] = \\underbrace{\\text{Var}(\\hat{f}(x_0))}_{\\text{variance}} + \\underbrace{[\\text{Bias}(\\hat{f}(x_0))]^2}_{\\text{bias}^2} + \\underbrace{\\sigma^2}_{\\text{irreducible}}.
                        \\]
                        <p>OLS is unbiased but can have high variance when \\(p\\) is large. Regularization intentionally introduces a small amount of bias to achieve a substantial reduction in variance, often lowering the overall prediction error.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 20.2 (Curse of Dimensionality)</div>
                    <div class="env-body">
                        <p>As the dimension \\(p\\) of the feature space increases:</p>
                        <ol>
                            <li>Data become increasingly sparse; the volume of the feature space grows exponentially.</li>
                            <li>The ratio of the minimum distance to the maximum distance between any pair of points approaches 1, making nearest-neighbor methods ineffective.</li>
                            <li>When \\(p > n\\), the design matrix \\(\\mathbf{X}^\\top \\mathbf{X}\\) is singular and OLS has infinitely many solutions.</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 20.1 (Instability of OLS in High Dimensions)</div>
                    <div class="env-body">
                        <p>Consider a simulated setting with \\(n = 50\\) observations and \\(p = 45\\) predictors, where only 5 predictors have true nonzero coefficients. The OLS estimates for the 40 noise variables will be far from zero due to the near-singularity of \\(\\mathbf{X}^\\top \\mathbf{X}\\). The condition number \\(\\kappa(\\mathbf{X}^\\top \\mathbf{X})\\) grows dramatically, amplifying small perturbations in the data into large swings in \\(\\hat{\\boldsymbol{\\beta}}\\).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Regularization as a General Strategy)</div>
                    <div class="env-body">
                        <p>Regularization replaces the unconstrained OLS problem with a <strong>penalized</strong> optimization:</p>
                        \\[
                            \\hat{\\boldsymbol{\\beta}} = \\arg\\min_{\\boldsymbol{\\beta}} \\left\\{ \\| \\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta} \\|_2^2 + \\lambda \\cdot P(\\boldsymbol{\\beta}) \\right\\}
                        \\]
                        <p>where \\(P(\\boldsymbol{\\beta})\\) is a penalty function and \\(\\lambda \\geq 0\\) is a tuning parameter controlling the strength of regularization. Different choices of \\(P\\) yield different methods: ridge, lasso, elastic net, and many others.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Explain why, when \\(p > n\\), the OLS estimator \\(\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^\\top \\mathbf{X})^{-1} \\mathbf{X}^\\top \\mathbf{y}\\) does not have a unique solution. What is the rank of \\(\\mathbf{X}^\\top \\mathbf{X}\\) in this case?',
                    hint: 'Think about the rank of \\(\\mathbf{X}\\) when it has more columns than rows.',
                    solution: 'When \\(p > n\\), the \\(n \\times p\\) matrix \\(\\mathbf{X}\\) has rank at most \\(n < p\\). Therefore \\(\\mathbf{X}^\\top \\mathbf{X}\\), a \\(p \\times p\\) matrix, has rank at most \\(n\\), making it singular (not full rank). The null space of \\(\\mathbf{X}\\) is nontrivial (dimension at least \\(p - n\\)), so for any solution \\(\\hat{\\boldsymbol{\\beta}}\\), we can add any vector \\(\\mathbf{v}\\) in the null space to get another solution \\(\\hat{\\boldsymbol{\\beta}} + \\mathbf{v}\\) with the same residual sum of squares. There are infinitely many minimizers of \\(\\|\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}\\|_2^2\\), and the OLS formula involving \\((\\mathbf{X}^\\top \\mathbf{X})^{-1}\\) is undefined.'
                },
                {
                    question: 'Consider the bias-variance decomposition. Suppose an OLS estimator has zero bias and variance \\(\\sigma^2_{\\text{OLS}}\\). A ridge estimator introduces bias \\(b\\) but reduces variance to \\(\\sigma^2_{\\text{ridge}}\\). Write down the condition under which ridge regression achieves lower mean squared prediction error than OLS.',
                    hint: 'Compare the MSE of both estimators and simplify.',
                    solution: 'The MSE of OLS is \\(\\text{MSE}_{\\text{OLS}} = \\sigma^2_{\\text{OLS}}\\) (since bias is zero). The MSE of ridge is \\(\\text{MSE}_{\\text{ridge}} = \\sigma^2_{\\text{ridge}} + b^2\\). Ridge is better when \\(\\sigma^2_{\\text{ridge}} + b^2 < \\sigma^2_{\\text{OLS}}\\), i.e., when \\(b^2 < \\sigma^2_{\\text{OLS}} - \\sigma^2_{\\text{ridge}}\\). In words, the squared bias introduced must be smaller than the variance reduction achieved. This condition is typically satisfied when \\(p\\) is large relative to \\(n\\), since OLS variance grows with \\(p\\) while ridge controls it through shrinkage.'
                }
            ]
        },

        // ============================================================
        // Section 2: Ridge Regression: L2 Penalty
        // ============================================================
        {
            id: 'ch20-sec02',
            title: 'Ridge Regression: L2 Penalty',
            content: `
                <h2>Ridge Regression: L2 Penalty</h2>

                <p>Ridge regression (Hoerl and Kennard, 1970) adds an \\(L_2\\) (squared Euclidean norm) penalty to the OLS objective. It was the first regularization method widely adopted in statistics.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 20.3 (Ridge Regression)</div>
                    <div class="env-body">
                        <p>The <strong>ridge estimator</strong> minimizes the penalized sum of squares:</p>
                        \\[
                            \\hat{\\boldsymbol{\\beta}}^{\\text{ridge}} = \\arg\\min_{\\boldsymbol{\\beta}} \\left\\{ \\| \\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta} \\|_2^2 + \\lambda \\sum_{j=1}^{p} \\beta_j^2 \\right\\}
                        \\]
                        <p>where \\(\\lambda \\geq 0\\) is the <strong>tuning parameter</strong> (also called the <strong>regularization parameter</strong> or <strong>penalty parameter</strong>). We typically do not penalize the intercept \\(\\beta_0\\) and standardize predictors before fitting.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 20.1 (Closed-Form Ridge Solution)</div>
                    <div class="env-body">
                        <p>The ridge estimator has the closed-form solution:</p>
                        \\[
                            \\hat{\\boldsymbol{\\beta}}^{\\text{ridge}} = (\\mathbf{X}^\\top \\mathbf{X} + \\lambda \\mathbf{I}_p)^{-1} \\mathbf{X}^\\top \\mathbf{y}.
                        \\]
                        <p>This is well-defined for all \\(\\lambda > 0\\), even when \\(p > n\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>The objective function is:</p>
                        \\[
                            f(\\boldsymbol{\\beta}) = (\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta})^\\top (\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}) + \\lambda \\boldsymbol{\\beta}^\\top \\boldsymbol{\\beta}.
                        \\]
                        <p>Taking the gradient and setting it to zero:</p>
                        \\[
                            \\nabla f = -2\\mathbf{X}^\\top(\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}) + 2\\lambda \\boldsymbol{\\beta} = \\mathbf{0}.
                        \\]
                        <p>Rearranging:</p>
                        \\[
                            (\\mathbf{X}^\\top \\mathbf{X} + \\lambda \\mathbf{I}_p) \\boldsymbol{\\beta} = \\mathbf{X}^\\top \\mathbf{y}.
                        \\]
                        <p>Since \\(\\mathbf{X}^\\top \\mathbf{X}\\) is positive semidefinite and \\(\\lambda \\mathbf{I}_p\\) is positive definite for \\(\\lambda > 0\\), their sum \\(\\mathbf{X}^\\top \\mathbf{X} + \\lambda \\mathbf{I}_p\\) is positive definite, hence invertible.</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block proposition">
                    <div class="env-title">Proposition 20.1 (SVD Interpretation of Ridge)</div>
                    <div class="env-body">
                        <p>Let \\(\\mathbf{X} = \\mathbf{U} \\mathbf{D} \\mathbf{V}^\\top\\) be the singular value decomposition with singular values \\(d_1 \\geq d_2 \\geq \\cdots \\geq d_p \\geq 0\\). Then:</p>
                        \\[
                            \\hat{\\boldsymbol{\\beta}}^{\\text{ridge}} = \\sum_{j=1}^{p} \\frac{d_j^2}{d_j^2 + \\lambda} \\cdot \\frac{\\mathbf{u}_j^\\top \\mathbf{y}}{d_j} \\mathbf{v}_j.
                        \\]
                        <p>The factor \\(d_j^2 / (d_j^2 + \\lambda)\\) is a <strong>shrinkage factor</strong> that is close to 1 for large singular values and close to 0 for small ones. Ridge regression shrinks coefficients corresponding to directions of low variance the most.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Effective Degrees of Freedom)</div>
                    <div class="env-body">
                        <p>The ridge estimator can be written as \\(\\hat{\\mathbf{y}} = \\mathbf{H}_\\lambda \\mathbf{y}\\) where \\(\\mathbf{H}_\\lambda = \\mathbf{X}(\\mathbf{X}^\\top \\mathbf{X} + \\lambda \\mathbf{I})^{-1} \\mathbf{X}^\\top\\). The <strong>effective degrees of freedom</strong> are:</p>
                        \\[
                            \\text{df}(\\lambda) = \\text{tr}(\\mathbf{H}_\\lambda) = \\sum_{j=1}^{p} \\frac{d_j^2}{d_j^2 + \\lambda}.
                        \\]
                        <p>When \\(\\lambda = 0\\), \\(\\text{df}(0) = p\\) (OLS). As \\(\\lambda \\to \\infty\\), \\(\\text{df}(\\lambda) \\to 0\\).</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Standardize Before Fitting</div>
                    <div class="env-body">
                        <p>The \\(L_2\\) penalty treats all coefficients equally, but if predictors are on different scales, the penalty disproportionately affects variables with smaller scales. Always standardize predictors to have mean 0 and standard deviation 1 before applying ridge regression. The intercept is typically not penalized.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 20.2 (Ridge Coefficient Paths)</div>
                    <div class="env-body">
                        <p>Consider a model with \\(p = 5\\) standardized predictors. As \\(\\lambda\\) increases from 0 to \\(\\infty\\), each coefficient \\(\\hat{\\beta}_j^{\\text{ridge}}\\) shrinks continuously toward zero, but never exactly reaches zero. The interactive visualization below shows these <strong>coefficient paths</strong>, where the x-axis represents \\(\\lambda\\) and the y-axis shows coefficient values.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch20-ridge-coef-paths',
                    title: 'Ridge Coefficient Paths',
                    description: 'Visualize how ridge regression coefficients shrink toward zero as lambda increases. Adjust the lambda slider to see the current coefficient values.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560,
                            height: 400,
                            scale: 1,
                            originX: 70,
                            originY: 350
                        });

                        // True coefficients for 6 predictors
                        var trueCoefs = [3.0, -2.5, 1.8, -1.0, 0.5, -0.2];
                        var coefColors = [viz.colors.blue, viz.colors.orange, viz.colors.green, viz.colors.red, viz.colors.purple, viz.colors.yellow];
                        var coefLabels = ['B1', 'B2', 'B3', 'B4', 'B5', 'B6'];

                        // Simulated singular values (for realism)
                        var singVals = [8.0, 5.5, 3.0, 2.0, 1.2, 0.5];

                        // Ridge coefficient as function of lambda (simplified model)
                        // beta_ridge_j = d_j^2 / (d_j^2 + lambda) * beta_ols_j
                        function ridgeCoef(j, lam) {
                            var d2 = singVals[j] * singVals[j];
                            return d2 / (d2 + lam) * trueCoefs[j];
                        }

                        var lambdaMax = 100;
                        var currentLambda = 0;

                        function draw(lam) {
                            var ctx = viz.ctx;
                            var W = 560;
                            var H = 400;
                            var left = 70;
                            var right = W - 30;
                            var top = 30;
                            var bottom = H - 50;
                            var plotW = right - left;
                            var plotH = bottom - top;

                            ctx.fillStyle = viz.colors.bg;
                            ctx.fillRect(0, 0, W, H);

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            ctx.setLineDash([3, 3]);
                            for (var i = 0; i <= 5; i++) {
                                var xg = left + (i / 5) * plotW;
                                ctx.beginPath();
                                ctx.moveTo(xg, top);
                                ctx.lineTo(xg, bottom);
                                ctx.stroke();
                            }
                            for (var i = 0; i <= 6; i++) {
                                var yg = top + (i / 6) * plotH;
                                ctx.beginPath();
                                ctx.moveTo(left, yg);
                                ctx.lineTo(right, yg);
                                ctx.stroke();
                            }
                            ctx.setLineDash([]);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(left, bottom);
                            ctx.lineTo(right, bottom);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(left, top);
                            ctx.lineTo(left, bottom);
                            ctx.stroke();

                            // Zero line
                            var yRange = 4.0; // -yRange to +yRange
                            var zeroY = top + plotH * (yRange / (2 * yRange));
                            ctx.strokeStyle = viz.colors.text;
                            ctx.lineWidth = 0.8;
                            ctx.setLineDash([5, 5]);
                            ctx.beginPath();
                            ctx.moveTo(left, zeroY);
                            ctx.lineTo(right, zeroY);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('lambda', left + plotW / 2, H - 5);
                            ctx.save();
                            ctx.translate(15, top + plotH / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('Coefficient Value', 0, 0);
                            ctx.restore();

                            // Tick labels on x-axis
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = 0; i <= 5; i++) {
                                var val = (i / 5) * lambdaMax;
                                var xp = left + (i / 5) * plotW;
                                ctx.fillText(val.toFixed(0), xp, bottom + 5);
                            }

                            // Tick labels on y-axis
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var i = 0; i <= 6; i++) {
                                var val = yRange - (i / 6) * 2 * yRange;
                                var yp = top + (i / 6) * plotH;
                                ctx.fillText(val.toFixed(1), left - 5, yp);
                            }

                            function toScreenX(lamVal) {
                                return left + (lamVal / lambdaMax) * plotW;
                            }
                            function toScreenY(coefVal) {
                                return top + ((yRange - coefVal) / (2 * yRange)) * plotH;
                            }

                            // Draw coefficient paths
                            var steps = 200;
                            ctx.save();
                            ctx.beginPath();
                            ctx.rect(left, top, plotW, plotH);
                            ctx.clip();

                            for (var j = 0; j < trueCoefs.length; j++) {
                                ctx.strokeStyle = coefColors[j];
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var s = 0; s <= steps; s++) {
                                    var l = (s / steps) * lambdaMax;
                                    var c = ridgeCoef(j, l);
                                    var sx = toScreenX(l);
                                    var sy = toScreenY(c);
                                    if (s === 0) {
                                        ctx.moveTo(sx, sy);
                                    } else {
                                        ctx.lineTo(sx, sy);
                                    }
                                }
                                ctx.stroke();
                            }

                            // Current lambda vertical line
                            if (lam > 0) {
                                ctx.strokeStyle = viz.colors.white;
                                ctx.lineWidth = 1;
                                ctx.setLineDash([4, 4]);
                                ctx.beginPath();
                                ctx.moveTo(toScreenX(lam), top);
                                ctx.lineTo(toScreenX(lam), bottom);
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            // Draw current coefficient dots
                            for (var j = 0; j < trueCoefs.length; j++) {
                                var cv = ridgeCoef(j, lam);
                                var dx = toScreenX(lam);
                                var dy = toScreenY(cv);
                                ctx.beginPath();
                                ctx.arc(dx, dy, 5, 0, 2 * Math.PI);
                                ctx.fillStyle = coefColors[j];
                                ctx.fill();
                                ctx.strokeStyle = viz.colors.white;
                                ctx.lineWidth = 1;
                                ctx.stroke();
                            }

                            ctx.restore();

                            // Legend
                            var legendX = right - 100;
                            var legendY = top + 10;
                            ctx.font = '11px sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'middle';
                            for (var j = 0; j < trueCoefs.length; j++) {
                                var ly = legendY + j * 16;
                                ctx.fillStyle = coefColors[j];
                                ctx.fillRect(legendX, ly - 5, 12, 10);
                                ctx.fillStyle = viz.colors.text;
                                var cv = ridgeCoef(j, lam);
                                ctx.fillText(coefLabels[j] + ' = ' + cv.toFixed(2), legendX + 16, ly);
                            }

                            // Title
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = 'bold 13px sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Ridge Coefficient Paths (lambda = ' + lam.toFixed(1) + ')', left + plotW / 2, top - 10);
                        }

                        draw(currentLambda);

                        VizEngine.createSlider(controls, 'Lambda', 0, lambdaMax, 0, 0.5, function(val) {
                            currentLambda = val;
                            draw(val);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Derive the effective degrees of freedom for ridge regression. Starting from \\(\\hat{\\mathbf{y}} = \\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X} + \\lambda \\mathbf{I})^{-1}\\mathbf{X}^\\top \\mathbf{y}\\), show that \\(\\text{df}(\\lambda) = \\sum_{j=1}^{p} d_j^2 / (d_j^2 + \\lambda)\\) where \\(d_j\\) are the singular values of \\(\\mathbf{X}\\).',
                    hint: 'Use the SVD \\(\\mathbf{X} = \\mathbf{U}\\mathbf{D}\\mathbf{V}^\\top\\) and substitute into the hat matrix formula.',
                    solution: 'Let \\(\\mathbf{X} = \\mathbf{U}\\mathbf{D}\\mathbf{V}^\\top\\). Then \\(\\mathbf{X}^\\top\\mathbf{X} = \\mathbf{V}\\mathbf{D}^2\\mathbf{V}^\\top\\), so \\(\\mathbf{X}^\\top\\mathbf{X} + \\lambda\\mathbf{I} = \\mathbf{V}(\\mathbf{D}^2 + \\lambda\\mathbf{I})\\mathbf{V}^\\top\\), and its inverse is \\(\\mathbf{V}(\\mathbf{D}^2 + \\lambda\\mathbf{I})^{-1}\\mathbf{V}^\\top\\). The hat matrix is: \\(\\mathbf{H}_\\lambda = \\mathbf{U}\\mathbf{D}\\mathbf{V}^\\top \\cdot \\mathbf{V}(\\mathbf{D}^2 + \\lambda\\mathbf{I})^{-1}\\mathbf{V}^\\top \\cdot \\mathbf{V}\\mathbf{D}\\mathbf{U}^\\top = \\mathbf{U} \\text{diag}(d_j^2/(d_j^2 + \\lambda)) \\mathbf{U}^\\top\\). Taking the trace: \\(\\text{df}(\\lambda) = \\text{tr}(\\mathbf{H}_\\lambda) = \\sum_{j=1}^p d_j^2/(d_j^2 + \\lambda)\\). When \\(\\lambda = 0\\), each term is 1, giving \\(\\text{df} = p\\). As \\(\\lambda \\to \\infty\\), each term approaches 0.'
                },
                {
                    question: 'Suppose \\(\\mathbf{X}\\) has singular values \\(d_1 = 10\\) and \\(d_2 = 0.1\\). Compute the shrinkage factors \\(d_j^2/(d_j^2 + \\lambda)\\) for both components when \\(\\lambda = 1\\). What does this tell you about which directions ridge shrinks the most?',
                    hint: 'Compute each factor directly, then compare their magnitudes.',
                    solution: 'For \\(d_1 = 10\\): shrinkage factor \\(= 100/(100 + 1) = 100/101 \\approx 0.990\\). For \\(d_2 = 0.1\\): shrinkage factor \\(= 0.01/(0.01 + 1) = 0.01/1.01 \\approx 0.0099\\). The coefficient along the first principal component (high variance direction) is barely shrunk (retained at 99%), while the coefficient along the second (low variance direction) is shrunk to about 1% of its OLS value. Ridge regression primarily shrinks components associated with small singular values, i.e., directions in which the data have little variation. This is exactly where OLS estimates are most unstable.'
                }
            ]
        },

        // ============================================================
        // Section 3: The Lasso: L1 Penalty and Variable Selection
        // ============================================================
        {
            id: 'ch20-sec03',
            title: 'The Lasso: L1 Penalty and Variable Selection',
            content: `
                <h2>The Lasso: L1 Penalty and Variable Selection</h2>

                <p>The <strong>Lasso</strong> (Least Absolute Shrinkage and Selection Operator), introduced by Tibshirani (1996), replaces the \\(L_2\\) penalty with an \\(L_1\\) penalty. This seemingly small change has a profound consequence: it can set some coefficients exactly to zero, performing automatic variable selection.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 20.4 (The Lasso)</div>
                    <div class="env-body">
                        <p>The <strong>lasso estimator</strong> is:</p>
                        \\[
                            \\hat{\\boldsymbol{\\beta}}^{\\text{lasso}} = \\arg\\min_{\\boldsymbol{\\beta}} \\left\\{ \\frac{1}{2n} \\| \\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta} \\|_2^2 + \\lambda \\sum_{j=1}^{p} |\\beta_j| \\right\\}
                        \\]
                        <p>where \\(\\lambda \\geq 0\\) is the tuning parameter. (The \\(1/(2n)\\) factor is a common convention that makes \\(\\lambda\\) comparable across sample sizes.)</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 20.2 (Soft Thresholding in the Orthonormal Case)</div>
                    <div class="env-body">
                        <p>When \\(\\mathbf{X}^\\top \\mathbf{X} = n\\mathbf{I}\\) (orthonormal design), the lasso solution has a closed form:</p>
                        \\[
                            \\hat{\\beta}_j^{\\text{lasso}} = \\text{sign}(\\hat{\\beta}_j^{\\text{OLS}}) \\cdot \\max(|\\hat{\\beta}_j^{\\text{OLS}}| - n\\lambda, \\, 0)
                        \\]
                        <p>This is the <strong>soft-thresholding operator</strong> \\(S_{n\\lambda}(\\hat{\\beta}_j^{\\text{OLS}})\\). Coefficients with \\(|\\hat{\\beta}_j^{\\text{OLS}}| \\leq n\\lambda\\) are set exactly to zero.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>With orthonormal design, the problem separates into \\(p\\) independent subproblems:</p>
                        \\[
                            \\min_{\\beta_j} \\left\\{ \\frac{1}{2}(\\hat{\\beta}_j^{\\text{OLS}} - \\beta_j)^2 + n\\lambda |\\beta_j| \\right\\}.
                        \\]
                        <p>For \\(\\beta_j > 0\\): taking the derivative and setting it to zero gives \\(\\beta_j = \\hat{\\beta}_j^{\\text{OLS}} - n\\lambda\\), valid when this is positive.</p>
                        <p>For \\(\\beta_j < 0\\): similarly, \\(\\beta_j = \\hat{\\beta}_j^{\\text{OLS}} + n\\lambda\\), valid when negative.</p>
                        <p>For \\(\\beta_j = 0\\): this is optimal when \\(|\\hat{\\beta}_j^{\\text{OLS}}| \\leq n\\lambda\\), by the subgradient condition \\(0 \\in \\partial(n\\lambda |\\beta_j|)\\) at \\(\\beta_j = 0\\), which requires \\(|\\hat{\\beta}_j^{\\text{OLS}}| \\leq n\\lambda\\).</p>
                        <p>Combining these cases yields the soft-thresholding formula.</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Why Does L1 Produce Exact Zeros?</div>
                    <div class="env-body">
                        <p>The \\(L_1\\) penalty \\(|\\beta_j|\\) has a corner (non-differentiable point) at \\(\\beta_j = 0\\). This means the subdifferential at zero is the interval \\([-\\lambda, \\lambda]\\). Any gradient of the loss function that falls within this interval can be "absorbed" by the penalty, making zero the optimal solution. In contrast, the \\(L_2\\) penalty \\(\\beta_j^2\\) is smooth everywhere, so the gradient of the total objective at zero equals the gradient of the loss alone, which is generically nonzero.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Comparison: Ridge vs. Lasso Shrinkage)</div>
                    <div class="env-body">
                        <p>In the orthonormal case:</p>
                        <ul>
                            <li><strong>Ridge:</strong> \\(\\hat{\\beta}_j^{\\text{ridge}} = \\hat{\\beta}_j^{\\text{OLS}} / (1 + \\lambda)\\) (proportional shrinkage)</li>
                            <li><strong>Lasso:</strong> \\(\\hat{\\beta}_j^{\\text{lasso}} = \\text{sign}(\\hat{\\beta}_j^{\\text{OLS}}) \\cdot (|\\hat{\\beta}_j^{\\text{OLS}}| - \\lambda)_+\\) (soft thresholding)</li>
                        </ul>
                        <p>Ridge shrinks all coefficients by the same multiplicative factor. The lasso shrinks all coefficients by the same additive amount, pushing small coefficients to exactly zero.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Coordinate Descent for the Lasso)</div>
                    <div class="env-body">
                        <p>Unlike ridge regression, the lasso does not have a general closed-form solution (except in the orthonormal case). The most common algorithm is <strong>coordinate descent</strong>: iterate over each coordinate \\(j = 1, \\ldots, p\\), updating \\(\\beta_j\\) while holding others fixed. Each single-coordinate update reduces to soft thresholding. This is the algorithm used by <code>glmnet</code> (Friedman, Hastie, and Tibshirani, 2010).</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch20-lasso-solution-path',
                    title: 'Lasso Solution Path',
                    description: 'Shows how lasso coefficients change as lambda varies. Variables enter and leave the model at specific lambda values, producing a piecewise linear path.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560,
                            height: 400,
                            scale: 1,
                            originX: 70,
                            originY: 350
                        });

                        // OLS coefficients (what we shrink from)
                        var olsCoefs = [2.8, -2.2, 1.5, -0.8, 0.3, -0.15];
                        var coefColors = [viz.colors.blue, viz.colors.orange, viz.colors.green, viz.colors.red, viz.colors.purple, viz.colors.yellow];
                        var coefLabels = ['B1', 'B2', 'B3', 'B4', 'B5', 'B6'];

                        // Lasso soft thresholding (orthonormal approximation for visualization)
                        function lassoCoef(j, lam) {
                            var b = olsCoefs[j];
                            var sign = b >= 0 ? 1 : -1;
                            var shrunk = Math.abs(b) - lam;
                            return shrunk > 0 ? sign * shrunk : 0;
                        }

                        var lambdaMax = 3.5;
                        var currentLambda = 0;

                        function draw(lam) {
                            var ctx = viz.ctx;
                            var W = 560;
                            var H = 400;
                            var left = 70;
                            var right = W - 30;
                            var top = 30;
                            var bottom = H - 50;
                            var plotW = right - left;
                            var plotH = bottom - top;

                            ctx.fillStyle = viz.colors.bg;
                            ctx.fillRect(0, 0, W, H);

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            ctx.setLineDash([3, 3]);
                            for (var i = 0; i <= 7; i++) {
                                var xg = left + (i / 7) * plotW;
                                ctx.beginPath();
                                ctx.moveTo(xg, top);
                                ctx.lineTo(xg, bottom);
                                ctx.stroke();
                            }
                            for (var i = 0; i <= 6; i++) {
                                var yg = top + (i / 6) * plotH;
                                ctx.beginPath();
                                ctx.moveTo(left, yg);
                                ctx.lineTo(right, yg);
                                ctx.stroke();
                            }
                            ctx.setLineDash([]);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(left, bottom);
                            ctx.lineTo(right, bottom);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(left, top);
                            ctx.lineTo(left, bottom);
                            ctx.stroke();

                            var yRange = 3.5;
                            var zeroY = top + plotH * (yRange / (2 * yRange));

                            // Zero line
                            ctx.strokeStyle = viz.colors.text;
                            ctx.lineWidth = 0.8;
                            ctx.setLineDash([5, 5]);
                            ctx.beginPath();
                            ctx.moveTo(left, zeroY);
                            ctx.lineTo(right, zeroY);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('lambda', left + plotW / 2, H - 5);
                            ctx.save();
                            ctx.translate(15, top + plotH / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('Coefficient Value', 0, 0);
                            ctx.restore();

                            // X-axis ticks
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = 0; i <= 7; i++) {
                                var val = (i / 7) * lambdaMax;
                                ctx.fillText(val.toFixed(1), left + (i / 7) * plotW, bottom + 5);
                            }

                            // Y-axis ticks
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var i = 0; i <= 6; i++) {
                                var val = yRange - (i / 6) * 2 * yRange;
                                ctx.fillText(val.toFixed(1), left - 5, top + (i / 6) * plotH);
                            }

                            function toScreenX(lamVal) {
                                return left + (lamVal / lambdaMax) * plotW;
                            }
                            function toScreenY(coefVal) {
                                return top + ((yRange - coefVal) / (2 * yRange)) * plotH;
                            }

                            // Draw coefficient paths (piecewise linear for lasso)
                            var steps = 300;
                            ctx.save();
                            ctx.beginPath();
                            ctx.rect(left, top, plotW, plotH);
                            ctx.clip();

                            for (var j = 0; j < olsCoefs.length; j++) {
                                ctx.strokeStyle = coefColors[j];
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var s = 0; s <= steps; s++) {
                                    var l = (s / steps) * lambdaMax;
                                    var c = lassoCoef(j, l);
                                    var sx = toScreenX(l);
                                    var sy = toScreenY(c);
                                    if (s === 0) {
                                        ctx.moveTo(sx, sy);
                                    } else {
                                        ctx.lineTo(sx, sy);
                                    }
                                }
                                ctx.stroke();
                            }

                            // Current lambda line
                            if (lam > 0) {
                                ctx.strokeStyle = viz.colors.white;
                                ctx.lineWidth = 1;
                                ctx.setLineDash([4, 4]);
                                ctx.beginPath();
                                ctx.moveTo(toScreenX(lam), top);
                                ctx.lineTo(toScreenX(lam), bottom);
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            // Dots at current lambda
                            for (var j = 0; j < olsCoefs.length; j++) {
                                var cv = lassoCoef(j, lam);
                                var dx = toScreenX(lam);
                                var dy = toScreenY(cv);
                                ctx.beginPath();
                                ctx.arc(dx, dy, 5, 0, 2 * Math.PI);
                                ctx.fillStyle = coefColors[j];
                                ctx.fill();
                                ctx.strokeStyle = viz.colors.white;
                                ctx.lineWidth = 1;
                                ctx.stroke();
                            }

                            ctx.restore();

                            // Legend
                            var legendX = right - 115;
                            var legendY = top + 10;
                            ctx.font = '11px sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'middle';
                            var nonzero = 0;
                            for (var j = 0; j < olsCoefs.length; j++) {
                                var ly = legendY + j * 16;
                                ctx.fillStyle = coefColors[j];
                                ctx.fillRect(legendX, ly - 5, 12, 10);
                                ctx.fillStyle = viz.colors.text;
                                var cv = lassoCoef(j, lam);
                                ctx.fillText(coefLabels[j] + ' = ' + cv.toFixed(2), legendX + 16, ly);
                                if (cv !== 0) nonzero++;
                            }

                            // Count nonzero
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = '12px sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Nonzero: ' + nonzero + ' / ' + olsCoefs.length, legendX, legendY + olsCoefs.length * 16 + 8);

                            // Title
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = 'bold 13px sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Lasso Solution Path (lambda = ' + lam.toFixed(2) + ')', left + plotW / 2, top - 10);
                        }

                        draw(currentLambda);

                        VizEngine.createSlider(controls, 'Lambda', 0, lambdaMax, 0, 0.02, function(val) {
                            currentLambda = val;
                            draw(val);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Consider a univariate regression with \\(\\hat{\\beta}^{\\text{OLS}} = 2.5\\) and the lasso penalty \\(\\lambda |\\beta|\\). Write down the lasso objective, take the subgradient, and find \\(\\hat{\\beta}^{\\text{lasso}}\\) for: (a) \\(\\lambda = 1\\), (b) \\(\\lambda = 2.5\\), (c) \\(\\lambda = 4\\).',
                    hint: 'The subgradient of \\(|\\beta|\\) at zero is the interval \\([-1, 1]\\). For \\(\\beta > 0\\), the derivative of \\(|\\beta|\\) is 1; for \\(\\beta < 0\\), it is \\(-1\\).',
                    solution: 'The objective (assuming orthonormal design scaled so the quadratic part is \\((\\hat{\\beta}^{\\text{OLS}} - \\beta)^2 / 2\\)) is \\(f(\\beta) = (2.5 - \\beta)^2/2 + \\lambda|\\beta|\\). (a) \\(\\lambda = 1\\): For \\(\\beta > 0\\), setting \\(-(2.5 - \\beta) + 1 = 0\\) gives \\(\\beta = 1.5\\). Check: \\(1.5 > 0\\), valid. So \\(\\hat{\\beta}^{\\text{lasso}} = 1.5\\). (b) \\(\\lambda = 2.5\\): \\(\\beta = 2.5 - 2.5 = 0\\). At \\(\\beta = 0\\), the subgradient condition requires \\(2.5 \\in [-2.5, 2.5]\\) which holds (boundary). So \\(\\hat{\\beta}^{\\text{lasso}} = 0\\). (c) \\(\\lambda = 4\\): At \\(\\beta = 0\\), need \\(2.5 \\in [-4, 4]\\), which holds. So \\(\\hat{\\beta}^{\\text{lasso}} = 0\\). In general, \\(\\hat{\\beta}^{\\text{lasso}} = \\text{sign}(2.5) \\cdot \\max(2.5 - \\lambda, 0)\\).'
                },
                {
                    question: 'The lasso can select at most \\(\\min(n, p)\\) variables. Explain why this limitation holds and name a method that overcomes it.',
                    hint: 'Think about the rank of the design matrix and the nature of the \\(L_1\\) optimization problem.',
                    solution: 'The lasso minimizes a convex objective over \\(\\mathbb{R}^p\\). When \\(p > n\\), the design matrix has rank at most \\(n\\), so at most \\(n\\) predictors can be linearly independent. The lasso solution lies on a face of the \\(L_1\\) ball, and the KKT conditions imply that at most \\(n\\) coefficients can be nonzero at a given \\(\\lambda\\). Furthermore, among groups of highly correlated predictors, the lasso tends to select only one arbitrarily and ignore the rest. The <strong>elastic net</strong> (Section 4) overcomes both limitations: by adding an \\(L_2\\) penalty, it can select more than \\(n\\) variables and encourages grouped selection among correlated predictors.'
                }
            ]
        },

        // ============================================================
        // Section 4: Elastic Net: Combining L1 and L2
        // ============================================================
        {
            id: 'ch20-sec04',
            title: 'Elastic Net: Combining L1 and L2',
            content: `
                <h2>Elastic Net: Combining L1 and L2</h2>

                <p>The elastic net (Zou and Hastie, 2005) combines the strengths of ridge regression and the lasso by using a mixture of \\(L_1\\) and \\(L_2\\) penalties.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 20.5 (Elastic Net)</div>
                    <div class="env-body">
                        <p>The <strong>elastic net estimator</strong> solves:</p>
                        \\[
                            \\hat{\\boldsymbol{\\beta}}^{\\text{enet}} = \\arg\\min_{\\boldsymbol{\\beta}} \\left\\{ \\frac{1}{2n} \\| \\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta} \\|_2^2 + \\lambda \\left[ \\alpha \\sum_{j=1}^{p} |\\beta_j| + \\frac{1-\\alpha}{2} \\sum_{j=1}^{p} \\beta_j^2 \\right] \\right\\}
                        \\]
                        <p>where \\(\\alpha \\in [0,1]\\) is the <strong>mixing parameter</strong>:</p>
                        <ul>
                            <li>\\(\\alpha = 1\\): pure lasso</li>
                            <li>\\(\\alpha = 0\\): pure ridge</li>
                            <li>\\(0 < \\alpha < 1\\): elastic net</li>
                        </ul>
                        <p>The penalty is \\(\\lambda P_\\alpha(\\boldsymbol{\\beta})\\) where \\(P_\\alpha(\\boldsymbol{\\beta}) = \\alpha \\|\\boldsymbol{\\beta}\\|_1 + \\frac{1-\\alpha}{2} \\|\\boldsymbol{\\beta}\\|_2^2\\).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 20.3 (Grouping Effect)</div>
                    <div class="env-body">
                        <p>Let \\(x_i\\) and \\(x_j\\) be two predictors with correlation \\(\\rho\\). For the elastic net with \\(\\alpha < 1\\), the difference in their coefficient estimates satisfies:</p>
                        \\[
                            |\\hat{\\beta}_i - \\hat{\\beta}_j| \\leq \\frac{\\sqrt{2(1-\\rho)}}{\\lambda(1-\\alpha)} \\| \\mathbf{y} \\|_1.
                        \\]
                        <p>As \\(\\rho \\to 1\\) (predictors become identical), the bound goes to zero, forcing \\(\\hat{\\beta}_i \\approx \\hat{\\beta}_j\\). This is the <strong>grouping effect</strong>: highly correlated predictors receive similar coefficients.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition for the Elastic Net</div>
                    <div class="env-body">
                        <p>Think of the elastic net as getting the best of both worlds:</p>
                        <ul>
                            <li>The \\(L_1\\) part encourages sparsity (variable selection).</li>
                            <li>The \\(L_2\\) part stabilizes the solution, allowing correlated variables to enter or leave together, and enabling selection of more than \\(n\\) variables.</li>
                        </ul>
                        <p>In genomics, for instance, genes in the same pathway often have correlated expression. The lasso might pick one gene arbitrarily; the elastic net identifies the whole group.</p>
                    </div>
                </div>

                <div class="env-block proposition">
                    <div class="env-title">Proposition 20.2 (Elastic Net via Augmented Data)</div>
                    <div class="env-body">
                        <p>The elastic net can be formulated as a lasso problem on augmented data. Define:</p>
                        \\[
                            \\mathbf{X}^* = \\frac{1}{\\sqrt{1 + \\lambda(1-\\alpha)}} \\begin{pmatrix} \\mathbf{X} \\\\ \\sqrt{\\lambda(1-\\alpha)} \\, \\mathbf{I}_p \\end{pmatrix}, \\qquad \\mathbf{y}^* = \\begin{pmatrix} \\mathbf{y} \\\\ \\mathbf{0}_p \\end{pmatrix}.
                        \\]
                        <p>Then the elastic net solution is \\(\\hat{\\boldsymbol{\\beta}}^{\\text{enet}} = \\sqrt{1 + \\lambda(1-\\alpha)} \\, \\hat{\\boldsymbol{\\beta}}^{\\text{lasso}}(\\mathbf{X}^*, \\mathbf{y}^*, \\lambda^*)\\) where \\(\\lambda^* = \\lambda\\alpha / \\sqrt{1 + \\lambda(1-\\alpha)}\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 20.3 (Elastic Net in Practice)</div>
                    <div class="env-body">
                        <p>In a gene expression study with \\(n = 100\\) patients and \\(p = 10{,}000\\) genes, we want to predict a continuous clinical outcome. The lasso selects at most 100 genes and may miss relevant co-expressed genes. Ridge keeps all 10,000 genes, making interpretation difficult. The elastic net with \\(\\alpha = 0.5\\) selects a moderate number of genes (say 200-400), including gene clusters with similar expression patterns.</p>
                        <p>In practice, both \\(\\lambda\\) and \\(\\alpha\\) are chosen by cross-validation, often by first selecting \\(\\alpha\\) from a grid \\(\\{0.1, 0.25, 0.5, 0.75, 0.9, 1\\}\\) and then optimizing \\(\\lambda\\) for each \\(\\alpha\\).</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Naive vs. Corrected Elastic Net</div>
                    <div class="env-body">
                        <p>The "naive" elastic net solution is biased due to the double shrinkage (both \\(L_1\\) and \\(L_2\\) shrink toward zero). Zou and Hastie (2005) recommend a correction: multiply the naive estimates by \\((1 + \\lambda(1-\\alpha))\\). The <code>glmnet</code> package implements this correction by default.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Show that the elastic net penalty \\(P_\\alpha(\\boldsymbol{\\beta}) = \\alpha \\|\\boldsymbol{\\beta}\\|_1 + \\frac{1-\\alpha}{2}\\|\\boldsymbol{\\beta}\\|_2^2\\) is strictly convex for \\(\\alpha < 1\\) but not strictly convex for \\(\\alpha = 1\\).',
                    hint: 'A function is strictly convex if its Hessian is positive definite. Compute the Hessian of the smooth part and analyze the non-smooth part.',
                    solution: 'The \\(L_2\\) part \\(\\frac{1-\\alpha}{2}\\|\\boldsymbol{\\beta}\\|_2^2\\) has Hessian \\((1-\\alpha)\\mathbf{I}_p\\), which is positive definite when \\(\\alpha < 1\\). The \\(L_1\\) part \\(\\alpha\\|\\boldsymbol{\\beta}\\|_1\\) is convex (but not strictly convex and not differentiable). Their sum is the sum of a strictly convex function and a convex function, which is strictly convex when \\(\\alpha < 1\\). This guarantees a unique minimizer for the elastic net objective (given that the loss function is convex). When \\(\\alpha = 1\\) (pure lasso), the penalty is \\(\\|\\boldsymbol{\\beta}\\|_1\\), which is convex but not strictly convex: for example, along the direction \\((1,1,\\ldots,1)\\), the penalty is linear. Combined with a rank-deficient \\(\\mathbf{X}^\\top\\mathbf{X}\\) (when \\(p > n\\)), the lasso objective may have multiple minimizers.'
                },
                {
                    question: 'Consider three predictors where \\(x_1\\) and \\(x_2\\) are perfectly correlated (\\(\\rho_{12} = 1\\)) and \\(x_3\\) is independent. What does the lasso tend to do with \\(\\beta_1\\) and \\(\\beta_2\\)? What about the elastic net?',
                    hint: 'Think about the uniqueness of the solution when predictors are collinear.',
                    solution: 'When \\(x_1\\) and \\(x_2\\) are perfectly correlated, any split \\(\\beta_1 = c\\), \\(\\beta_2 = \\beta_{\\text{total}} - c\\) (where \\(\\beta_{\\text{total}} = \\beta_1 + \\beta_2\\)) produces the same fitted values. The lasso tends to select one of \\(\\{x_1, x_2\\}\\) and set the other to zero (arbitrary selection). The solution is not unique: \\((\\hat{\\beta}_1, 0)\\) and \\((0, \\hat{\\beta}_2)\\) may both be optimal. The elastic net, through its \\(L_2\\) component, enforces the grouping effect: with \\(\\alpha < 1\\), the \\(L_2\\) penalty favors equal splitting, so \\(\\hat{\\beta}_1^{\\text{enet}} \\approx \\hat{\\beta}_2^{\\text{enet}} \\approx \\beta_{\\text{total}}/2\\). This is more stable and interpretable, as both correlated predictors receive similar nonzero coefficients.'
                }
            ]
        },

        // ============================================================
        // Section 5: Geometry of Regularization
        // ============================================================
        {
            id: 'ch20-sec05',
            title: 'Geometry of Regularization',
            content: `
                <h2>Geometry of Regularization</h2>

                <p>The geometric perspective provides deep insight into why different penalties produce qualitatively different estimates. The key idea is to view the penalized problem as a <strong>constrained optimization</strong>.</p>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 20.4 (Constrained Formulation)</div>
                    <div class="env-body">
                        <p>For every \\(\\lambda \\geq 0\\), there exists a \\(t \\geq 0\\) such that the penalized problem:</p>
                        \\[
                            \\min_{\\boldsymbol{\\beta}} \\| \\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta} \\|_2^2 + \\lambda P(\\boldsymbol{\\beta})
                        \\]
                        <p>is equivalent to the constrained problem:</p>
                        \\[
                            \\min_{\\boldsymbol{\\beta}} \\| \\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta} \\|_2^2 \\quad \\text{subject to} \\quad P(\\boldsymbol{\\beta}) \\leq t.
                        \\]
                        <p>The constraint set \\(\\{\\boldsymbol{\\beta} : P(\\boldsymbol{\\beta}) \\leq t\\}\\) defines a region in \\(\\mathbb{R}^p\\), and \\(\\lambda\\) is the Lagrange multiplier associated with this constraint.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Geometric Picture in Two Dimensions</div>
                    <div class="env-body">
                        <p>In the \\((\\beta_1, \\beta_2)\\) plane:</p>
                        <ul>
                            <li>The <strong>OLS contours</strong> are ellipses centered at \\(\\hat{\\boldsymbol{\\beta}}^{\\text{OLS}}\\), representing level sets of the residual sum of squares.</li>
                            <li>The <strong>ridge constraint region</strong> \\(\\beta_1^2 + \\beta_2^2 \\leq t\\) is a <strong>circle</strong> (or sphere in higher dimensions).</li>
                            <li>The <strong>lasso constraint region</strong> \\(|\\beta_1| + |\\beta_2| \\leq t\\) is a <strong>diamond</strong> (cross-polytope).</li>
                            <li>The <strong>elastic net constraint region</strong> is a "rounded diamond," interpolating between the two shapes.</li>
                        </ul>
                        <p>The constrained optimum occurs where the smallest ellipse touches the constraint region. For the diamond (lasso), this contact often occurs at a <strong>corner</strong>, where one coordinate is exactly zero. For the circle (ridge), contact is almost never at an axis, so coefficients are nonzero.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Why Corners Induce Sparsity)</div>
                    <div class="env-body">
                        <p>The \\(L_1\\) ball \\(\\{\\boldsymbol{\\beta} : \\|\\boldsymbol{\\beta}\\|_1 \\leq t\\}\\) has corners at the intersections with the coordinate axes: \\((\\pm t, 0, \\ldots, 0)\\), \\((0, \\pm t, 0, \\ldots, 0)\\), etc. An ellipse (the OLS contour) generically first contacts a convex polytope at one of its vertices or edges. At a vertex, all but one coordinate is zero, giving a sparse solution. In contrast, the \\(L_2\\) ball has no corners; its boundary is smooth everywhere, so the tangency point is generically in the interior of a face (non-sparse).</p>
                    </div>
                </div>

                <p>The interactive visualization below shows the constraint regions and OLS contours in two dimensions. Drag the OLS estimate to see how the regularized solutions change.</p>
            `,
            visualizations: [
                {
                    id: 'ch20-geometry-constraints',
                    title: 'Geometry of Regularization',
                    description: 'Displays the L1 (diamond), L2 (circle), and elastic net constraint regions alongside OLS contours. The OLS solution (red dot) and regularized solutions are shown.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560,
                            height: 480,
                            scale: 55,
                            originX: 280,
                            originY: 260
                        });

                        var olsX = 2.5;
                        var olsY = 1.8;
                        var constraintT = 2.0;
                        var currentAlpha = 1.0; // 1 = lasso, 0 = ridge

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;

                            // Label axes
                            viz.screenText('B1', 540, 270, viz.colors.text, '13px sans-serif', 'right', 'middle');
                            viz.screenText('B2', 290, 15, viz.colors.text, '13px sans-serif', 'center', 'top');

                            // Draw constraint region
                            var steps = 200;

                            // Compute elastic net boundary: alpha|b1| + alpha|b2| + (1-alpha)/2*(b1^2 + b2^2) = t
                            // We'll draw it parametrically in the first quadrant and mirror

                            function drawConstraintRegion() {
                                var al = currentAlpha;
                                var points = [];

                                // Parameterize by angle
                                for (var i = 0; i <= steps; i++) {
                                    var angle = (i / steps) * 2 * Math.PI;
                                    var cosA = Math.cos(angle);
                                    var sinA = Math.sin(angle);

                                    // Find r such that al*(|r*cosA| + |r*sinA|) + (1-al)/2 * r^2 = constraintT
                                    // (1-al)/2 * r^2 + al*(|cosA|+|sinA|)*r - t = 0
                                    var a_coef = (1 - al) / 2;
                                    var b_coef = al * (Math.abs(cosA) + Math.abs(sinA));
                                    var c_coef = -constraintT;
                                    var r;

                                    if (a_coef < 0.001) {
                                        // Pure lasso: r = t / (|cosA| + |sinA|)
                                        r = constraintT / (Math.abs(cosA) + Math.abs(sinA));
                                    } else {
                                        // Quadratic formula
                                        var disc = b_coef * b_coef - 4 * a_coef * c_coef;
                                        r = (-b_coef + Math.sqrt(disc)) / (2 * a_coef);
                                    }

                                    points.push([r * cosA, r * sinA]);
                                }

                                // Fill
                                ctx.save();
                                ctx.beginPath();
                                for (var i = 0; i < points.length; i++) {
                                    var sx = viz.options.originX + points[i][0] * viz.options.scale;
                                    var sy = viz.options.originY - points[i][1] * viz.options.scale;
                                    if (i === 0) ctx.moveTo(sx, sy);
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.closePath();
                                ctx.fillStyle = 'rgba(0, 200, 200, 0.15)';
                                ctx.fill();
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 2.5;
                                ctx.stroke();
                                ctx.restore();
                            }

                            drawConstraintRegion();

                            // Draw OLS contour ellipses
                            // RSS contours: (b1-olsX)^2/s1^2 + (b2-olsY)^2/s2^2 = c
                            var s1 = 1.0; // semi-axis scale for ellipse
                            var s2 = 0.7;
                            var ellipseAngle = 0.3; // slight rotation

                            function drawEllipse(level, dashed) {
                                ctx.save();
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = dashed ? 1 : 1.5;
                                if (dashed) ctx.setLineDash([4, 4]);
                                ctx.beginPath();
                                var r1 = Math.sqrt(level) * s1;
                                var r2 = Math.sqrt(level) * s2;
                                for (var i = 0; i <= 100; i++) {
                                    var angle = (i / 100) * 2 * Math.PI;
                                    var bx = r1 * Math.cos(angle);
                                    var by = r2 * Math.sin(angle);
                                    // Rotate
                                    var rx = bx * Math.cos(ellipseAngle) - by * Math.sin(ellipseAngle);
                                    var ry = bx * Math.sin(ellipseAngle) + by * Math.cos(ellipseAngle);
                                    var px = olsX + rx;
                                    var py = olsY + ry;
                                    var sx = viz.options.originX + px * viz.options.scale;
                                    var sy = viz.options.originY - py * viz.options.scale;
                                    if (i === 0) ctx.moveTo(sx, sy);
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.closePath();
                                ctx.stroke();
                                ctx.setLineDash([]);
                                ctx.restore();
                            }

                            drawEllipse(0.5, true);
                            drawEllipse(1.5, true);
                            drawEllipse(3.0, true);
                            drawEllipse(5.0, true);
                            drawEllipse(8.0, true);

                            // Compute regularized solution (approximate)
                            // Project OLS onto constraint boundary
                            function findRegularized() {
                                var al = currentAlpha;
                                var bestX = 0;
                                var bestY = 0;
                                var bestDist = Infinity;
                                var nsteps = 500;

                                for (var i = 0; i <= nsteps; i++) {
                                    var angle = (i / nsteps) * 2 * Math.PI;
                                    var cosA = Math.cos(angle);
                                    var sinA = Math.sin(angle);

                                    var a_coef = (1 - al) / 2;
                                    var b_coef = al * (Math.abs(cosA) + Math.abs(sinA));
                                    var c_coef = -constraintT;
                                    var r;

                                    if (a_coef < 0.001) {
                                        r = constraintT / (Math.abs(cosA) + Math.abs(sinA));
                                    } else {
                                        var disc = b_coef * b_coef - 4 * a_coef * c_coef;
                                        r = (-b_coef + Math.sqrt(disc)) / (2 * a_coef);
                                    }

                                    var bx = r * cosA;
                                    var by = r * sinA;

                                    // Compute RSS-like distance (using rotated ellipse metric)
                                    var dx = bx - olsX;
                                    var dy = by - olsY;
                                    var rdx = dx * Math.cos(-ellipseAngle) - dy * Math.sin(-ellipseAngle);
                                    var rdy = dx * Math.sin(-ellipseAngle) + dy * Math.cos(-ellipseAngle);
                                    var dist = (rdx / s1) * (rdx / s1) + (rdy / s2) * (rdy / s2);

                                    if (dist < bestDist) {
                                        bestDist = dist;
                                        bestX = bx;
                                        bestY = by;
                                    }
                                }
                                return [bestX, bestY];
                            }

                            // Check if OLS is inside constraint region
                            function isInside(bx, by) {
                                var al = currentAlpha;
                                var val = al * (Math.abs(bx) + Math.abs(by)) + (1 - al) / 2 * (bx * bx + by * by);
                                return val <= constraintT;
                            }

                            var regSol;
                            if (isInside(olsX, olsY)) {
                                regSol = [olsX, olsY];
                            } else {
                                regSol = findRegularized();
                            }

                            // Draw line from OLS to regularized
                            if (Math.abs(regSol[0] - olsX) > 0.01 || Math.abs(regSol[1] - olsY) > 0.01) {
                                viz.drawSegment(olsX, olsY, regSol[0], regSol[1], 'rgba(255,255,255,0.5)', 1, true);
                            }

                            // Draw regularized solution
                            viz.drawPoint(regSol[0], regSol[1], viz.colors.teal, '', 7);
                            viz.drawText('Reg', regSol[0] + 0.2, regSol[1] + 0.3, viz.colors.teal, '12px sans-serif');

                            // Draw OLS point
                            viz.drawPoint(olsX, olsY, viz.colors.red, '', 7);
                            viz.drawText('OLS', olsX + 0.2, olsY + 0.3, viz.colors.red, '12px sans-serif');

                            // Label
                            var labelText;
                            if (currentAlpha > 0.99) labelText = 'Lasso (L1)';
                            else if (currentAlpha < 0.01) labelText = 'Ridge (L2)';
                            else labelText = 'Elastic Net (alpha=' + currentAlpha.toFixed(2) + ')';

                            viz.screenText(labelText, 280, 465, viz.colors.teal, 'bold 13px sans-serif', 'center', 'bottom');
                            viz.screenText('Constraint Region & OLS Contours', 280, 15, viz.colors.text, 'bold 13px sans-serif', 'center', 'top');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Alpha (0=Ridge, 1=Lasso)', 0, 1, 1, 0.05, function(val) {
                            currentAlpha = val;
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Constraint Size (t)', 0.3, 4.0, 2.0, 0.1, function(val) {
                            constraintT = val;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Explain geometrically why the lasso solution is more likely to have zero components than the ridge solution. Use the two-dimensional picture of elliptical contours meeting the constraint region.',
                    hint: 'Consider the shape of the constraint region at the corners (axes) versus the smooth boundary of a circle.',
                    solution: 'In two dimensions, the lasso constraint region \\(\\{(\\beta_1, \\beta_2) : |\\beta_1| + |\\beta_2| \\leq t\\}\\) is a diamond with corners at \\((\\pm t, 0)\\) and \\((0, \\pm t)\\). The OLS contours are ellipses centered at \\(\\hat{\\boldsymbol{\\beta}}^{\\text{OLS}}\\). As we shrink the ellipse from the OLS solution, the first point of contact with the diamond boundary is most likely at a corner, because corners protrude outward. At a corner like \\((t, 0)\\), we have \\(\\beta_2 = 0\\), producing a sparse solution. For ridge, the constraint region \\(\\beta_1^2 + \\beta_2^2 \\leq t\\) is a circle with smooth boundary. The first contact point of an ellipse with a circle is generically at a non-axis point (where both \\(\\beta_1 \\neq 0\\) and \\(\\beta_2 \\neq 0\\)), because the tangency condition involves matching curvatures, not hitting a corner. Only in the measure-zero case where the ellipse axes align perfectly with coordinate axes would one component be exactly zero.'
                },
                {
                    question: 'The \\(L_q\\) penalty \\(\\sum_j |\\beta_j|^q\\) includes \\(q=1\\) (lasso) and \\(q=2\\) (ridge) as special cases. For which values of \\(q\\) is the constraint region convex? For which does it produce sparsity?',
                    hint: 'Plot the unit ball \\(\\{\\boldsymbol{\\beta} : \\sum |\\beta_j|^q = 1\\}\\) for \\(q = 0.5, 1, 1.5, 2\\).',
                    solution: 'The \\(L_q\\) ball \\(\\{\\boldsymbol{\\beta} : \\sum |\\beta_j|^q \\leq t\\}\\) is convex if and only if \\(q \\geq 1\\). For \\(q < 1\\), the ball is non-convex (star-shaped), making the optimization problem non-convex and computationally hard. Sparsity: For \\(q \\leq 1\\), the constraint region has corners or cusps at the axes, producing sparse solutions. For \\(q = 1\\) (lasso), the corners are "sharp" but the region is still convex, giving the best of both worlds: convexity (efficient computation) and sparsity (variable selection). For \\(1 < q < 2\\), the boundary is smooth but more "pointed" near axes than a circle, producing some approximate sparsity but not exact zeros. For \\(q = 2\\) (ridge), the boundary is perfectly smooth with no sparsity. The lasso (\\(q = 1\\)) is special as the smallest \\(q\\) that maintains convexity while producing exact sparsity.'
                }
            ]
        },

        // ============================================================
        // Section 6: Choosing Lambda: Cross-Validation
        // ============================================================
        {
            id: 'ch20-sec06',
            title: 'Choosing Lambda: Cross-Validation',
            content: `
                <h2>Choosing Lambda: Cross-Validation</h2>

                <p>The tuning parameter \\(\\lambda\\) controls the strength of regularization. Choosing \\(\\lambda\\) is critical: too small yields an overfit model (close to OLS), while too large yields an underfit model (all coefficients near zero). Cross-validation is the most widely used approach for selecting \\(\\lambda\\).</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 20.6 (K-Fold Cross-Validation for Regularization)</div>
                    <div class="env-body">
                        <p>Given a grid of candidate values \\(\\lambda_1 > \\lambda_2 > \\cdots > \\lambda_L\\):</p>
                        <ol>
                            <li>Randomly partition the data into \\(K\\) folds (typically \\(K = 5\\) or \\(10\\)).</li>
                            <li>For each fold \\(k = 1, \\ldots, K\\) and each \\(\\lambda_\\ell\\):
                                <ul>
                                    <li>Fit the model on all data except fold \\(k\\) using penalty \\(\\lambda_\\ell\\).</li>
                                    <li>Predict the held-out fold \\(k\\) and compute the prediction error \\(e_{k,\\ell}\\).</li>
                                </ul>
                            </li>
                            <li>For each \\(\\lambda_\\ell\\), compute the average CV error: \\(\\text{CV}(\\lambda_\\ell) = \\frac{1}{K} \\sum_{k=1}^{K} e_{k,\\ell}\\).</li>
                            <li>Choose \\(\\hat{\\lambda} = \\arg\\min_{\\lambda_\\ell} \\text{CV}(\\lambda_\\ell)\\).</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 20.7 (One-Standard-Error Rule)</div>
                    <div class="env-body">
                        <p>Let \\(\\text{SE}(\\lambda_\\ell) = \\text{sd}(e_{1,\\ell}, \\ldots, e_{K,\\ell}) / \\sqrt{K}\\) be the standard error of the CV estimate. The <strong>one-standard-error rule</strong> selects the largest \\(\\lambda\\) (most regularized, simplest model) whose CV error is within one standard error of the minimum:</p>
                        \\[
                            \\hat{\\lambda}_{\\text{1SE}} = \\max \\{ \\lambda_\\ell : \\text{CV}(\\lambda_\\ell) \\leq \\text{CV}(\\hat{\\lambda}) + \\text{SE}(\\hat{\\lambda}) \\}.
                        \\]
                        <p>This rule favors parsimony: among models with comparable performance, choose the simpler one.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 20.5 (Warm Starts and the Lambda Path)</div>
                    <div class="env-body">
                        <p>For the lasso, the entire solution path \\(\\{\\hat{\\boldsymbol{\\beta}}(\\lambda) : \\lambda \\geq 0\\}\\) is piecewise linear in \\(\\lambda\\). Efficient algorithms (e.g., LARS) exploit this. In practice, <code>glmnet</code> computes solutions along a grid of \\(\\lambda\\) values from \\(\\lambda_{\\max}\\) (where all coefficients are zero) down to \\(\\lambda_{\\min} = \\epsilon \\cdot \\lambda_{\\max}\\), using warm starts (initializing at the previous \\(\\lambda\\)'s solution). This makes fitting the entire path only slightly more expensive than fitting a single model.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 20.4 (Interpreting a CV Curve)</div>
                    <div class="env-body">
                        <p>A typical CV curve for the lasso shows:</p>
                        <ul>
                            <li><strong>Left side</strong> (small \\(\\lambda\\)): low bias, high variance; CV error may be high due to overfitting.</li>
                            <li><strong>Middle</strong>: optimal trade-off; CV error is minimized.</li>
                            <li><strong>Right side</strong> (large \\(\\lambda\\)): high bias, low variance; CV error rises as the model is too simple.</li>
                        </ul>
                        <p>The top of the plot often shows the number of nonzero coefficients, which decreases as \\(\\lambda\\) increases.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Other Criteria)</div>
                    <div class="env-body">
                        <p>Alternatives to cross-validation include:</p>
                        <ul>
                            <li><strong>AIC/BIC:</strong> \\(\\text{AIC} = -2\\ell + 2 \\cdot \\text{df}(\\lambda)\\), \\(\\text{BIC} = -2\\ell + \\log(n) \\cdot \\text{df}(\\lambda)\\), where \\(\\text{df}(\\lambda)\\) is the effective degrees of freedom (for ridge: \\(\\sum d_j^2/(d_j^2 + \\lambda)\\); for lasso: the number of nonzero coefficients is an unbiased estimate under mild conditions).</li>
                            <li><strong>Generalized cross-validation (GCV):</strong> \\(\\text{GCV}(\\lambda) = \\frac{\\| \\mathbf{y} - \\hat{\\mathbf{y}}_\\lambda \\|^2 / n}{(1 - \\text{df}(\\lambda)/n)^2}\\).</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Pitfall: Information Leakage</div>
                    <div class="env-body">
                        <p>If you standardize predictors or perform feature screening <em>before</em> splitting into folds, information from the validation set leaks into the training set. Always perform all preprocessing steps <em>within</em> each fold to obtain honest CV estimates.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Explain why the one-standard-error rule tends to select a sparser model than the lambda that minimizes CV error. In what practical situations might you prefer the 1SE rule?',
                    hint: 'Think about the estimation error in the CV curve itself and the trade-off between prediction accuracy and interpretability.',
                    solution: 'The CV error estimate at any \\(\\lambda\\) is itself a random variable with variance. The 1SE rule acknowledges this uncertainty: it says "among all \\(\\lambda\\) values whose CV error is statistically indistinguishable from the best, pick the most regularized one." Since larger \\(\\lambda\\) means more shrinkage and (for the lasso) fewer nonzero coefficients, the 1SE rule selects a sparser, simpler model. This is preferred when: (1) interpretability is important (e.g., identifying a small set of key predictors in a clinical study), (2) the CV curve is flat near the minimum (indicating many models perform similarly), or (3) you want to be conservative against overfitting. If pure prediction accuracy is the goal and the data are plentiful, the minimum CV rule may be preferred.'
                },
                {
                    question: 'For ridge regression with \\(p\\) standardized predictors and singular values \\(d_1, \\ldots, d_p\\), the GCV criterion is \\(\\text{GCV}(\\lambda) = \\frac{\\text{RSS}(\\lambda)/n}{(1 - \\text{df}(\\lambda)/n)^2}\\). Show that this reduces to the formula involving \\(d_j^2/(d_j^2 + \\lambda)\\).',
                    hint: 'Substitute the ridge effective degrees of freedom and the ridge RSS in terms of the SVD.',
                    solution: 'Using the SVD \\(\\mathbf{X} = \\mathbf{U}\\mathbf{D}\\mathbf{V}^\\top\\), the ridge fitted values are \\(\\hat{\\mathbf{y}} = \\sum_{j=1}^p \\frac{d_j^2}{d_j^2 + \\lambda} \\mathbf{u}_j \\mathbf{u}_j^\\top \\mathbf{y}\\). So the residual for the \\(j\\)-th component is scaled by \\(\\frac{\\lambda}{d_j^2 + \\lambda}\\). The RSS is \\(\\text{RSS}(\\lambda) = \\sum_{j=1}^p \\frac{\\lambda^2}{(d_j^2 + \\lambda)^2} (\\mathbf{u}_j^\\top \\mathbf{y})^2 + \\sum_{j=p+1}^n (\\mathbf{u}_j^\\top \\mathbf{y})^2\\). The effective degrees of freedom is \\(\\text{df}(\\lambda) = \\sum_{j=1}^p d_j^2/(d_j^2 + \\lambda)\\). Substituting into the GCV formula: \\(\\text{GCV}(\\lambda) = \\frac{\\text{RSS}(\\lambda)/n}{(1 - \\frac{1}{n}\\sum_{j=1}^p d_j^2/(d_j^2 + \\lambda))^2}\\). This gives an explicit, computable formula in terms of the singular values and \\(\\lambda\\), avoiding the need for matrix inversion at each \\(\\lambda\\).'
                }
            ]
        },

        // ============================================================
        // Section 7: Connections to Bayesian Priors
        // ============================================================
        {
            id: 'ch20-sec07',
            title: 'Connections to Bayesian Priors',
            content: `
                <h2>Connections to Bayesian Priors</h2>

                <p>There is an elegant correspondence between regularized regression and Bayesian inference. This connection provides both theoretical insight and practical guidance for choosing penalties.</p>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 20.6 (Penalized Estimation as MAP Estimation)</div>
                    <div class="env-body">
                        <p>Consider the Bayesian linear model \\(\\mathbf{y} \\mid \\boldsymbol{\\beta}, \\sigma^2 \\sim N(\\mathbf{X}\\boldsymbol{\\beta}, \\sigma^2 \\mathbf{I})\\) with a prior \\(\\pi(\\boldsymbol{\\beta})\\). The <strong>maximum a posteriori (MAP)</strong> estimate is:</p>
                        \\[
                            \\hat{\\boldsymbol{\\beta}}^{\\text{MAP}} = \\arg\\max_{\\boldsymbol{\\beta}} \\left\\{ \\log p(\\mathbf{y} \\mid \\boldsymbol{\\beta}) + \\log \\pi(\\boldsymbol{\\beta}) \\right\\} = \\arg\\min_{\\boldsymbol{\\beta}} \\left\\{ \\| \\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta} \\|_2^2 - 2\\sigma^2 \\log \\pi(\\boldsymbol{\\beta}) \\right\\}.
                        \\]
                        <p>The penalty function \\(P(\\boldsymbol{\\beta}) = -\\log \\pi(\\boldsymbol{\\beta})\\) (up to a constant) determines the type of regularization.</p>
                    </div>
                </div>

                <div class="env-block corollary">
                    <div class="env-title">Corollary 20.1 (Ridge = Gaussian Prior)</div>
                    <div class="env-body">
                        <p>If \\(\\beta_j \\overset{\\text{iid}}{\\sim} N(0, \\tau^2)\\) independently, then \\(-\\log \\pi(\\boldsymbol{\\beta}) = \\frac{1}{2\\tau^2} \\sum_j \\beta_j^2 + \\text{const}\\). The MAP estimate is the ridge estimator with \\(\\lambda = \\sigma^2 / \\tau^2\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>The log-posterior (up to a constant) is:</p>
                        \\[
                            \\log p(\\boldsymbol{\\beta} \\mid \\mathbf{y}) \\propto -\\frac{1}{2\\sigma^2} \\| \\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta} \\|_2^2 - \\frac{1}{2\\tau^2} \\sum_{j=1}^p \\beta_j^2.
                        \\]
                        <p>Maximizing this is equivalent to minimizing:</p>
                        \\[
                            \\| \\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta} \\|_2^2 + \\frac{\\sigma^2}{\\tau^2} \\sum_{j=1}^p \\beta_j^2
                        \\]
                        <p>which is exactly the ridge objective with \\(\\lambda = \\sigma^2 / \\tau^2\\). A small prior variance \\(\\tau^2\\) (strong belief that coefficients are near zero) corresponds to large \\(\\lambda\\) (strong regularization).</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block corollary">
                    <div class="env-title">Corollary 20.2 (Lasso = Laplace Prior)</div>
                    <div class="env-body">
                        <p>If \\(\\beta_j \\overset{\\text{iid}}{\\sim} \\text{Laplace}(0, b)\\) with density \\(\\pi(\\beta_j) = \\frac{1}{2b} \\exp(-|\\beta_j|/b)\\), then \\(-\\log \\pi(\\boldsymbol{\\beta}) = \\frac{1}{b} \\sum_j |\\beta_j| + \\text{const}\\). The MAP estimate is the lasso estimator with \\(\\lambda = \\sigma^2 / (nb)\\).</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Comparing Gaussian and Laplace Priors</div>
                    <div class="env-body">
                        <p>The Gaussian prior \\(N(0, \\tau^2)\\) is bell-shaped: it believes most coefficients are moderate in size and discourages extreme values through its light tails.</p>
                        <p>The Laplace prior \\(\\text{Laplace}(0, b)\\) has a sharp peak at zero and heavier tails: it simultaneously expects many coefficients to be exactly (or nearly) zero while allowing a few to be large. This reflects the sparsity assumption: most predictors are irrelevant, but the relevant ones may have substantial effects.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Beyond MAP: Full Bayesian vs. Penalized Likelihood)</div>
                    <div class="env-body">
                        <p>The MAP interpretation identifies the mode of the posterior, but the full Bayesian approach uses the entire posterior distribution \\(p(\\boldsymbol{\\beta} \\mid \\mathbf{y})\\), providing uncertainty quantification through credible intervals and posterior predictive distributions. Key differences:</p>
                        <ul>
                            <li><strong>Posterior mean vs. mode:</strong> For the Laplace prior, the posterior mean does not produce exact zeros (it is not sparse), even though the mode (MAP/lasso) is sparse. Sparsity in the lasso is a property of the mode, not the full posterior.</li>
                            <li><strong>Uncertainty quantification:</strong> Regularized methods do not directly provide standard errors. The Bayesian approach yields posterior credible intervals naturally.</li>
                            <li><strong>Spike-and-slab priors:</strong> For true Bayesian variable selection, spike-and-slab priors (a mixture of a point mass at 0 and a diffuse distribution) are more appropriate than continuous shrinkage priors.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 20.8 (Elastic Net Prior)</div>
                    <div class="env-body">
                        <p>The elastic net corresponds to a MAP estimate under the prior:</p>
                        \\[
                            \\pi(\\boldsymbol{\\beta}) \\propto \\exp\\left( -\\frac{\\lambda}{\\sigma^2} \\left[ \\alpha \\sum_j |\\beta_j| + \\frac{1-\\alpha}{2} \\sum_j \\beta_j^2 \\right] \\right)
                        \\]
                        <p>which is a product of independent Laplace-Gaussian mixture densities. This can be seen as a compromise between the Gaussian and Laplace priors.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 20.5 (Horseshoe Prior)</div>
                    <div class="env-body">
                        <p>Modern Bayesian shrinkage uses more sophisticated priors. The <strong>horseshoe prior</strong> (Carvalho, Polson, and Scott, 2010) places:</p>
                        \\[
                            \\beta_j \\mid \\lambda_j, \\tau \\sim N(0, \\lambda_j^2 \\tau^2), \\qquad \\lambda_j \\sim \\text{Cauchy}^+(0,1).
                        \\]
                        <p>The half-Cauchy hyperprior on \\(\\lambda_j\\) creates an "infinitely tall spike at zero and heavy tails," providing stronger shrinkage of noise coefficients toward zero while barely shrinking true signals. This yields excellent performance in sparse settings without the need to tune \\(\\lambda\\) via cross-validation.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Summary: Penalty-Prior Correspondence</div>
                    <div class="env-body">
                        <table style="width:100%; border-collapse:collapse; margin:0.5em 0;">
                            <thead>
                                <tr style="border-bottom:2px solid #666;">
                                    <th style="text-align:left; padding:4px 8px;">Penalty</th>
                                    <th style="text-align:left; padding:4px 8px;">Prior</th>
                                    <th style="text-align:left; padding:4px 8px;">Sparsity</th>
                                    <th style="text-align:left; padding:4px 8px;">Method</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style="border-bottom:1px solid #444;">
                                    <td style="padding:4px 8px;">\\(\\sum \\beta_j^2\\)</td>
                                    <td style="padding:4px 8px;">Gaussian \\(N(0, \\tau^2)\\)</td>
                                    <td style="padding:4px 8px;">No</td>
                                    <td style="padding:4px 8px;">Ridge</td>
                                </tr>
                                <tr style="border-bottom:1px solid #444;">
                                    <td style="padding:4px 8px;">\\(\\sum |\\beta_j|\\)</td>
                                    <td style="padding:4px 8px;">Laplace(0, b)</td>
                                    <td style="padding:4px 8px;">Yes (MAP)</td>
                                    <td style="padding:4px 8px;">Lasso</td>
                                </tr>
                                <tr style="border-bottom:1px solid #444;">
                                    <td style="padding:4px 8px;">\\(\\alpha \\sum |\\beta_j| + \\frac{1-\\alpha}{2}\\sum \\beta_j^2\\)</td>
                                    <td style="padding:4px 8px;">Laplace-Gaussian mix</td>
                                    <td style="padding:4px 8px;">Yes (MAP)</td>
                                    <td style="padding:4px 8px;">Elastic Net</td>
                                </tr>
                                <tr>
                                    <td style="padding:4px 8px;">(implicit)</td>
                                    <td style="padding:4px 8px;">Horseshoe</td>
                                    <td style="padding:4px 8px;">Yes (posterior)</td>
                                    <td style="padding:4px 8px;">Bayesian shrinkage</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Derive the MAP estimator for the Laplace prior case. Starting from \\(\\mathbf{y} \\mid \\boldsymbol{\\beta} \\sim N(\\mathbf{X}\\boldsymbol{\\beta}, \\sigma^2 \\mathbf{I})\\) and \\(\\beta_j \\overset{\\text{iid}}{\\sim} \\text{Laplace}(0, b)\\), show that maximizing the log-posterior leads to the lasso objective.',
                    hint: 'Write the log-likelihood and log-prior, combine them, and identify the resulting optimization problem.',
                    solution: 'The log-likelihood is \\(\\ell(\\boldsymbol{\\beta}) = -\\frac{n}{2}\\log(2\\pi\\sigma^2) - \\frac{1}{2\\sigma^2}\\|\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}\\|_2^2\\). The log-prior is \\(\\log\\pi(\\boldsymbol{\\beta}) = -p\\log(2b) - \\frac{1}{b}\\sum_{j=1}^p |\\beta_j|\\). The log-posterior is \\(\\log p(\\boldsymbol{\\beta} \\mid \\mathbf{y}) = \\ell(\\boldsymbol{\\beta}) + \\log\\pi(\\boldsymbol{\\beta}) + \\text{const}\\). Maximizing this is equivalent to minimizing \\(\\frac{1}{2\\sigma^2}\\|\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}\\|_2^2 + \\frac{1}{b}\\sum_j |\\beta_j|\\), or equivalently \\(\\frac{1}{2}\\|\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}\\|_2^2 + \\frac{\\sigma^2}{b}\\sum_j |\\beta_j|\\). This is the lasso objective with \\(\\lambda = \\sigma^2/b\\) (or \\(\\lambda = \\sigma^2/(nb)\\) if using the \\(1/(2n)\\) convention). Larger \\(b\\) (more dispersed prior, weaker belief in sparsity) corresponds to smaller \\(\\lambda\\) (less regularization).'
                },
                {
                    question: 'The Laplace prior has heavier tails than the Gaussian prior. Explain how this affects the shrinkage behavior of the lasso compared to ridge, particularly for large true coefficients.',
                    hint: 'Compare how the penalty grows for large \\(|\\beta_j|\\) under each prior, and what this implies for the balance between the likelihood and the prior.',
                    solution: 'The Gaussian prior penalizes \\(\\beta_j\\) proportionally to \\(\\beta_j^2\\), which grows quadratically. For a coefficient with a large true effect, the quadratic penalty is severe: ridge pulls it strongly toward zero, introducing substantial bias for large signals. The Laplace prior penalizes proportionally to \\(|\\beta_j|\\), which grows only linearly. For large \\(|\\beta_j|\\), the linear penalty is relatively mild compared to the quadratic likelihood term \\(\\|\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}\\|^2\\), so the lasso bias for large true coefficients is smaller. In Bayesian terms, the heavy tails of the Laplace prior are more "permissive" of large coefficients: the prior does not strongly resist large values the way the Gaussian does. The combined effect is that the lasso shrinks small (noise) coefficients aggressively to zero while leaving large (signal) coefficients relatively intact, whereas ridge applies a uniform proportional shrinkage to all coefficients regardless of size.'
                }
            ]
        }
    ]
});
