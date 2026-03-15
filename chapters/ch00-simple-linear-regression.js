window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch00',
    number: 0,
    title: 'Simple Linear Regression Review',
    subtitle: 'The Foundation of Statistical Modeling',
    sections: [
        // ====================================================================
        // SECTION 1: The Linear Model
        // ====================================================================
        {
            id: 'ch00-sec01',
            title: 'The Linear Model',
            content: `
                <h2>The Linear Model</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Chapter Overview</div>
                    <div class="env-body">
                        <p>This opening chapter reviews the simple linear regression model, the single most important
                        building block in all of statistical modeling. We revisit the model assumptions, derive the
                        ordinary least squares estimators, establish their sampling distributions, and explore
                        goodness-of-fit decompositions. The chapter closes with prediction and confidence intervals,
                        setting the stage for multiple regression and generalized linear models in later chapters.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Motivation</div>
                    <div class="env-body">
                        <p>Suppose a researcher observes pairs \\((x_i, y_i)\\) and suspects a linear relationship.
                        The fundamental question is: <em>how should we draw the "best" straight line through these
                        points, and what can we infer about the underlying relationship from a finite sample?</em>
                        Simple linear regression provides the answers.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.1 (Simple Linear Regression Model)</div>
                    <div class="env-body">
                        <p>The <strong>simple linear regression model</strong> specifies</p>
                        \\[
                            Y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i, \\qquad i = 1, \\ldots, n,
                        \\]
                        <p>where</p>
                        <ul>
                            <li>\\(Y_i\\) is the random response variable for the \\(i\\)-th observation,</li>
                            <li>\\(x_i\\) is the fixed (non-random) predictor value,</li>
                            <li>\\(\\beta_0\\) (intercept) and \\(\\beta_1\\) (slope) are unknown parameters,</li>
                            <li>\\(\\varepsilon_i\\) are independent random errors.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.2 (Gauss-Markov Assumptions)</div>
                    <div class="env-body">
                        <p>The classical linear model relies on the following assumptions:</p>
                        <ol>
                            <li><strong>Linearity:</strong> \\(E[Y_i \\mid x_i] = \\beta_0 + \\beta_1 x_i\\).</li>
                            <li><strong>Independence:</strong> The errors \\(\\varepsilon_1, \\ldots, \\varepsilon_n\\) are mutually independent.</li>
                            <li><strong>Homoscedasticity:</strong> \\(\\operatorname{Var}(\\varepsilon_i) = \\sigma^2\\) for all \\(i\\) (constant variance).</li>
                            <li><strong>Zero mean:</strong> \\(E[\\varepsilon_i] = 0\\).</li>
                        </ol>
                        <p>For inference (hypothesis tests and confidence intervals), we additionally assume:</p>
                        <ol start="5">
                            <li><strong>Normality:</strong> \\(\\varepsilon_i \\sim N(0, \\sigma^2)\\).</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark</div>
                    <div class="env-body">
                        <p>Under assumptions 1-4 (without normality), the Gauss-Markov theorem guarantees that the
                        OLS estimators are the best linear unbiased estimators (BLUE). Normality is needed to
                        establish exact \\(t\\)- and \\(F\\)-distributions for test statistics. By the central limit
                        theorem, these distributional results hold approximately for large \\(n\\) even without
                        normality.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 0.1 (Exam Scores and Study Hours)</div>
                    <div class="env-body">
                        <p>A statistics instructor collects data on hours studied (\\(x\\)) and exam scores (\\(y\\))
                        for \\(n = 20\\) students. The model</p>
                        \\[
                            \\text{Score}_i = \\beta_0 + \\beta_1 \\cdot \\text{Hours}_i + \\varepsilon_i
                        \\]
                        <p>posits that expected exam score increases linearly with study time, with \\(\\beta_1\\)
                        representing the expected score gain per additional hour of study. The interactive
                        visualization below lets you explore how moving data points changes the fitted line.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch00-scatter-ols',
                    title: 'Interactive Scatter Plot with OLS Line',
                    description: 'Drag points to see how the OLS regression line and residuals update in real time. Add noise or change the sample size to explore the effect on the fit.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400,
                            scale: 50, originX: 60, originY: 360
                        });

                        var n = 12;
                        var trueB0 = 0.5;
                        var trueB1 = 0.6;
                        var noiseSigma = 0.4;
                        var showResiduals = false;

                        // Generate initial data
                        var dataX = [];
                        var dataY = [];

                        function generateData() {
                            dataX = [];
                            dataY = [];
                            for (var i = 0; i < n; i++) {
                                var xi = 0.5 + (i / (n - 1)) * 8;
                                var yi = trueB0 + trueB1 * xi + VizEngine.randomNormal(0, noiseSigma);
                                dataX.push(xi);
                                dataY.push(Math.max(0, yi));
                            }
                        }

                        function computeOLS() {
                            var xbar = VizEngine.mean(dataX);
                            var ybar = VizEngine.mean(dataY);
                            var sxy = 0, sxx = 0;
                            for (var i = 0; i < dataX.length; i++) {
                                sxy += (dataX[i] - xbar) * (dataY[i] - ybar);
                                sxx += (dataX[i] - xbar) * (dataX[i] - xbar);
                            }
                            var b1 = sxx > 1e-12 ? sxy / sxx : 0;
                            var b0 = ybar - b1 * xbar;
                            return { b0: b0, b1: b1, xbar: xbar, ybar: ybar };
                        }

                        function draw() {
                            viz.clear();
                            // Draw grid
                            var ctx = viz.ctx;

                            // Light grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var gx = 0; gx <= 9; gx++) {
                                var sx = viz.toScreen(gx, 0)[0];
                                ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, viz.height); ctx.stroke();
                            }
                            for (var gy = 0; gy <= 7; gy++) {
                                var sy = viz.toScreen(0, gy)[1];
                                ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(viz.width, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(60, 360); ctx.lineTo(viz.width - 10, 360); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(60, 360); ctx.lineTo(60, 10); ctx.stroke();

                            // Tick labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tx = 1; tx <= 9; tx++) {
                                ctx.fillText(tx.toString(), viz.toScreen(tx, 0)[0], 364);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var ty = 1; ty <= 7; ty++) {
                                ctx.fillText(ty.toString(), 54, viz.toScreen(0, ty)[1]);
                            }

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('x', viz.width / 2 + 20, 380);
                            ctx.save();
                            ctx.translate(18, viz.height / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('y', 0, 0);
                            ctx.restore();

                            var ols = computeOLS();

                            // Draw residuals
                            if (showResiduals) {
                                for (var i = 0; i < dataX.length; i++) {
                                    var yhat = ols.b0 + ols.b1 * dataX[i];
                                    viz.drawSegment(dataX[i], dataY[i], dataX[i], yhat, viz.colors.red + '88', 1.5, true);
                                }
                            }

                            // Draw OLS line
                            var lineF = function(x) { return ols.b0 + ols.b1 * x; };
                            viz.drawFunction(lineF, -0.5, 10, viz.colors.blue, 2.5);

                            // Draw data points
                            for (var j = 0; j < dataX.length; j++) {
                                viz.drawPoint(dataX[j], dataY[j], viz.colors.orange, null, 5);
                            }

                            // Info text
                            var b0Text = ols.b0.toFixed(3);
                            var b1Text = ols.b1.toFixed(3);
                            viz.screenText('y = ' + b0Text + ' + ' + b1Text + 'x', viz.width - 10, 25, viz.colors.white, 13, 'right');
                            viz.screenText('n = ' + dataX.length, viz.width - 10, 45, viz.colors.text, 11, 'right');

                            // R-squared
                            var ybar = VizEngine.mean(dataY);
                            var ssTot = 0, ssRes = 0;
                            for (var k = 0; k < dataX.length; k++) {
                                ssTot += (dataY[k] - ybar) * (dataY[k] - ybar);
                                var yh = ols.b0 + ols.b1 * dataX[k];
                                ssRes += (dataY[k] - yh) * (dataY[k] - yh);
                            }
                            var r2 = ssTot > 0 ? 1 - ssRes / ssTot : 0;
                            viz.screenText('R-squared = ' + r2.toFixed(4), viz.width - 10, 63, viz.colors.teal, 11, 'right');
                        }

                        generateData();
                        draw();

                        // Controls
                        VizEngine.createSlider(controls, 'Noise (sigma)', 0.1, 2.0, noiseSigma, 0.1, function(val) {
                            noiseSigma = val;
                            generateData();
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Sample size (n)', 5, 50, n, 1, function(val) {
                            n = Math.round(val);
                            generateData();
                            draw();
                        });

                        VizEngine.createButton(controls, 'Show/Hide Residuals', function() {
                            showResiduals = !showResiduals;
                            draw();
                        });

                        VizEngine.createButton(controls, 'New Sample', function() {
                            generateData();
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Write down the simple linear regression model and clearly state each of the five classical assumptions. For each assumption, give a concrete example of how it could be violated in a study examining the relationship between fertilizer amount and crop yield.',
                    hint: 'Consider issues like polynomial relationships, clustered fields, variable soil quality, and heavy-tailed yield distributions.',
                    solution: 'The model is \\(Y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i\\). The assumptions are: (1) Linearity: \\(E[Y_i] = \\beta_0 + \\beta_1 x_i\\). Violated if yield levels off at high fertilizer (diminishing returns). (2) Independence: errors are independent. Violated if nearby fields share soil characteristics (spatial correlation). (3) Homoscedasticity: \\(\\operatorname{Var}(\\varepsilon_i) = \\sigma^2\\). Violated if yield variability increases with fertilizer amount. (4) Zero mean: \\(E[\\varepsilon_i] = 0\\). Violated if the model systematically omits a relevant predictor (e.g., irrigation). (5) Normality: \\(\\varepsilon_i \\sim N(0, \\sigma^2)\\). Violated if yield has a skewed distribution due to occasional crop failures.'
                },
                {
                    question: 'Suppose \\(x_1 = 1, x_2 = 2, x_3 = 3\\) and \\(y_1 = 2.1, y_2 = 3.9, y_3 = 6.2\\). Compute \\(\\bar{x}\\), \\(\\bar{y}\\), \\(S_{xx}\\), and \\(S_{xy}\\) by hand.',
                    hint: 'Recall \\(S_{xx} = \\sum (x_i - \\bar{x})^2\\) and \\(S_{xy} = \\sum (x_i - \\bar{x})(y_i - \\bar{y})\\).',
                    solution: 'We have \\(\\bar{x} = (1+2+3)/3 = 2\\) and \\(\\bar{y} = (2.1 + 3.9 + 6.2)/3 = 4.0\\overline{6}\\). Then \\(S_{xx} = (1-2)^2 + (2-2)^2 + (3-2)^2 = 1 + 0 + 1 = 2\\). For \\(S_{xy}\\): \\((1-2)(2.1 - 4.0\\overline{6}) + (2-2)(3.9 - 4.0\\overline{6}) + (3-2)(6.2 - 4.0\\overline{6}) = (-1)(-1.9\\overline{6}) + 0 + (1)(2.1\\overline{3}) = 1.9\\overline{6} + 2.1\\overline{3} = 4.1\\). So \\(S_{xx} = 2\\) and \\(S_{xy} = 4.1\\).'
                },
                {
                    question: 'State the Gauss-Markov theorem precisely. Why is "linear" an important qualifier, and what does "best" mean in this context?',
                    hint: 'Think about what BLUE stands for and consider estimators that are not linear functions of \\(Y_1, \\ldots, Y_n\\).',
                    solution: 'The Gauss-Markov theorem states: under assumptions 1-4 (linearity, independence, homoscedasticity, zero mean errors), the OLS estimators \\(\\hat{\\beta}_0\\) and \\(\\hat{\\beta}_1\\) are the best linear unbiased estimators (BLUE) of \\(\\beta_0\\) and \\(\\beta_1\\). "Linear" means the estimator is a linear function of the response values \\(Y_1, \\ldots, Y_n\\), i.e., \\(\\hat{\\beta}_1 = \\sum c_i Y_i\\) for some constants \\(c_i\\). "Best" means minimum variance among all such linear unbiased estimators. The theorem does not say OLS is the best among all possible estimators (nonlinear estimators might have lower MSE, e.g., ridge regression which introduces bias to reduce variance).'
                }
            ]
        },

        // ====================================================================
        // SECTION 2: Ordinary Least Squares Estimation
        // ====================================================================
        {
            id: 'ch00-sec02',
            title: 'Ordinary Least Squares Estimation',
            content: `
                <h2>Ordinary Least Squares Estimation</h2>

                <div class="env-block intuition">
                    <div class="env-title">Key Idea</div>
                    <div class="env-body">
                        <p>OLS finds the line that minimizes the total squared vertical distance from the
                        data points to the line. This "least squares" criterion has deep connections to
                        maximum likelihood estimation under normality and to orthogonal projection in
                        linear algebra.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.3 (Residual Sum of Squares)</div>
                    <div class="env-body">
                        <p>The <strong>residual sum of squares</strong> (RSS) is</p>
                        \\[
                            Q(\\beta_0, \\beta_1) = \\sum_{i=1}^{n} (y_i - \\beta_0 - \\beta_1 x_i)^2.
                        \\]
                        <p>The OLS estimators \\(\\hat{\\beta}_0, \\hat{\\beta}_1\\) minimize \\(Q\\).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 0.1 (OLS Estimators)</div>
                    <div class="env-body">
                        <p>The ordinary least squares estimators are</p>
                        \\[
                            \\hat{\\beta}_1 = \\frac{S_{xy}}{S_{xx}} = \\frac{\\sum_{i=1}^{n}(x_i - \\bar{x})(y_i - \\bar{y})}{\\sum_{i=1}^{n}(x_i - \\bar{x})^2},
                            \\qquad
                            \\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x},
                        \\]
                        <p>where \\(\\bar{x} = \\frac{1}{n}\\sum x_i\\) and \\(\\bar{y} = \\frac{1}{n}\\sum y_i\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Setting the partial derivatives of \\(Q\\) to zero:</p>
                        \\[
                            \\frac{\\partial Q}{\\partial \\beta_0} = -2\\sum_{i=1}^{n}(y_i - \\beta_0 - \\beta_1 x_i) = 0
                            \\quad \\Longrightarrow \\quad
                            n\\beta_0 + \\beta_1 \\sum x_i = \\sum y_i,
                        \\]
                        \\[
                            \\frac{\\partial Q}{\\partial \\beta_1} = -2\\sum_{i=1}^{n} x_i(y_i - \\beta_0 - \\beta_1 x_i) = 0
                            \\quad \\Longrightarrow \\quad
                            \\beta_0 \\sum x_i + \\beta_1 \\sum x_i^2 = \\sum x_i y_i.
                        \\]
                        <p>These are the <em>normal equations</em>. From the first equation, \\(\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x}\\). Substituting into the second and simplifying yields</p>
                        \\[
                            \\hat{\\beta}_1 = \\frac{\\sum x_i y_i - n\\bar{x}\\bar{y}}{\\sum x_i^2 - n\\bar{x}^2} = \\frac{S_{xy}}{S_{xx}}.
                        \\]
                        <p>The Hessian matrix \\(H = 2\\begin{pmatrix} n & \\sum x_i \\\\ \\sum x_i & \\sum x_i^2 \\end{pmatrix}\\) is positive definite (its determinant is \\(4n\\,S_{xx} > 0\\) when not all \\(x_i\\) are equal), confirming this is a minimum.</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.4 (Fitted Values and Residuals)</div>
                    <div class="env-body">
                        <p>The <strong>fitted values</strong> are \\(\\hat{y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_i\\).
                        The <strong>residuals</strong> are</p>
                        \\[
                            e_i = y_i - \\hat{y}_i = y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_i.
                        \\]
                        <p>Key properties of the residuals:</p>
                        <ul>
                            <li>\\(\\sum_{i=1}^{n} e_i = 0\\) (residuals sum to zero),</li>
                            <li>\\(\\sum_{i=1}^{n} x_i e_i = 0\\) (residuals are orthogonal to the predictor).</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 0.2 (Unbiased Variance Estimator)</div>
                    <div class="env-body">
                        <p>An unbiased estimator of \\(\\sigma^2\\) is</p>
                        \\[
                            \\hat{\\sigma}^2 = s^2 = \\frac{\\text{RSS}}{n - 2} = \\frac{\\sum_{i=1}^{n} e_i^2}{n - 2}.
                        \\]
                        <p>The denominator \\(n - 2\\) reflects the two degrees of freedom consumed by estimating \\(\\beta_0\\) and \\(\\beta_1\\). The quantity \\(s = \\sqrt{s^2}\\) is called the <strong>residual standard error</strong>.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 0.2 (Continuing Example 0.1)</div>
                    <div class="env-body">
                        <p>With \\(\\bar{x} = 2\\), \\(\\bar{y} \\approx 4.067\\), \\(S_{xx} = 2\\), and \\(S_{xy} = 4.1\\):</p>
                        \\[
                            \\hat{\\beta}_1 = \\frac{4.1}{2} = 2.05, \\qquad
                            \\hat{\\beta}_0 = 4.067 - 2.05 \\times 2 = -0.033.
                        \\]
                        <p>The fitted equation is \\(\\hat{y} = -0.033 + 2.05x\\). The residuals are:</p>
                        \\[
                            e_1 = 2.1 - (-0.033 + 2.05) = 0.083, \\quad
                            e_2 = 3.9 - (-0.033 + 4.10) = -0.167, \\quad
                            e_3 = 6.2 - (-0.033 + 6.15) = 0.083.
                        \\]
                        <p>We verify that \\(\\sum e_i = 0.083 - 0.167 + 0.083 \\approx 0\\) (up to rounding).</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Derive the OLS estimator \\(\\hat{\\beta}_1\\) by completing the square in \\(Q(\\beta_0, \\beta_1)\\) rather than using calculus. (Hint: first minimize over \\(\\beta_0\\) for a fixed \\(\\beta_1\\), then minimize the resulting expression over \\(\\beta_1\\).)',
                    hint: 'With \\(\\beta_0\\) optimized out, \\(Q\\) becomes a quadratic function of \\(\\beta_1\\) alone.',
                    solution: 'Fix \\(\\beta_1\\). Treating \\(Q\\) as a function of \\(\\beta_0\\): \\(Q = \\sum(y_i - \\beta_1 x_i - \\beta_0)^2\\). This is minimized at \\(\\beta_0^* = \\bar{y} - \\beta_1 \\bar{x}\\). Substituting back: \\(Q = \\sum[(y_i - \\bar{y}) - \\beta_1(x_i - \\bar{x})]^2 = \\sum(y_i - \\bar{y})^2 - 2\\beta_1 S_{xy} + \\beta_1^2 S_{xx} = S_{xx}(\\beta_1 - S_{xy}/S_{xx})^2 + S_{yy} - S_{xy}^2/S_{xx}\\). This is minimized when \\(\\beta_1 = S_{xy}/S_{xx} = \\hat{\\beta}_1\\), and the minimum value of \\(Q\\) is \\(S_{yy} - S_{xy}^2/S_{xx}\\), which equals \\(\\text{RSS}\\).'
                },
                {
                    question: 'Show that the OLS estimators satisfy \\(\\hat{\\beta}_1 = \\sum_{i=1}^n c_i Y_i\\) where \\(c_i = (x_i - \\bar{x})/S_{xx}\\). Verify that \\(\\sum c_i = 0\\) and \\(\\sum c_i x_i = 1\\).',
                    hint: 'Write \\(S_{xy} = \\sum(x_i - \\bar{x})Y_i\\) since the \\(\\bar{y}\\) term vanishes.',
                    solution: 'We have \\(\\hat{\\beta}_1 = S_{xy}/S_{xx} = \\frac{1}{S_{xx}}\\sum(x_i - \\bar{x})(Y_i - \\bar{Y})\\). Since \\(\\sum(x_i - \\bar{x})\\bar{Y} = \\bar{Y}\\sum(x_i - \\bar{x}) = 0\\), this simplifies to \\(\\hat{\\beta}_1 = \\sum c_i Y_i\\) with \\(c_i = (x_i - \\bar{x})/S_{xx}\\). Now: \\(\\sum c_i = \\sum(x_i - \\bar{x})/S_{xx} = 0\\), and \\(\\sum c_i x_i = \\sum(x_i - \\bar{x})x_i / S_{xx} = \\sum(x_i - \\bar{x})(x_i - \\bar{x} + \\bar{x})/S_{xx} = (S_{xx} + \\bar{x} \\cdot 0)/S_{xx} = 1\\). These two properties are precisely what ensure \\(\\hat{\\beta}_1\\) is unbiased: \\(E[\\hat{\\beta}_1] = \\sum c_i(\\beta_0 + \\beta_1 x_i) = \\beta_0 \\sum c_i + \\beta_1 \\sum c_i x_i = \\beta_1\\).'
                },
                {
                    question: 'Prove that \\(E[\\hat{\\sigma}^2] = \\sigma^2\\), i.e., that dividing by \\(n-2\\) (rather than \\(n\\)) gives an unbiased estimate of \\(\\sigma^2\\). (Hint: use the fact that \\(\\text{RSS}/\\sigma^2 \\sim \\chi^2_{n-2}\\) under normality, or derive it directly from the bias of \\(\\sum e_i^2\\).)',
                    hint: 'Show that \\(E[\\sum e_i^2] = (n-2)\\sigma^2\\) by computing \\(E[e_i^2]\\) and using the fact that \\(\\operatorname{Var}(e_i) = \\sigma^2(1 - h_{ii})\\) where \\(h_{ii}\\) is the \\(i\\)-th leverage.',
                    solution: 'Under the model, \\(\\mathbf{e} = (I - H)\\mathbf{Y}\\) where \\(H = X(X^TX)^{-1}X^T\\) is the hat matrix with \\(\\operatorname{tr}(H) = 2\\). Then \\(E[\\text{RSS}] = E[\\mathbf{Y}^T(I-H)\\mathbf{Y}] = \\operatorname{tr}((I-H)\\sigma^2 I) + \\boldsymbol{\\mu}^T(I-H)\\boldsymbol{\\mu}\\). Since \\(H\\boldsymbol{\\mu} = \\boldsymbol{\\mu}\\) (the mean vector lies in the column space of \\(X\\)), the second term vanishes. The first term is \\(\\sigma^2 \\operatorname{tr}(I - H) = \\sigma^2(n - 2)\\). Therefore \\(E[\\text{RSS}/(n-2)] = \\sigma^2\\).'
                }
            ]
        },

        // ====================================================================
        // SECTION 3: Statistical Inference for Coefficients
        // ====================================================================
        {
            id: 'ch00-sec03',
            title: 'Statistical Inference for Coefficients',
            content: `
                <h2>Statistical Inference for Coefficients</h2>

                <div class="env-block intuition">
                    <div class="env-title">From Estimation to Inference</div>
                    <div class="env-body">
                        <p>Having obtained point estimates \\(\\hat{\\beta}_0\\) and \\(\\hat{\\beta}_1\\),
                        we need to quantify their precision. How variable are these estimates across
                        repeated samples? Can we reject the null hypothesis that the slope is zero?
                        The answers depend on the sampling distributions of the OLS estimators.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 0.3 (Sampling Distribution of OLS Estimators)</div>
                    <div class="env-body">
                        <p>Under the full classical assumptions (including normality):</p>
                        \\[
                            \\hat{\\beta}_1 \\sim N\\!\\left(\\beta_1, \\frac{\\sigma^2}{S_{xx}}\\right),
                            \\qquad
                            \\hat{\\beta}_0 \\sim N\\!\\left(\\beta_0, \\sigma^2\\left(\\frac{1}{n} + \\frac{\\bar{x}^2}{S_{xx}}\\right)\\right).
                        \\]
                        <p>Moreover, \\(\\hat{\\beta}_0\\) and \\(\\hat{\\beta}_1\\) are jointly normal with</p>
                        \\[
                            \\operatorname{Cov}(\\hat{\\beta}_0, \\hat{\\beta}_1) = -\\frac{\\sigma^2 \\bar{x}}{S_{xx}}.
                        \\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof (Variance of \\(\\hat{\\beta}_1\\))</div>
                    <div class="env-body">
                        <p>Since \\(\\hat{\\beta}_1 = \\sum c_i Y_i\\) with \\(c_i = (x_i - \\bar{x})/S_{xx}\\) and the \\(Y_i\\) are independent with variance \\(\\sigma^2\\):</p>
                        \\[
                            \\operatorname{Var}(\\hat{\\beta}_1) = \\sum c_i^2 \\,\\sigma^2
                            = \\frac{\\sigma^2}{S_{xx}^2}\\sum(x_i - \\bar{x})^2
                            = \\frac{\\sigma^2}{S_{xx}}.
                        \\]
                        <p>Normality of \\(\\hat{\\beta}_1\\) follows from it being a linear combination of independent normal random variables.</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.5 (Standard Error and t-Statistic)</div>
                    <div class="env-body">
                        <p>The <strong>standard error</strong> of \\(\\hat{\\beta}_1\\) is \\(\\operatorname{SE}(\\hat{\\beta}_1) = s / \\sqrt{S_{xx}}\\), where \\(s = \\sqrt{\\text{RSS}/(n-2)}\\). The <strong>t-statistic</strong> for testing \\(H_0: \\beta_1 = \\beta_1^0\\) is</p>
                        \\[
                            t = \\frac{\\hat{\\beta}_1 - \\beta_1^0}{\\operatorname{SE}(\\hat{\\beta}_1)} \\sim t_{n-2}
                            \\quad \\text{under } H_0.
                        \\]
                        <p>The most common test has \\(\\beta_1^0 = 0\\) (testing whether the slope is significantly different from zero).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 0.4 (Confidence Interval for \\(\\beta_1\\))</div>
                    <div class="env-body">
                        <p>A \\(100(1-\\alpha)\\%\\) confidence interval for \\(\\beta_1\\) is</p>
                        \\[
                            \\hat{\\beta}_1 \\pm t_{n-2, \\alpha/2} \\cdot \\operatorname{SE}(\\hat{\\beta}_1),
                        \\]
                        <p>where \\(t_{n-2, \\alpha/2}\\) is the upper \\(\\alpha/2\\) quantile of the \\(t_{n-2}\\) distribution.</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Common Pitfall</div>
                    <div class="env-body">
                        <p>The confidence interval is for the <em>parameter</em> \\(\\beta_1\\), not for a future observation.
                        It is incorrect to say "there is a 95% probability that \\(\\beta_1\\) lies in the interval."
                        The parameter is fixed; the interval is random. The correct interpretation is: if we repeated
                        the experiment many times, 95% of the constructed intervals would contain the true \\(\\beta_1\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 0.3 (Testing the Slope)</div>
                    <div class="env-body">
                        <p>Consider a dataset with \\(n = 25\\), \\(\\hat{\\beta}_1 = 3.2\\), \\(S_{xx} = 50\\),
                        and \\(\\text{RSS} = 115\\). Then:</p>
                        \\[
                            s^2 = \\frac{115}{23} = 5.0, \\quad
                            \\operatorname{SE}(\\hat{\\beta}_1) = \\frac{\\sqrt{5.0}}{\\sqrt{50}} = \\frac{2.236}{7.071} = 0.316.
                        \\]
                        \\[
                            t = \\frac{3.2}{0.316} = 10.13.
                        \\]
                        <p>With \\(t_{23, 0.025} \\approx 2.069\\), we have \\(|t| = 10.13 \\gg 2.069\\), so we reject
                        \\(H_0: \\beta_1 = 0\\) at the 5% level. The 95% CI is \\(3.2 \\pm 2.069 \\times 0.316 = (2.55, 3.85)\\).</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch00-sampling-dist-beta',
                    title: 'Sampling Distribution of the Slope Estimator',
                    description: 'Repeatedly sample from a true linear model and observe the distribution of the estimated slope. The histogram converges to the theoretical normal distribution as the number of replications grows.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400,
                            scale: 100, originX: 280, originY: 340
                        });

                        var trueBeta1 = 2.0;
                        var sigma = 1.5;
                        var sampleN = 20;
                        var betaHats = [];
                        var maxReps = 2000;

                        function sampleOnce() {
                            var xs = [];
                            for (var i = 0; i < sampleN; i++) {
                                xs.push(1 + Math.random() * 8);
                            }
                            var xbar = VizEngine.mean(xs);
                            var sxx = 0;
                            for (var j = 0; j < xs.length; j++) {
                                sxx += (xs[j] - xbar) * (xs[j] - xbar);
                            }
                            var sxy = 0;
                            for (var k = 0; k < xs.length; k++) {
                                var yi = 1 + trueBeta1 * xs[k] + VizEngine.randomNormal(0, sigma);
                                sxy += (xs[k] - xbar) * (yi - (1 + trueBeta1 * xbar));
                                // Correct: compute actual ybar from data
                            }
                            // Redo properly
                            var ys = [];
                            for (var m = 0; m < xs.length; m++) {
                                ys.push(1 + trueBeta1 * xs[m] + VizEngine.randomNormal(0, sigma));
                            }
                            var ybar = VizEngine.mean(ys);
                            sxy = 0;
                            for (var p = 0; p < xs.length; p++) {
                                sxy += (xs[p] - xbar) * (ys[p] - ybar);
                            }
                            return sxx > 1e-12 ? sxy / sxx : trueBeta1;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Compute histogram
                            var nBins = 30;
                            var xMin = trueBeta1 - 2.5;
                            var xMax = trueBeta1 + 2.5;
                            var binWidth = (xMax - xMin) / nBins;
                            var counts = new Array(nBins).fill(0);
                            for (var i = 0; i < betaHats.length; i++) {
                                var idx = Math.floor((betaHats[i] - xMin) / binWidth);
                                if (idx >= 0 && idx < nBins) counts[idx]++;
                            }

                            // Normalize to density
                            var maxCount = 0;
                            for (var j = 0; j < nBins; j++) {
                                if (counts[j] > maxCount) maxCount = counts[j];
                            }
                            var densityScale = betaHats.length > 0 ? betaHats.length * binWidth : 1;

                            // Draw histogram
                            var bins = [];
                            for (var k = 0; k < nBins; k++) {
                                var bx = xMin + k * binWidth;
                                var bh = counts[k] / densityScale;
                                bins.push({ x: bx, width: binWidth, height: bh });
                            }
                            viz.drawHistogram(bins, viz.colors.blue + '55', viz.colors.blue + 'aa');

                            // Draw theoretical normal
                            // Theoretical variance: sigma^2 / Sxx
                            // For x ~ Uniform(1,9), E[Sxx] = n * Var(x) = n * (9-1)^2/12 = n * 64/12
                            var expectedSxx = sampleN * 64 / 12;
                            var theoreticalSD = sigma / Math.sqrt(expectedSxx);
                            var normalF = function(x) {
                                return VizEngine.normalPDF(x, trueBeta1, theoreticalSD);
                            };
                            viz.drawFunction(normalF, xMin, xMax, viz.colors.orange, 2.5);

                            // Draw axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            // x-axis
                            var axisY = viz.toScreen(0, 0)[1];
                            ctx.beginPath(); ctx.moveTo(viz.toScreen(xMin, 0)[0], axisY); ctx.lineTo(viz.toScreen(xMax, 0)[0], axisY); ctx.stroke();

                            // Tick labels on x-axis
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tx = Math.ceil(xMin * 2) / 2; tx <= xMax; tx += 0.5) {
                                var stx = viz.toScreen(tx, 0)[0];
                                ctx.fillText(tx.toFixed(1), stx, axisY + 4);
                            }

                            // Vertical line at true beta1
                            viz.drawSegment(trueBeta1, 0, trueBeta1, normalF(trueBeta1) * 1.1, viz.colors.green, 2, true);

                            // Labels
                            viz.screenText('Sampling Distribution of beta-hat_1', viz.width / 2, 18, viz.colors.white, 14, 'center');
                            viz.screenText('Replications: ' + betaHats.length, viz.width - 10, 18, viz.colors.text, 11, 'right');

                            if (betaHats.length > 1) {
                                var empiricalMean = VizEngine.mean(betaHats);
                                var empiricalSD = Math.sqrt(VizEngine.sampleVariance(betaHats));
                                viz.screenText('Mean: ' + empiricalMean.toFixed(4) + '  SD: ' + empiricalSD.toFixed(4), viz.width / 2, 38, viz.colors.teal, 11, 'center');
                                viz.screenText('True beta_1 = ' + trueBeta1.toFixed(1) + '  Theoretical SD: ' + theoreticalSD.toFixed(4), viz.width / 2, 55, viz.colors.orange, 11, 'center');
                            }
                        }

                        draw();

                        VizEngine.createButton(controls, 'Sample 1', function() {
                            if (betaHats.length < maxReps) {
                                betaHats.push(sampleOnce());
                                draw();
                            }
                        });

                        VizEngine.createButton(controls, 'Sample 50', function() {
                            for (var i = 0; i < 50 && betaHats.length < maxReps; i++) {
                                betaHats.push(sampleOnce());
                            }
                            draw();
                        });

                        VizEngine.createButton(controls, 'Sample 500', function() {
                            for (var i = 0; i < 500 && betaHats.length < maxReps; i++) {
                                betaHats.push(sampleOnce());
                            }
                            draw();
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            betaHats = [];
                            draw();
                        });

                        VizEngine.createSlider(controls, 'True beta_1', 0.5, 4.0, trueBeta1, 0.1, function(val) {
                            trueBeta1 = val;
                            betaHats = [];
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Noise (sigma)', 0.5, 4.0, sigma, 0.1, function(val) {
                            sigma = val;
                            betaHats = [];
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Sample size (n)', 5, 100, sampleN, 1, function(val) {
                            sampleN = Math.round(val);
                            betaHats = [];
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Derive \\(\\operatorname{Var}(\\hat{\\beta}_0)\\) and \\(\\operatorname{Cov}(\\hat{\\beta}_0, \\hat{\\beta}_1)\\) from first principles, using the representation \\(\\hat{\\beta}_0 = \\bar{Y} - \\hat{\\beta}_1 \\bar{x}\\).',
                    hint: 'Use \\(\\operatorname{Var}(aX + bY) = a^2\\operatorname{Var}(X) + b^2\\operatorname{Var}(Y) + 2ab\\operatorname{Cov}(X,Y)\\) and the fact that \\(\\operatorname{Cov}(\\bar{Y}, \\hat{\\beta}_1) = 0\\).',
                    solution: 'We have \\(\\hat{\\beta}_0 = \\bar{Y} - \\hat{\\beta}_1 \\bar{x}\\). First, \\(\\operatorname{Var}(\\bar{Y}) = \\sigma^2/n\\). Next, note \\(\\bar{Y} = \\frac{1}{n}\\sum Y_i\\) and \\(\\hat{\\beta}_1 = \\sum c_i Y_i\\) where \\(c_i = (x_i - \\bar{x})/S_{xx}\\). Then \\(\\operatorname{Cov}(\\bar{Y}, \\hat{\\beta}_1) = \\frac{1}{n}\\sum c_i \\sigma^2 = \\frac{\\sigma^2}{n}\\sum\\frac{x_i - \\bar{x}}{S_{xx}} = 0\\). Therefore \\(\\operatorname{Var}(\\hat{\\beta}_0) = \\operatorname{Var}(\\bar{Y}) + \\bar{x}^2\\operatorname{Var}(\\hat{\\beta}_1) = \\sigma^2(1/n + \\bar{x}^2/S_{xx})\\). For the covariance: \\(\\operatorname{Cov}(\\hat{\\beta}_0, \\hat{\\beta}_1) = \\operatorname{Cov}(\\bar{Y}, \\hat{\\beta}_1) - \\bar{x}\\operatorname{Var}(\\hat{\\beta}_1) = 0 - \\bar{x} \\cdot \\sigma^2/S_{xx} = -\\sigma^2 \\bar{x}/S_{xx}\\).'
                },
                {
                    question: 'Under the null hypothesis \\(H_0: \\beta_1 = 0\\), what is the distribution of \\(\\hat{\\beta}_1^2 / \\operatorname{Var}(\\hat{\\beta}_1)\\)? How does this relate to the F-test in ANOVA?',
                    hint: 'Consider the square of a standard normal random variable and the relationship \\(t^2_{\\nu} = F_{1,\\nu}\\).',
                    solution: 'Under \\(H_0\\), \\(\\hat{\\beta}_1 \\sim N(0, \\sigma^2/S_{xx})\\), so \\(Z = \\hat{\\beta}_1/\\sqrt{\\sigma^2/S_{xx}} \\sim N(0,1)\\) and \\(Z^2 \\sim \\chi^2_1\\). When \\(\\sigma^2\\) is replaced by \\(s^2\\), we get the t-statistic \\(t = \\hat{\\beta}_1/\\operatorname{SE}(\\hat{\\beta}_1) \\sim t_{n-2}\\), and \\(t^2 \\sim F_{1, n-2}\\). This is precisely the F-statistic from the ANOVA decomposition: \\(F = \\text{MSR}/\\text{MSE} = (S_{xy}^2/S_{xx}) / (\\text{RSS}/(n-2)) = \\hat{\\beta}_1^2 S_{xx} / s^2 = t^2\\). So the t-test for \\(\\beta_1 = 0\\) and the overall F-test in simple linear regression are equivalent.'
                },
                {
                    question: 'Suppose you have two datasets with the same \\(\\hat{\\beta}_1\\) and \\(s^2\\), but dataset A has \\(S_{xx} = 100\\) while dataset B has \\(S_{xx} = 400\\). Compare the standard errors and explain which dataset provides more precise estimation of \\(\\beta_1\\).',
                    hint: 'Consider how the spread of x-values affects the precision of slope estimation.',
                    solution: 'The standard error is \\(\\operatorname{SE}(\\hat{\\beta}_1) = s/\\sqrt{S_{xx}}\\). For dataset A: \\(\\operatorname{SE}_A = s/\\sqrt{100} = s/10\\). For dataset B: \\(\\operatorname{SE}_B = s/\\sqrt{400} = s/20\\). Dataset B has half the standard error of dataset A, meaning the slope estimate is twice as precise. The 95% confidence interval for \\(\\beta_1\\) would be half as wide. This illustrates a fundamental principle: greater spread in the predictor values (larger \\(S_{xx}\\)) yields more precise slope estimates. This is why experimental designs that spread the predictor values over a wide range are preferred for estimating linear relationships.'
                }
            ]
        },

        // ====================================================================
        // SECTION 4: Goodness of Fit and ANOVA Decomposition
        // ====================================================================
        {
            id: 'ch00-sec04',
            title: 'Goodness of Fit and ANOVA Decomposition',
            content: `
                <h2>Goodness of Fit and ANOVA Decomposition</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Central Question</div>
                    <div class="env-body">
                        <p>After fitting a regression line, we need to assess <em>how well</em> the line explains
                        the variability in the data. The ANOVA decomposition partitions the total variability
                        in \\(Y\\) into a component explained by the regression and a residual component. This
                        decomposition is the foundation for the \\(R^2\\) statistic and the overall F-test.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 0.5 (ANOVA Decomposition)</div>
                    <div class="env-body">
                        <p>The total sum of squares decomposes as</p>
                        \\[
                            \\underbrace{\\sum_{i=1}^{n}(y_i - \\bar{y})^2}_{\\text{SST}} \\;=\\;
                            \\underbrace{\\sum_{i=1}^{n}(\\hat{y}_i - \\bar{y})^2}_{\\text{SSR}} \\;+\\;
                            \\underbrace{\\sum_{i=1}^{n}(y_i - \\hat{y}_i)^2}_{\\text{RSS}},
                        \\]
                        <p>that is, <strong>Total = Regression + Residual</strong>.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Write \\(y_i - \\bar{y} = (\\hat{y}_i - \\bar{y}) + (y_i - \\hat{y}_i) = (\\hat{y}_i - \\bar{y}) + e_i\\). Squaring and summing:</p>
                        \\[
                            \\sum(y_i - \\bar{y})^2 = \\sum(\\hat{y}_i - \\bar{y})^2 + \\sum e_i^2 + 2\\sum(\\hat{y}_i - \\bar{y})e_i.
                        \\]
                        <p>The cross term vanishes because</p>
                        \\[
                            \\sum(\\hat{y}_i - \\bar{y})e_i = \\hat{\\beta}_1 \\sum(x_i - \\bar{x})e_i = 0,
                        \\]
                        <p>using the normal equation \\(\\sum x_i e_i = 0\\) and \\(\\sum e_i = 0\\).</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.6 (Coefficient of Determination)</div>
                    <div class="env-body">
                        <p>The <strong>coefficient of determination</strong> is</p>
                        \\[
                            R^2 = \\frac{\\text{SSR}}{\\text{SST}} = 1 - \\frac{\\text{RSS}}{\\text{SST}}.
                        \\]
                        <p>It measures the proportion of total variability in \\(Y\\) explained by the linear
                        relationship with \\(x\\). We have \\(0 \\leq R^2 \\leq 1\\), with \\(R^2 = 1\\) indicating
                        a perfect fit and \\(R^2 = 0\\) indicating no linear relationship.</p>
                    </div>
                </div>

                <div class="env-block proposition">
                    <div class="env-title">Proposition 0.1 (\\(R^2\\) and Correlation)</div>
                    <div class="env-body">
                        <p>In simple linear regression, \\(R^2 = r_{xy}^2\\), where</p>
                        \\[
                            r_{xy} = \\frac{S_{xy}}{\\sqrt{S_{xx} \\cdot S_{yy}}}
                        \\]
                        <p>is the sample Pearson correlation coefficient between \\(x\\) and \\(y\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Note that \\(\\text{SSR} = \\sum(\\hat{y}_i - \\bar{y})^2 = \\hat{\\beta}_1^2 \\sum(x_i - \\bar{x})^2 = \\hat{\\beta}_1^2 S_{xx} = S_{xy}^2 / S_{xx}\\). Therefore</p>
                        \\[
                            R^2 = \\frac{S_{xy}^2 / S_{xx}}{S_{yy}} = \\frac{S_{xy}^2}{S_{xx} \\cdot S_{yy}} = r_{xy}^2.
                        \\]
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.7 (ANOVA Table for Simple Regression)</div>
                    <div class="env-body">
                        <table style="width:100%; border-collapse:collapse; color:#c9d1d9; font-size:0.9em;">
                            <thead>
                                <tr style="border-bottom:1px solid #30363d;">
                                    <th style="text-align:left;padding:6px;">Source</th>
                                    <th style="text-align:center;padding:6px;">df</th>
                                    <th style="text-align:center;padding:6px;">SS</th>
                                    <th style="text-align:center;padding:6px;">MS</th>
                                    <th style="text-align:center;padding:6px;">F</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style="border-bottom:1px solid #1a1a40;">
                                    <td style="padding:6px;">Regression</td>
                                    <td style="text-align:center;padding:6px;">1</td>
                                    <td style="text-align:center;padding:6px;">SSR</td>
                                    <td style="text-align:center;padding:6px;">MSR = SSR/1</td>
                                    <td style="text-align:center;padding:6px;">MSR/MSE</td>
                                </tr>
                                <tr style="border-bottom:1px solid #1a1a40;">
                                    <td style="padding:6px;">Residual</td>
                                    <td style="text-align:center;padding:6px;">\\(n-2\\)</td>
                                    <td style="text-align:center;padding:6px;">RSS</td>
                                    <td style="text-align:center;padding:6px;">MSE = RSS/(n-2)</td>
                                    <td style="text-align:center;padding:6px;"> </td>
                                </tr>
                                <tr>
                                    <td style="padding:6px;">Total</td>
                                    <td style="text-align:center;padding:6px;">\\(n-1\\)</td>
                                    <td style="text-align:center;padding:6px;">SST</td>
                                    <td style="text-align:center;padding:6px;"> </td>
                                    <td style="text-align:center;padding:6px;"> </td>
                                </tr>
                            </tbody>
                        </table>
                        <p style="margin-top:8px;">Under \\(H_0: \\beta_1 = 0\\), the F-statistic follows an \\(F_{1, n-2}\\) distribution.</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Limitations of \\(R^2\\)</div>
                    <div class="env-body">
                        <p>A high \\(R^2\\) does not imply a good model. Conversely, a low \\(R^2\\) does not
                        mean the model is useless. Key caveats:</p>
                        <ul>
                            <li>\\(R^2\\) always increases (never decreases) when variables are added to a model, even if those variables are irrelevant.</li>
                            <li>A high \\(R^2\\) can occur with a misspecified model (e.g., fitting a line to a quadratic relationship).</li>
                            <li>\\(R^2\\) is sensitive to the range of \\(x\\): restricting the range of the predictor reduces \\(R^2\\).</li>
                            <li>In some fields (e.g., social sciences), \\(R^2 = 0.3\\) may be considered excellent; in others (e.g., physics), \\(R^2 = 0.99\\) may be expected.</li>
                        </ul>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Prove the ANOVA decomposition SST = SSR + RSS algebraically, carefully verifying that the cross-product term vanishes.',
                    hint: 'Use the two normal equation properties: \\(\\sum e_i = 0\\) and \\(\\sum x_i e_i = 0\\).',
                    solution: 'We write \\(y_i - \\bar{y} = (\\hat{y}_i - \\bar{y}) + e_i\\). Squaring both sides: \\((y_i - \\bar{y})^2 = (\\hat{y}_i - \\bar{y})^2 + e_i^2 + 2(\\hat{y}_i - \\bar{y})e_i\\). Summing over \\(i\\): \\(\\text{SST} = \\text{SSR} + \\text{RSS} + 2\\sum(\\hat{y}_i - \\bar{y})e_i\\). For the cross term: \\(\\sum(\\hat{y}_i - \\bar{y})e_i = \\sum(\\hat{\\beta}_0 + \\hat{\\beta}_1 x_i - \\bar{y})e_i = \\sum(\\hat{\\beta}_1 x_i - \\hat{\\beta}_1 \\bar{x})e_i = \\hat{\\beta}_1\\sum(x_i - \\bar{x})e_i\\). Now \\(\\sum(x_i - \\bar{x})e_i = \\sum x_i e_i - \\bar{x}\\sum e_i = 0 - 0 = 0\\). Therefore the cross term is zero and SST = SSR + RSS.'
                },
                {
                    question: 'Show that \\(R^2 = r_{xy}^2\\) by expressing SSR in terms of \\(\\hat{\\beta}_1\\) and \\(S_{xx}\\).',
                    hint: 'Recall \\(\\hat{y}_i - \\bar{y} = \\hat{\\beta}_1(x_i - \\bar{x})\\).',
                    solution: 'We have \\(\\hat{y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_i\\) and \\(\\bar{y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 \\bar{x}\\), so \\(\\hat{y}_i - \\bar{y} = \\hat{\\beta}_1(x_i - \\bar{x})\\). Therefore \\(\\text{SSR} = \\sum(\\hat{y}_i - \\bar{y})^2 = \\hat{\\beta}_1^2 \\sum(x_i - \\bar{x})^2 = \\hat{\\beta}_1^2 S_{xx}\\). Since \\(\\hat{\\beta}_1 = S_{xy}/S_{xx}\\), we get \\(\\text{SSR} = (S_{xy}/S_{xx})^2 \\cdot S_{xx} = S_{xy}^2/S_{xx}\\). Hence \\(R^2 = \\text{SSR}/\\text{SST} = S_{xy}^2/(S_{xx} \\cdot S_{yy}) = r_{xy}^2\\).'
                },
                {
                    question: 'In a regression with \\(n = 30\\), you obtain SST = 500, RSS = 200. Compute \\(R^2\\), the F-statistic, and determine whether the regression is significant at the 1% level (use \\(F_{1,28,0.01} \\approx 7.64\\)).',
                    hint: 'SSR = SST - RSS. The F-statistic is MSR/MSE.',
                    solution: 'SSR = SST - RSS = 500 - 200 = 300. \\(R^2 = 300/500 = 0.60\\). MSR = SSR/1 = 300. MSE = RSS/(n-2) = 200/28 = 7.143. \\(F = 300/7.143 = 42.0\\). Since \\(42.0 > 7.64 = F_{1,28,0.01}\\), we reject \\(H_0: \\beta_1 = 0\\) at the 1% significance level. The regression explains 60% of the total variability in \\(Y\\), and this is highly statistically significant. Note that \\(R^2\\) and the F-statistic are related by \\(F = \\frac{R^2/1}{(1-R^2)/(n-2)} = \\frac{0.6}{0.4/28} = 42.0\\).'
                }
            ]
        },

        // ====================================================================
        // SECTION 5: Prediction and Confidence Intervals
        // ====================================================================
        {
            id: 'ch00-sec05',
            title: 'Prediction and Confidence Intervals',
            content: `
                <h2>Prediction and Confidence Intervals</h2>

                <div class="env-block intuition">
                    <div class="env-title">Two Types of Intervals</div>
                    <div class="env-body">
                        <p>A key distinction in regression is between estimating the <em>mean response</em> at a
                        given \\(x\\)-value and predicting a <em>new individual observation</em>. Both tasks
                        produce intervals, but prediction intervals are always wider because they must
                        account for the inherent variability in individual observations on top of the
                        estimation uncertainty in the regression line.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.8 (Predicted Mean Response)</div>
                    <div class="env-body">
                        <p>The estimated mean response at \\(x = x_0\\) is</p>
                        \\[
                            \\hat{\\mu}(x_0) = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_0.
                        \\]
                        <p>This estimates \\(E[Y \\mid x = x_0] = \\beta_0 + \\beta_1 x_0\\).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 0.6 (Variance of the Fitted Value)</div>
                    <div class="env-body">
                        <p>The variance of the fitted value at \\(x = x_0\\) is</p>
                        \\[
                            \\operatorname{Var}(\\hat{\\mu}(x_0)) = \\sigma^2\\left(\\frac{1}{n} + \\frac{(x_0 - \\bar{x})^2}{S_{xx}}\\right).
                        \\]
                        <p>This variance is smallest at \\(x_0 = \\bar{x}\\) and increases as \\(x_0\\) moves away
                        from the center of the data, producing the characteristic "hourglass" shape of
                        confidence bands.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>We write \\(\\hat{\\mu}(x_0) = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_0 = (\\bar{Y} - \\hat{\\beta}_1 \\bar{x}) + \\hat{\\beta}_1 x_0 = \\bar{Y} + \\hat{\\beta}_1(x_0 - \\bar{x})\\). Since \\(\\operatorname{Cov}(\\bar{Y}, \\hat{\\beta}_1) = 0\\) (as shown earlier):</p>
                        \\[
                            \\operatorname{Var}(\\hat{\\mu}(x_0)) = \\operatorname{Var}(\\bar{Y}) + (x_0 - \\bar{x})^2 \\operatorname{Var}(\\hat{\\beta}_1)
                            = \\frac{\\sigma^2}{n} + \\frac{(x_0 - \\bar{x})^2 \\sigma^2}{S_{xx}}.
                        \\]
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.9 (Confidence Interval for the Mean Response)</div>
                    <div class="env-body">
                        <p>A \\(100(1-\\alpha)\\%\\) <strong>confidence interval</strong> for the mean response \\(E[Y \\mid x = x_0]\\) is</p>
                        \\[
                            \\hat{\\mu}(x_0) \\pm t_{n-2, \\alpha/2} \\cdot s\\sqrt{\\frac{1}{n} + \\frac{(x_0 - \\bar{x})^2}{S_{xx}}}.
                        \\]
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 0.10 (Prediction Interval for a New Observation)</div>
                    <div class="env-body">
                        <p>A \\(100(1-\\alpha)\\%\\) <strong>prediction interval</strong> for a new observation \\(Y_{\\text{new}}\\) at \\(x = x_0\\) is</p>
                        \\[
                            \\hat{\\mu}(x_0) \\pm t_{n-2, \\alpha/2} \\cdot s\\sqrt{1 + \\frac{1}{n} + \\frac{(x_0 - \\bar{x})^2}{S_{xx}}}.
                        \\]
                        <p>The extra \\(+1\\) under the square root accounts for the variability of the new observation
                        around its mean, \\(\\operatorname{Var}(\\varepsilon_{\\text{new}}) = \\sigma^2\\).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Key Comparison</div>
                    <div class="env-body">
                        <p>The prediction interval is <em>always</em> wider than the confidence interval at the same
                        \\(x_0\\). As \\(n \\to \\infty\\), the confidence interval shrinks to zero width (we learn the
                        mean response exactly), but the prediction interval converges to \\(\\hat{\\mu}(x_0) \\pm z_{\\alpha/2} \\cdot \\sigma\\),
                        which remains positive. This is because individual observations always have irreducible variability \\(\\sigma^2\\).</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Extrapolation</div>
                    <div class="env-body">
                        <p>Both intervals become wider as \\(x_0\\) moves away from \\(\\bar{x}\\). <strong>Extrapolation</strong>,
                        predicting at \\(x_0\\) values outside the observed range of \\(x\\), is particularly dangerous because
                        the linear model may not hold outside the range of the data. The widening intervals serve as a
                        visual warning against excessive extrapolation.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 0.4 (Confidence vs. Prediction Intervals)</div>
                    <div class="env-body">
                        <p>With \\(n = 25\\), \\(\\bar{x} = 5\\), \\(S_{xx} = 50\\), \\(s = 2.236\\), \\(\\hat{\\beta}_0 = 10\\),
                        \\(\\hat{\\beta}_1 = 3.2\\), and \\(t_{23, 0.025} = 2.069\\). At \\(x_0 = 7\\):</p>
                        \\[
                            \\hat{\\mu}(7) = 10 + 3.2(7) = 32.4.
                        \\]
                        <p><strong>Confidence interval:</strong></p>
                        \\[
                            32.4 \\pm 2.069 \\times 2.236 \\sqrt{\\tfrac{1}{25} + \\tfrac{(7-5)^2}{50}}
                            = 32.4 \\pm 2.069 \\times 2.236 \\times 0.3464
                            = 32.4 \\pm 1.60.
                        \\]
                        <p><strong>Prediction interval:</strong></p>
                        \\[
                            32.4 \\pm 2.069 \\times 2.236 \\sqrt{1 + \\tfrac{1}{25} + \\tfrac{4}{50}}
                            = 32.4 \\pm 2.069 \\times 2.236 \\times 1.058
                            = 32.4 \\pm 4.89.
                        \\]
                        <p>The prediction interval \\((27.51, 37.29)\\) is about 3 times wider than the
                        confidence interval \\((30.80, 34.00)\\).</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch00-confidence-prediction-bands',
                    title: 'Confidence Band vs. Prediction Band',
                    description: 'Visualize the difference between confidence intervals (for the mean response) and prediction intervals (for a new observation). Adjust the sample size and noise level to see how the bands change.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400,
                            scale: 50, originX: 60, originY: 360
                        });

                        var n = 25;
                        var trueB0 = 0.5;
                        var trueB1 = 0.5;
                        var sigma = 0.5;
                        var showCI = true;
                        var showPI = true;

                        var dataX = [];
                        var dataY = [];

                        function generateData() {
                            dataX = [];
                            dataY = [];
                            for (var i = 0; i < n; i++) {
                                var xi = 0.5 + Math.random() * 8.5;
                                var yi = trueB0 + trueB1 * xi + VizEngine.randomNormal(0, sigma);
                                dataX.push(xi);
                                dataY.push(yi);
                            }
                        }

                        function computeOLS() {
                            var xbar = VizEngine.mean(dataX);
                            var ybar = VizEngine.mean(dataY);
                            var sxy = 0, sxx = 0;
                            for (var i = 0; i < dataX.length; i++) {
                                sxy += (dataX[i] - xbar) * (dataY[i] - ybar);
                                sxx += (dataX[i] - xbar) * (dataX[i] - xbar);
                            }
                            var b1 = sxx > 1e-12 ? sxy / sxx : 0;
                            var b0 = ybar - b1 * xbar;

                            // RSS
                            var rss = 0;
                            for (var j = 0; j < dataX.length; j++) {
                                var ei = dataY[j] - (b0 + b1 * dataX[j]);
                                rss += ei * ei;
                            }
                            var s2 = rss / (dataX.length - 2);
                            var s = Math.sqrt(s2);

                            return { b0: b0, b1: b1, xbar: xbar, ybar: ybar, sxx: sxx, s: s, s2: s2 };
                        }

                        // t-quantile approximation for df >= 3
                        function tQuantile975(df) {
                            // Approximate t_{df, 0.025}
                            if (df <= 1) return 12.706;
                            if (df <= 2) return 4.303;
                            if (df <= 3) return 3.182;
                            if (df <= 4) return 2.776;
                            if (df <= 5) return 2.571;
                            if (df <= 7) return 2.365;
                            if (df <= 10) return 2.228;
                            if (df <= 15) return 2.131;
                            if (df <= 20) return 2.086;
                            if (df <= 25) return 2.060;
                            if (df <= 30) return 2.042;
                            if (df <= 40) return 2.021;
                            if (df <= 60) return 2.000;
                            if (df <= 120) return 1.980;
                            return 1.960;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var gx = 0; gx <= 10; gx++) {
                                var sx = viz.toScreen(gx, 0)[0];
                                ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, viz.height); ctx.stroke();
                            }
                            for (var gy = -2; gy <= 7; gy++) {
                                var sy = viz.toScreen(0, gy)[1];
                                ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(viz.width, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(60, 360); ctx.lineTo(viz.width - 10, 360); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(60, 360); ctx.lineTo(60, 10); ctx.stroke();

                            // Tick labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tx = 1; tx <= 9; tx++) {
                                ctx.fillText(tx.toString(), viz.toScreen(tx, 0)[0], 364);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var ty = 1; ty <= 7; ty++) {
                                ctx.fillText(ty.toString(), 54, viz.toScreen(0, ty)[1]);
                            }

                            if (dataX.length < 3) {
                                viz.screenText('Need at least 3 data points', viz.width / 2, viz.height / 2, viz.colors.red, 14);
                                return;
                            }

                            var ols = computeOLS();
                            var tVal = tQuantile975(dataX.length - 2);
                            var xMin = 0;
                            var xMax = 10;

                            // Prediction band (draw first, wider)
                            if (showPI) {
                                var piUpper = function(x) {
                                    var se = ols.s * Math.sqrt(1 + 1 / dataX.length + (x - ols.xbar) * (x - ols.xbar) / ols.sxx);
                                    return ols.b0 + ols.b1 * x + tVal * se;
                                };
                                var piLower = function(x) {
                                    var se = ols.s * Math.sqrt(1 + 1 / dataX.length + (x - ols.xbar) * (x - ols.xbar) / ols.sxx);
                                    return ols.b0 + ols.b1 * x - tVal * se;
                                };
                                viz.shadeBetween(piUpper, piLower, xMin, xMax, viz.colors.purple + '20');
                                viz.drawFunction(piUpper, xMin, xMax, viz.colors.purple + '88', 1.5);
                                viz.drawFunction(piLower, xMin, xMax, viz.colors.purple + '88', 1.5);
                            }

                            // Confidence band
                            if (showCI) {
                                var ciUpper = function(x) {
                                    var se = ols.s * Math.sqrt(1 / dataX.length + (x - ols.xbar) * (x - ols.xbar) / ols.sxx);
                                    return ols.b0 + ols.b1 * x + tVal * se;
                                };
                                var ciLower = function(x) {
                                    var se = ols.s * Math.sqrt(1 / dataX.length + (x - ols.xbar) * (x - ols.xbar) / ols.sxx);
                                    return ols.b0 + ols.b1 * x - tVal * se;
                                };
                                viz.shadeBetween(ciUpper, ciLower, xMin, xMax, viz.colors.teal + '30');
                                viz.drawFunction(ciUpper, xMin, xMax, viz.colors.teal, 1.5);
                                viz.drawFunction(ciLower, xMin, xMax, viz.colors.teal, 1.5);
                            }

                            // Fitted line
                            var lineF = function(x) { return ols.b0 + ols.b1 * x; };
                            viz.drawFunction(lineF, xMin, xMax, viz.colors.blue, 2.5);

                            // Data points
                            for (var j = 0; j < dataX.length; j++) {
                                viz.drawPoint(dataX[j], dataY[j], viz.colors.orange, null, 4);
                            }

                            // Legend
                            var legendY = 18;
                            viz.screenText('Regression line', 100, legendY, viz.colors.blue, 11, 'left');
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(70, legendY); ctx.lineTo(95, legendY); ctx.stroke();

                            if (showCI) {
                                legendY += 16;
                                viz.screenText('95% Confidence band (mean)', 100, legendY, viz.colors.teal, 11, 'left');
                                ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 1.5;
                                ctx.beginPath(); ctx.moveTo(70, legendY); ctx.lineTo(95, legendY); ctx.stroke();
                            }
                            if (showPI) {
                                legendY += 16;
                                viz.screenText('95% Prediction band (new obs.)', 100, legendY, viz.colors.purple, 11, 'left');
                                ctx.strokeStyle = viz.colors.purple; ctx.lineWidth = 1.5;
                                ctx.setLineDash([4, 3]);
                                ctx.beginPath(); ctx.moveTo(70, legendY); ctx.lineTo(95, legendY); ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            // Stats
                            viz.screenText('n = ' + n + '   s = ' + ols.s.toFixed(3), viz.width - 10, viz.height - 15, viz.colors.text, 11, 'right');
                        }

                        generateData();
                        draw();

                        VizEngine.createSlider(controls, 'Sample size (n)', 5, 80, n, 1, function(val) {
                            n = Math.round(val);
                            generateData();
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Noise (sigma)', 0.1, 2.0, sigma, 0.1, function(val) {
                            sigma = val;
                            generateData();
                            draw();
                        });

                        VizEngine.createButton(controls, 'Toggle Confidence Band', function() {
                            showCI = !showCI;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Toggle Prediction Band', function() {
                            showPI = !showPI;
                            draw();
                        });

                        VizEngine.createButton(controls, 'New Sample', function() {
                            generateData();
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Derive the variance formula \\(\\operatorname{Var}(\\hat{\\mu}(x_0)) = \\sigma^2\\left(\\frac{1}{n} + \\frac{(x_0 - \\bar{x})^2}{S_{xx}}\\right)\\) and explain geometrically why the variance is minimized at \\(x_0 = \\bar{x}\\).',
                    hint: 'Write \\(\\hat{\\mu}(x_0) = \\bar{Y} + \\hat{\\beta}_1(x_0 - \\bar{x})\\) and use the independence of \\(\\bar{Y}\\) and \\(\\hat{\\beta}_1\\).',
                    solution: 'We have \\(\\hat{\\mu}(x_0) = \\bar{Y} + \\hat{\\beta}_1(x_0 - \\bar{x})\\). Since \\(\\operatorname{Cov}(\\bar{Y}, \\hat{\\beta}_1) = 0\\), the variance is \\(\\operatorname{Var}(\\hat{\\mu}(x_0)) = \\operatorname{Var}(\\bar{Y}) + (x_0 - \\bar{x})^2\\operatorname{Var}(\\hat{\\beta}_1) = \\sigma^2/n + (x_0 - \\bar{x})^2 \\sigma^2/S_{xx}\\). Geometrically: at \\(x_0 = \\bar{x}\\), the fitted line always passes through \\((\\bar{x}, \\bar{y})\\), so the only source of uncertainty is in \\(\\bar{Y}\\). As \\(x_0\\) moves away from \\(\\bar{x}\\), any error in the estimated slope \\(\\hat{\\beta}_1\\) is "amplified" by the lever arm \\((x_0 - \\bar{x})\\). This is why the confidence band has the characteristic hourglass shape, narrowest at the mean of the predictor values.'
                },
                {
                    question: 'Explain why the prediction interval has the additional \\(+1\\) under the square root compared to the confidence interval. What happens to both intervals as \\(n \\to \\infty\\)?',
                    hint: 'The prediction error involves two independent sources of variability: estimation error and observation error.',
                    solution: 'The prediction error for a new observation \\(Y_{\\text{new}} = \\beta_0 + \\beta_1 x_0 + \\varepsilon_{\\text{new}}\\) is \\(Y_{\\text{new}} - \\hat{\\mu}(x_0) = (\\beta_0 + \\beta_1 x_0 - \\hat{\\mu}(x_0)) + \\varepsilon_{\\text{new}}\\). The first term has variance \\(\\operatorname{Var}(\\hat{\\mu}(x_0))\\) and the second has variance \\(\\sigma^2\\). Since \\(\\varepsilon_{\\text{new}}\\) is independent of the training data, these variances add: \\(\\operatorname{Var}(Y_{\\text{new}} - \\hat{\\mu}(x_0)) = \\sigma^2(1 + 1/n + (x_0 - \\bar{x})^2/S_{xx})\\). The \\(+1\\) represents the irreducible error variance \\(\\sigma^2\\). As \\(n \\to \\infty\\): the confidence interval width shrinks to 0 (we learn \\(E[Y|x_0]\\) perfectly), but the prediction interval width converges to \\(\\pm z_{\\alpha/2} \\sigma > 0\\), because individual observations always scatter around their mean with variance \\(\\sigma^2\\).'
                }
            ]
        }
    ]
});
