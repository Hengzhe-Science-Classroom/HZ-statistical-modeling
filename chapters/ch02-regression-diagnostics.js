window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch02',
    number: 2,
    title: 'Regression Diagnostics',
    subtitle: 'Identifying Model Violations and Influential Observations',
    sections: [
        // ===== SECTION 1: Types of Residuals =====
        {
            id: 'ch02-sec01',
            title: 'Types of Residuals',
            content: `
                <h2>Types of Residuals</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Chapter Overview</div>
                    <div class="env-body"><p>
                        Fitting a linear model is only the beginning. The real work lies in verifying that the model assumptions hold and diagnosing where they fail. In this chapter we develop a systematic toolkit for regression diagnostics: residual analysis, leverage and influence measures, normality assessment, heteroscedasticity detection, and added variable plots. Throughout, we consider the linear model \\(\\mathbf{y} = \\mathbf{X}\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}\\) with \\(\\boldsymbol{\\varepsilon} \\sim N(\\mathbf{0}, \\sigma^2 \\mathbf{I}_n)\\).
                    </p></div>
                </div>

                <p>
                    After fitting a regression model by OLS, we obtain the fitted values \\(\\hat{\\mathbf{y}} = \\mathbf{H}\\mathbf{y}\\) and the residual vector \\(\\mathbf{e} = \\mathbf{y} - \\hat{\\mathbf{y}} = (\\mathbf{I} - \\mathbf{H})\\mathbf{y}\\), where \\(\\mathbf{H} = \\mathbf{X}(\\mathbf{X}^\\top \\mathbf{X})^{-1}\\mathbf{X}^\\top\\) is the hat matrix. While raw residuals are the most immediate diagnostic, they have unequal variances even when the true errors are homoscedastic. To address this, we introduce several standardized variants.
                </p>

                <div class="env-block definition">
                    <div class="env-title">Definition 2.1 (Raw Residual)</div>
                    <div class="env-body"><p>
                        The <strong>raw residual</strong> (or ordinary residual) for observation \\(i\\) is
                        \\[
                            e_i = y_i - \\hat{y}_i = y_i - \\mathbf{x}_i^\\top \\hat{\\boldsymbol{\\beta}}.
                        \\]
                    </p></div>
                </div>

                <div class="env-block proposition">
                    <div class="env-title">Proposition 2.1 (Variance of Raw Residuals)</div>
                    <div class="env-body"><p>
                        Under the standard linear model assumptions, the covariance matrix of the residual vector is
                        \\[
                            \\operatorname{Cov}(\\mathbf{e}) = \\sigma^2(\\mathbf{I} - \\mathbf{H}).
                        \\]
                        In particular, \\(\\operatorname{Var}(e_i) = \\sigma^2(1 - h_{ii})\\), where \\(h_{ii}\\) is the \\(i\\)-th diagonal element of \\(\\mathbf{H}\\).
                    </p></div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body"><p>
                        Since \\(\\mathbf{e} = (\\mathbf{I} - \\mathbf{H})\\mathbf{y}\\) and \\(\\operatorname{Cov}(\\mathbf{y}) = \\sigma^2 \\mathbf{I}\\), we have
                        \\[
                            \\operatorname{Cov}(\\mathbf{e}) = (\\mathbf{I} - \\mathbf{H})\\sigma^2 \\mathbf{I}(\\mathbf{I} - \\mathbf{H})^\\top = \\sigma^2(\\mathbf{I} - \\mathbf{H})^2 = \\sigma^2(\\mathbf{I} - \\mathbf{H}),
                        \\]
                        where the last equality uses the idempotency of \\(\\mathbf{I} - \\mathbf{H}\\).
                    </p></div>
                    <div class="qed">&#8718;</div>
                </div>

                <p>
                    The key insight is that observations with high leverage (large \\(h_{ii}\\)) produce residuals with <em>smaller</em> variance, making raw residuals misleading for identifying outliers among high-leverage points.
                </p>

                <div class="env-block definition">
                    <div class="env-title">Definition 2.2 (Internally Studentized Residual)</div>
                    <div class="env-body"><p>
                        The <strong>internally studentized residual</strong> (or standardized residual) for observation \\(i\\) is
                        \\[
                            r_i = \\frac{e_i}{\\hat{\\sigma}\\sqrt{1 - h_{ii}}},
                        \\]
                        where \\(\\hat{\\sigma}^2 = \\frac{\\mathbf{e}^\\top \\mathbf{e}}{n - p}\\) is the usual residual mean square estimate using all \\(n\\) observations.
                    </p></div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 2.3 (Externally Studentized Residual)</div>
                    <div class="env-body"><p>
                        The <strong>externally studentized residual</strong> (or deleted studentized residual) for observation \\(i\\) is
                        \\[
                            t_i = \\frac{e_i}{\\hat{\\sigma}_{(i)}\\sqrt{1 - h_{ii}}},
                        \\]
                        where \\(\\hat{\\sigma}_{(i)}^2\\) is the residual mean square computed from the regression that omits observation \\(i\\). By algebraic identity,
                        \\[
                            t_i = r_i \\left(\\frac{n - p - 1}{n - p - r_i^2}\\right)^{1/2}.
                        \\]
                        Under the model assumptions, \\(t_i \\sim t_{n-p-1}\\).
                    </p></div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 2.1</div>
                    <div class="env-body"><p>
                        The externally studentized residual \\(t_i\\) has a known distribution (Student's \\(t\\) with \\(n - p - 1\\) degrees of freedom), making it suitable for formal outlier tests. The internally studentized residual \\(r_i\\) does not follow a \\(t\\)-distribution exactly because \\(\\hat{\\sigma}^2\\) is not independent of \\(e_i\\). However, both converge to \\(N(0,1)\\) asymptotically.
                    </p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 2.1 (Comparing Residuals)</div>
                    <div class="env-body"><p>
                        Consider a simple regression with \\(n = 20\\) observations. Suppose observation 3 has \\(e_3 = 4.2\\), \\(h_{33} = 0.45\\), and \\(\\hat{\\sigma} = 2.0\\). Then:
                    </p>
                    <ul>
                        <li>Raw residual: \\(e_3 = 4.2\\)</li>
                        <li>Internally studentized: \\(r_3 = \\frac{4.2}{2.0\\sqrt{1 - 0.45}} = \\frac{4.2}{2.0 \\times 0.742} = 2.83\\)</li>
                    </ul>
                    <p>
                        The raw residual of 4.2 might not seem alarming relative to other residuals, but after correcting for the high leverage (which suppresses the residual variance), the standardized value of 2.83 is much more noteworthy.
                    </p></div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch02-residual-comparison',
                    title: 'Comparing Raw, Standardized, and Studentized Residuals',
                    description: 'Generate a random dataset and compare how different residual types reveal outliers and high-leverage points differently. Use the slider to add an outlier at varying positions.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 25, originX: 60, originY: 340 });

                        // Seeded pseudorandom for reproducibility
                        function seededRandom(seed) {
                            var s = seed;
                            return function() {
                                s = (s * 16807 + 0) % 2147483647;
                                return s / 2147483647;
                            };
                        }

                        var rng = seededRandom(42);
                        function rngNormal() {
                            var u1, u2;
                            do { u1 = rng(); } while (u1 === 0);
                            u2 = rng();
                            return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                        }

                        // Generate base data
                        var n = 15;
                        var xs = [];
                        var ys = [];
                        for (var i = 0; i < n; i++) {
                            xs.push(1 + i * 1.2 + rngNormal() * 0.3);
                            ys.push(1 + 0.5 * xs[i] + rngNormal() * 1.0);
                        }

                        var outlierY = 8;
                        var viewMode = 0; // 0=raw, 1=standardized, 2=studentized

                        function fitOLS(xArr, yArr) {
                            var nn = xArr.length;
                            var mx = VizEngine.mean(xArr);
                            var my = VizEngine.mean(yArr);
                            var sxy = 0, sxx = 0;
                            for (var j = 0; j < nn; j++) {
                                sxy += (xArr[j] - mx) * (yArr[j] - my);
                                sxx += (xArr[j] - mx) * (xArr[j] - mx);
                            }
                            var b1 = sxy / sxx;
                            var b0 = my - b1 * mx;
                            return { b0: b0, b1: b1, mx: mx };
                        }

                        function computeHat(xArr) {
                            var nn = xArr.length;
                            var mx = VizEngine.mean(xArr);
                            var sxx = 0;
                            for (var j = 0; j < nn; j++) {
                                sxx += (xArr[j] - mx) * (xArr[j] - mx);
                            }
                            var hii = [];
                            for (var j = 0; j < nn; j++) {
                                hii.push(1.0 / nn + (xArr[j] - mx) * (xArr[j] - mx) / sxx);
                            }
                            return hii;
                        }

                        function draw() {
                            var allX = xs.slice();
                            var allY = ys.slice();
                            // Add the outlier as the last point
                            allX.push(18);
                            allY.push(outlierY);
                            var nn = allX.length;

                            var fit = fitOLS(allX, allY);
                            var hii = computeHat(allX);

                            // Compute residuals
                            var rawRes = [];
                            for (var j = 0; j < nn; j++) {
                                rawRes.push(allY[j] - (fit.b0 + fit.b1 * allX[j]));
                            }

                            var sse = 0;
                            for (var j = 0; j < nn; j++) sse += rawRes[j] * rawRes[j];
                            var sigmaHat = Math.sqrt(sse / (nn - 2));

                            // Internally studentized
                            var intStud = [];
                            for (var j = 0; j < nn; j++) {
                                intStud.push(rawRes[j] / (sigmaHat * Math.sqrt(1 - hii[j])));
                            }

                            // Externally studentized
                            var extStud = [];
                            for (var j = 0; j < nn; j++) {
                                var ri = intStud[j];
                                var denom = nn - 2 - ri * ri;
                                if (denom > 0) {
                                    extStud.push(ri * Math.sqrt((nn - 3) / denom));
                                } else {
                                    extStud.push(ri > 0 ? 10 : -10);
                                }
                            }

                            viz.clear();

                            if (viewMode === 0) {
                                // Scatter + fitted line + raw residuals
                                viz.drawGrid(2);
                                viz.drawAxes();
                                viz.screenText('x', viz.width - 15, viz.originY - 8, viz.colors.text, 12, 'center');
                                viz.screenText('y', viz.originX + 12, 12, viz.colors.text, 12, 'center');

                                // Fitted line
                                viz.drawFunction(function(x) { return fit.b0 + fit.b1 * x; }, 0, 20, viz.colors.blue, 2);

                                // Residual segments
                                for (var j = 0; j < nn; j++) {
                                    var yhat = fit.b0 + fit.b1 * allX[j];
                                    viz.drawSegment(allX[j], allY[j], allX[j], yhat, viz.colors.red + '88', 1, true);
                                }

                                // Points
                                for (var j = 0; j < n; j++) {
                                    viz.drawPoint(allX[j], allY[j], viz.colors.teal, null, 4);
                                }
                                // Outlier point
                                viz.drawPoint(allX[nn - 1], allY[nn - 1], viz.colors.orange, 'outlier', 6);

                                viz.screenText('Raw Residuals View', viz.width / 2, 18, viz.colors.white, 14, 'center');
                            } else {
                                // Residual plot (index vs residual)
                                var resArr = viewMode === 1 ? intStud : extStud;
                                var resLabel = viewMode === 1 ? 'Internally Studentized' : 'Externally Studentized';

                                // Rescale for this view
                                var maxAbs = 0;
                                for (var j = 0; j < nn; j++) {
                                    if (Math.abs(resArr[j]) > maxAbs) maxAbs = Math.abs(resArr[j]);
                                }
                                var yScale = Math.max(maxAbs * 1.3, 3);

                                var ctx = viz.ctx;
                                // Draw horizontal reference lines
                                var plotLeft = 60;
                                var plotRight = viz.width - 30;
                                var plotTop = 40;
                                var plotBot = viz.height - 40;
                                var plotH = plotBot - plotTop;
                                var plotW = plotRight - plotLeft;

                                // Background
                                ctx.fillStyle = '#0c0c20';
                                ctx.fillRect(0, 0, viz.width, viz.height);

                                // Y axis mapping
                                function mapY(val) { return plotTop + plotH / 2 - (val / yScale) * (plotH / 2); }
                                function mapX(idx) { return plotLeft + (idx + 0.5) / nn * plotW; }

                                // Grid lines at -2, 0, 2
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                [-2, 0, 2].forEach(function(v) {
                                    var yy = mapY(v);
                                    ctx.beginPath(); ctx.moveTo(plotLeft, yy); ctx.lineTo(plotRight, yy); ctx.stroke();
                                });

                                // Critical bands
                                ctx.fillStyle = viz.colors.red + '15';
                                ctx.fillRect(plotLeft, plotTop, plotW, mapY(2) - plotTop);
                                ctx.fillRect(plotLeft, mapY(-2), plotW, plotBot - mapY(-2));

                                // Reference lines at +/- 2
                                ctx.strokeStyle = viz.colors.red + '66';
                                ctx.lineWidth = 1;
                                ctx.setLineDash([5, 3]);
                                [2, -2].forEach(function(v) {
                                    var yy = mapY(v);
                                    ctx.beginPath(); ctx.moveTo(plotLeft, yy); ctx.lineTo(plotRight, yy); ctx.stroke();
                                });
                                ctx.setLineDash([]);

                                // Zero line
                                ctx.strokeStyle = viz.colors.axis;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(plotLeft, mapY(0));
                                ctx.lineTo(plotRight, mapY(0));
                                ctx.stroke();

                                // Points
                                for (var j = 0; j < nn; j++) {
                                    var px = mapX(j);
                                    var py = mapY(resArr[j]);
                                    var col = Math.abs(resArr[j]) > 2 ? viz.colors.red : (j === nn - 1 ? viz.colors.orange : viz.colors.teal);
                                    var rad = j === nn - 1 ? 6 : 4;
                                    ctx.fillStyle = col;
                                    ctx.beginPath(); ctx.arc(px, py, rad, 0, Math.PI * 2); ctx.fill();
                                    // Stem
                                    ctx.strokeStyle = col + '66';
                                    ctx.lineWidth = 1;
                                    ctx.beginPath(); ctx.moveTo(px, mapY(0)); ctx.lineTo(px, py); ctx.stroke();
                                }

                                // Labels
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                                [-2, 0, 2].forEach(function(v) {
                                    ctx.fillText(v.toFixed(0), plotLeft - 6, mapY(v));
                                });
                                if (yScale > 3.5) {
                                    [-Math.floor(yScale), Math.floor(yScale)].forEach(function(v) {
                                        if (Math.abs(v) > 2) ctx.fillText(v.toFixed(0), plotLeft - 6, mapY(v));
                                    });
                                }

                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText('Observation index', (plotLeft + plotRight) / 2, plotBot + 8);

                                viz.screenText(resLabel + ' Residuals', viz.width / 2, 18, viz.colors.white, 14, 'center');
                                viz.screenText('Red band: |r| > 2', viz.width - 20, 18, viz.colors.red, 11, 'right');
                            }
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Outlier Y position', 0, 14, outlierY, 0.5, function(val) {
                            outlierY = val;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Raw Residuals', function() { viewMode = 0; draw(); });
                        VizEngine.createButton(controls, 'Standardized', function() { viewMode = 1; draw(); });
                        VizEngine.createButton(controls, 'Studentized', function() { viewMode = 2; draw(); });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Suppose observation \\(i\\) has leverage \\(h_{ii} = 0.80\\), raw residual \\(e_i = 1.5\\), and \\(\\hat{\\sigma} = 3.0\\). Compute the internally studentized residual \\(r_i\\). Why does this value differ so dramatically from the raw residual?',
                    hint: 'Use the formula \\(r_i = e_i / (\\hat{\\sigma}\\sqrt{1 - h_{ii}})\\).',
                    solution: 'We have \\(r_i = \\frac{1.5}{3.0 \\sqrt{1 - 0.80}} = \\frac{1.5}{3.0 \\times 0.4472} = \\frac{1.5}{1.342} \\approx 1.12\\). Although the raw residual of 1.5 is modest, the high leverage \\(h_{ii} = 0.80\\) means the fitted line is pulled strongly toward this point. The residual variance \\(\\sigma^2(1 - h_{ii})\\) is only 20% of the error variance, so the residual is mechanically suppressed. After standardizing, the value 1.12 reflects the true discrepancy relative to what we expect given the leverage. High-leverage points can hide large outliers because the regression surface passes close to them by construction.'
                },
                {
                    question: 'Show that \\(\\sum_{i=1}^n e_i = 0\\) whenever the model includes an intercept term, and that \\(\\sum_{i=1}^n h_{ii} = p\\), where \\(p\\) is the number of parameters (including the intercept).',
                    hint: 'For the first part, note that \\(\\mathbf{X}^\\top \\mathbf{e} = \\mathbf{0}\\) by the normal equations, and the first column of \\(\\mathbf{X}\\) is \\(\\mathbf{1}_n\\). For the second, use the trace of \\(\\mathbf{H}\\).',
                    solution: 'For the first part: the OLS normal equations give \\(\\mathbf{X}^\\top(\\mathbf{y} - \\mathbf{X}\\hat{\\boldsymbol{\\beta}}) = \\mathbf{X}^\\top \\mathbf{e} = \\mathbf{0}\\). If the model includes an intercept, the first column of \\(\\mathbf{X}\\) is the vector \\(\\mathbf{1}_n\\), so the first equation reads \\(\\mathbf{1}_n^\\top \\mathbf{e} = \\sum_{i=1}^n e_i = 0\\). For the second part: \\(\\sum_{i=1}^n h_{ii} = \\operatorname{tr}(\\mathbf{H}) = \\operatorname{tr}(\\mathbf{X}(\\mathbf{X}^\\top \\mathbf{X})^{-1}\\mathbf{X}^\\top)\\). By the cyclic property of trace, this equals \\(\\operatorname{tr}((\\mathbf{X}^\\top \\mathbf{X})^{-1}\\mathbf{X}^\\top \\mathbf{X}) = \\operatorname{tr}(\\mathbf{I}_p) = p\\).'
                }
            ]
        },

        // ===== SECTION 2: Leverage, Influence, and the Hat Matrix =====
        {
            id: 'ch02-sec02',
            title: 'Leverage, Influence, and the Hat Matrix',
            content: `
                <h2>Leverage, Influence, and the Hat Matrix</h2>

                <p>
                    We now study the hat matrix \\(\\mathbf{H}\\) in detail and distinguish between two related but distinct concepts: <strong>leverage</strong> (how unusual an observation's predictor values are) and <strong>influence</strong> (how much an observation actually changes the fitted model).
                </p>

                <div class="env-block definition">
                    <div class="env-title">Definition 2.4 (Leverage)</div>
                    <div class="env-body"><p>
                        The <strong>leverage</strong> of observation \\(i\\) is the \\(i\\)-th diagonal element of the hat matrix:
                        \\[
                            h_{ii} = \\mathbf{x}_i^\\top (\\mathbf{X}^\\top \\mathbf{X})^{-1} \\mathbf{x}_i.
                        \\]
                        Leverage satisfies \\(\\frac{1}{n} \\le h_{ii} \\le 1\\) (when an intercept is included) and \\(\\sum_{i=1}^n h_{ii} = p\\).
                    </p></div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition: Leverage as Distance in Predictor Space</div>
                    <div class="env-body"><p>
                        In simple linear regression with an intercept, the leverage of observation \\(i\\) is
                        \\[
                            h_{ii} = \\frac{1}{n} + \\frac{(x_i - \\bar{x})^2}{\\sum_{j=1}^n (x_j - \\bar{x})^2}.
                        \\]
                        This is monotonically increasing in \\(|x_i - \\bar{x}|\\): the further observation \\(i\\) lies from the center of the predictor distribution, the more leverage it has. In information-geometric terms, leverage measures how much the observation can "steer" the e-projection (MLE) on the statistical manifold, analogous to a force arm in mechanics.
                    </p></div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 2.1 (Properties of the Hat Matrix)</div>
                    <div class="env-body"><p>
                        The hat matrix \\(\\mathbf{H} = \\mathbf{X}(\\mathbf{X}^\\top \\mathbf{X})^{-1}\\mathbf{X}^\\top\\) satisfies:
                    </p>
                    <ol>
                        <li><strong>Symmetry:</strong> \\(\\mathbf{H}^\\top = \\mathbf{H}\\)</li>
                        <li><strong>Idempotency:</strong> \\(\\mathbf{H}^2 = \\mathbf{H}\\)</li>
                        <li><strong>Rank:</strong> \\(\\operatorname{rank}(\\mathbf{H}) = p\\)</li>
                        <li><strong>Eigenvalues:</strong> All eigenvalues of \\(\\mathbf{H}\\) are 0 or 1, with \\(p\\) eigenvalues equal to 1</li>
                        <li><strong>Diagonal bounds:</strong> \\(0 \\le h_{ii} \\le 1\\), and \\(h_{ii} = 1\\) if and only if observation \\(i\\) is perfectly predicted by a linear combination of the other columns of \\(\\mathbf{X}\\) and itself</li>
                    </ol>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof (sketch)</div>
                    <div class="env-body"><p>
                        <strong>(1)</strong> \\(\\mathbf{H}^\\top = (\\mathbf{X}(\\mathbf{X}^\\top \\mathbf{X})^{-1}\\mathbf{X}^\\top)^\\top = \\mathbf{X}((\\mathbf{X}^\\top \\mathbf{X})^{-1})^\\top \\mathbf{X}^\\top = \\mathbf{X}(\\mathbf{X}^\\top \\mathbf{X})^{-1}\\mathbf{X}^\\top = \\mathbf{H}\\), since \\(\\mathbf{X}^\\top \\mathbf{X}\\) is symmetric, so is its inverse.
                    </p>
                    <p>
                        <strong>(2)</strong> \\(\\mathbf{H}^2 = \\mathbf{X}(\\mathbf{X}^\\top \\mathbf{X})^{-1}\\mathbf{X}^\\top \\mathbf{X}(\\mathbf{X}^\\top \\mathbf{X})^{-1}\\mathbf{X}^\\top = \\mathbf{X}(\\mathbf{X}^\\top \\mathbf{X})^{-1}\\mathbf{X}^\\top = \\mathbf{H}\\).
                    </p>
                    <p>
                        <strong>(3-4)</strong> Since \\(\\mathbf{H}\\) is idempotent, its eigenvalues satisfy \\(\\lambda^2 = \\lambda\\), giving \\(\\lambda \\in \\{0,1\\}\\). The trace equals the sum of eigenvalues, so the number of unit eigenvalues equals \\(\\operatorname{tr}(\\mathbf{H}) = p\\).
                    </p>
                    <p>
                        <strong>(5)</strong> Since \\(\\mathbf{H}\\) is positive semidefinite (as a projection matrix), \\(h_{ii} = \\mathbf{e}_i^\\top \\mathbf{H} \\mathbf{e}_i \\ge 0\\). Also, \\(h_{ii} = \\mathbf{x}_i^\\top(\\mathbf{X}^\\top \\mathbf{X})^{-1}\\mathbf{x}_i \\le 1\\) since the diagonal of a projection matrix is bounded by 1 (from \\(h_{ii}^2 \\le h_{ii}\\) which follows from \\(h_{ii}^2 \\le \\sum_j h_{ij}^2 = h_{ii}\\) by the idempotent row identity).
                    </p></div>
                    <div class="qed">&#8718;</div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 2.5 (Influence)</div>
                    <div class="env-body"><p>
                        The <strong>influence</strong> of observation \\(i\\) on the fitted values is measured by
                        \\[
                            \\hat{y}_j - \\hat{y}_{j(i)} \\quad \\text{for } j = 1, \\ldots, n,
                        \\]
                        where \\(\\hat{y}_{j(i)}\\) is the fitted value for observation \\(j\\) from the regression that omits observation \\(i\\). An observation can have high leverage without being influential (if its response conforms to the pattern set by the other data), or it can be influential even with moderate leverage (if its response strongly disagrees with the fitted model).
                    </p></div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 2.2 (Sherman-Morrison-Woodbury Leave-One-Out Formula)</div>
                    <div class="env-body"><p>
                        The change in the fitted value at observation \\(i\\) when that observation is deleted is
                        \\[
                            \\hat{y}_i - \\hat{y}_{i(i)} = \\frac{e_i}{1 - h_{ii}}.
                        \\]
                        More generally, the change in the coefficient vector is
                        \\[
                            \\hat{\\boldsymbol{\\beta}} - \\hat{\\boldsymbol{\\beta}}_{(i)} = \\frac{(\\mathbf{X}^\\top \\mathbf{X})^{-1}\\mathbf{x}_i \\, e_i}{1 - h_{ii}}.
                        \\]
                    </p></div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 2.2</div>
                    <div class="env-body"><p>
                        The formula \\(\\hat{y}_i - \\hat{y}_{i(i)} = e_i/(1-h_{ii})\\) shows beautifully that influence is the product of two factors: the residual \\(e_i\\) (how poorly the model fits the point) and the amplification factor \\(1/(1-h_{ii})\\) (how much leverage it has). A point that is both an outlier and has high leverage is the most dangerous kind.
                    </p></div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning: Leverage vs. Influence</div>
                    <div class="env-body"><p>
                        A common mistake is to equate leverage with influence. A point with \\(h_{ii} = 0.9\\) but \\(e_i \\approx 0\\) has almost no influence: the model fits it well despite its extreme predictor values. Conversely, a point with moderate leverage (\\(h_{ii} = 0.15\\)) but a large residual can be quite influential. Always examine both leverage and residuals together.
                    </p></div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'In a simple linear regression with intercept, \\(n = 10\\), \\(\\bar{x} = 5\\), and \\(\\sum_{j=1}^{10}(x_j - \\bar{x})^2 = 80\\). What is the leverage of an observation with \\(x_i = 13\\)? Would you flag this observation as high-leverage?',
                    hint: 'Use the formula \\(h_{ii} = 1/n + (x_i - \\bar{x})^2 / \\sum(x_j - \\bar{x})^2\\). A common rule of thumb flags \\(h_{ii} > 2p/n\\).',
                    solution: 'We compute \\(h_{ii} = \\frac{1}{10} + \\frac{(13 - 5)^2}{80} = 0.1 + \\frac{64}{80} = 0.1 + 0.8 = 0.9\\). With \\(p = 2\\) parameters (intercept + slope) and \\(n = 10\\), the rule-of-thumb threshold is \\(2p/n = 2(2)/10 = 0.4\\). Since \\(0.9 \\gg 0.4\\), this observation has very high leverage. It is 8 units from the mean in a distribution with standard deviation \\(\\sqrt{80/10} \\approx 2.83\\), making it nearly 3 standard deviations from the center of the predictor distribution.'
                },
                {
                    question: 'Prove that \\(0 \\le h_{ij}^2 \\le h_{ii} h_{jj}\\) for all \\(i, j\\). (Hint: use the Cauchy-Schwarz inequality in the appropriate inner product space.)',
                    hint: 'Consider the vectors \\(\\mathbf{u}_i = (\\mathbf{X}^\\top \\mathbf{X})^{-1/2} \\mathbf{x}_i\\) and note that \\(h_{ij} = \\mathbf{u}_i^\\top \\mathbf{u}_j\\).',
                    solution: 'Let \\(\\mathbf{A} = (\\mathbf{X}^\\top \\mathbf{X})^{-1/2}\\) be the symmetric square root of the inverse. Define \\(\\mathbf{u}_i = \\mathbf{A}\\mathbf{x}_i\\). Then \\(h_{ij} = \\mathbf{x}_i^\\top (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{x}_j = \\mathbf{x}_i^\\top \\mathbf{A}^\\top \\mathbf{A}\\mathbf{x}_j = \\mathbf{u}_i^\\top \\mathbf{u}_j\\). By the Cauchy-Schwarz inequality, \\((\\mathbf{u}_i^\\top \\mathbf{u}_j)^2 \\le (\\mathbf{u}_i^\\top \\mathbf{u}_i)(\\mathbf{u}_j^\\top \\mathbf{u}_j)\\), which gives \\(h_{ij}^2 \\le h_{ii} h_{jj}\\). Since \\(h_{ij}^2 \\ge 0\\) trivially, both bounds hold.'
                },
                {
                    question: 'Using the leave-one-out formula, if observation \\(i\\) has \\(e_i = 3.0\\) and \\(h_{ii} = 0.60\\), what is \\(\\hat{y}_i - \\hat{y}_{i(i)}\\)? Interpret this quantity.',
                    hint: 'Apply Theorem 2.2 directly.',
                    solution: 'By Theorem 2.2, \\(\\hat{y}_i - \\hat{y}_{i(i)} = \\frac{e_i}{1 - h_{ii}} = \\frac{3.0}{1 - 0.60} = \\frac{3.0}{0.40} = 7.5\\). This means removing observation \\(i\\) shifts its predicted value by 7.5 units, which is 2.5 times larger than its raw residual. The high leverage (\\(h_{ii} = 0.60\\)) amplifies the effect of the residual. The fitted line is being pulled substantially toward this point; without it, the prediction at that \\(x\\)-value would differ by 7.5 units.'
                }
            ]
        },

        // ===== SECTION 3: Cook's Distance and Case Deletion =====
        {
            id: 'ch02-sec03',
            title: "Cook's Distance and Case Deletion",
            content: `
                <h2>Cook's Distance and Case Deletion</h2>

                <p>
                    While the leave-one-out formula tells us the change in individual fitted values, we often want a single summary measure of the overall influence of observation \\(i\\) on the entire set of fitted values. Cook's distance provides exactly this.
                </p>

                <div class="env-block definition">
                    <div class="env-title">Definition 2.6 (Cook's Distance)</div>
                    <div class="env-body"><p>
                        <strong>Cook's distance</strong> for observation \\(i\\) is
                        \\[
                            D_i = \\frac{(\\hat{\\mathbf{y}} - \\hat{\\mathbf{y}}_{(i)})^\\top (\\hat{\\mathbf{y}} - \\hat{\\mathbf{y}}_{(i)})}{p \\, \\hat{\\sigma}^2} = \\frac{r_i^2}{p} \\cdot \\frac{h_{ii}}{1 - h_{ii}},
                        \\]
                        where \\(r_i\\) is the internally studentized residual. This can also be written as
                        \\[
                            D_i = \\frac{1}{p} \\cdot \\frac{e_i^2}{\\hat{\\sigma}^2} \\cdot \\frac{h_{ii}}{(1 - h_{ii})^2}.
                        \\]
                    </p></div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition: Cook's Distance Decomposition</div>
                    <div class="env-body"><p>
                        The formula \\(D_i = \\frac{r_i^2}{p} \\cdot \\frac{h_{ii}}{1 - h_{ii}}\\) reveals Cook's distance as the product of two factors:
                    </p>
                    <ul>
                        <li><strong>Discrepancy:</strong> \\(r_i^2/p\\), measuring how poorly the model fits observation \\(i\\) (standardized residual squared, scaled by the number of parameters).</li>
                        <li><strong>Leverage:</strong> \\(h_{ii}/(1 - h_{ii})\\), the "odds ratio" of leverage. This grows rapidly as \\(h_{ii} \\to 1\\).</li>
                    </ul>
                    <p>
                        An observation is influential only when both components are large. Points near the center of the predictor space (low leverage) produce small Cook's distance regardless of their residual, and well-fitting high-leverage points also produce small Cook's distance.
                    </p></div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 2.7 (DFFITS)</div>
                    <div class="env-body"><p>
                        An alternative influence measure that focuses on the change in the fitted value at observation \\(i\\) is
                        \\[
                            \\text{DFFITS}_i = \\frac{\\hat{y}_i - \\hat{y}_{i(i)}}{\\hat{\\sigma}_{(i)} \\sqrt{h_{ii}}} = t_i \\sqrt{\\frac{h_{ii}}{1 - h_{ii}}},
                        \\]
                        where \\(t_i\\) is the externally studentized residual. A common threshold for flagging is \\(|\\text{DFFITS}_i| > 2\\sqrt{p/n}\\).
                    </p></div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 2.8 (DFBETAS)</div>
                    <div class="env-body"><p>
                        To assess the influence of observation \\(i\\) on a specific regression coefficient \\(\\hat{\\beta}_j\\), we use
                        \\[
                            \\text{DFBETAS}_{j,i} = \\frac{\\hat{\\beta}_j - \\hat{\\beta}_{j(i)}}{\\hat{\\sigma}_{(i)} \\sqrt{c_{jj}}},
                        \\]
                        where \\(c_{jj}\\) is the \\(j\\)-th diagonal element of \\((\\mathbf{X}^\\top \\mathbf{X})^{-1}\\). Values exceeding \\(2/\\sqrt{n}\\) in absolute value are typically flagged.
                    </p></div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 2.3 (Cutoff Values)</div>
                    <div class="env-body"><p>
                        Common thresholds are:
                    </p>
                    <ul>
                        <li>Cook's distance: \\(D_i > 1\\), or \\(D_i > 4/n\\), or comparison to the 50th percentile of \\(F_{p, n-p}\\)</li>
                        <li>Leverage: \\(h_{ii} > 2p/n\\)</li>
                        <li>DFFITS: \\(|\\text{DFFITS}_i| > 2\\sqrt{p/n}\\)</li>
                        <li>DFBETAS: \\(|\\text{DFBETAS}_{j,i}| > 2/\\sqrt{n}\\)</li>
                    </ul>
                    <p>
                        These are guidelines, not strict decision rules. The goal is to identify observations that warrant further investigation, not to mechanically exclude data.
                    </p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 2.2 (Influential Point in a Medical Study)</div>
                    <div class="env-body"><p>
                        In a study of \\(n = 50\\) patients relating blood pressure (\\(y\\)) to age (\\(x_1\\)) and BMI (\\(x_2\\)), with \\(p = 3\\), one patient (age 95, BMI 40) has \\(h_{ii} = 0.52\\), \\(r_i = 2.8\\). Then:
                        \\[
                            D_i = \\frac{2.8^2}{3} \\cdot \\frac{0.52}{1 - 0.52} = \\frac{7.84}{3} \\cdot 1.083 = 2.83.
                        \\]
                        Since \\(D_i = 2.83 \\gg 1\\), this patient is highly influential. The \\(\\text{DFFITS}\\) threshold would be \\(2\\sqrt{3/50} = 0.49\\), and this observation likely exceeds it. The researcher should investigate whether this patient's data is correct and report results both with and without this observation.
                    </p></div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch02-influence-bubble',
                    title: 'Influence Bubble Plot',
                    description: 'Each observation is plotted with its leverage on the x-axis, studentized residual on the y-axis, and bubble size proportional to Cook\'s distance. Drag the orange point to see how influence changes.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 420, scale: 40, originX: 280, originY: 210 });

                        function seededRandom(seed) {
                            var s = seed;
                            return function() {
                                s = (s * 16807 + 0) % 2147483647;
                                return s / 2147483647;
                            };
                        }
                        var rng = seededRandom(137);
                        function rngNormal() {
                            var u1, u2;
                            do { u1 = rng(); } while (u1 === 0);
                            u2 = rng();
                            return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                        }

                        // Generate data
                        var nBase = 18;
                        var baseXs = [];
                        var baseYs = [];
                        for (var i = 0; i < nBase; i++) {
                            baseXs.push(2 + i * 0.9 + rngNormal() * 0.3);
                            baseYs.push(2 + 0.8 * baseXs[i] + rngNormal() * 1.5);
                        }

                        var dragPt = viz.addDraggable('influential', 4, 4, viz.colors.orange, 8, function() { draw(); });

                        function fitOLS(xArr, yArr) {
                            var nn = xArr.length;
                            var mx = VizEngine.mean(xArr);
                            var my = VizEngine.mean(yArr);
                            var sxy = 0, sxx = 0;
                            for (var j = 0; j < nn; j++) {
                                sxy += (xArr[j] - mx) * (yArr[j] - my);
                                sxx += (xArr[j] - mx) * (xArr[j] - mx);
                            }
                            var b1 = sxy / sxx;
                            var b0 = my - b1 * mx;
                            return { b0: b0, b1: b1 };
                        }

                        function draw() {
                            var allX = baseXs.slice();
                            var allY = baseYs.slice();
                            // Map draggable from viz coords to data coords
                            allX.push(dragPt.x * 2 + 2);
                            allY.push(dragPt.y * 2 + 2);
                            var nn = allX.length;

                            var fit = fitOLS(allX, allY);
                            var mx = VizEngine.mean(allX);
                            var sxx = 0;
                            for (var j = 0; j < nn; j++) sxx += (allX[j] - mx) * (allX[j] - mx);

                            var hii = [];
                            for (var j = 0; j < nn; j++) {
                                hii.push(1.0 / nn + (allX[j] - mx) * (allX[j] - mx) / sxx);
                            }

                            var rawRes = [];
                            for (var j = 0; j < nn; j++) {
                                rawRes.push(allY[j] - (fit.b0 + fit.b1 * allX[j]));
                            }
                            var sse = 0;
                            for (var j = 0; j < nn; j++) sse += rawRes[j] * rawRes[j];
                            var sigmaHat = Math.sqrt(sse / (nn - 2));

                            var stdRes = [];
                            for (var j = 0; j < nn; j++) {
                                stdRes.push(rawRes[j] / (sigmaHat * Math.sqrt(Math.max(1 - hii[j], 0.001))));
                            }

                            var cookD = [];
                            for (var j = 0; j < nn; j++) {
                                cookD.push((stdRes[j] * stdRes[j] / 2) * (hii[j] / (1 - hii[j])));
                            }

                            viz.clear();

                            var ctx = viz.ctx;
                            var plotLeft = 70;
                            var plotRight = viz.width - 30;
                            var plotTop = 35;
                            var plotBot = viz.height - 45;
                            var plotW = plotRight - plotLeft;
                            var plotH = plotBot - plotTop;

                            // Axes: x = leverage h_ii, y = studentized residual
                            var hMax = 1.0;
                            var rMax = 4.0;

                            function mapX(h) { return plotLeft + h / hMax * plotW; }
                            function mapY(r) { return plotTop + plotH / 2 - (r / rMax) * (plotH / 2); }

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var g = 0; g <= 1; g += 0.1) {
                                ctx.beginPath(); ctx.moveTo(mapX(g), plotTop); ctx.lineTo(mapX(g), plotBot); ctx.stroke();
                            }
                            for (var g = -4; g <= 4; g += 1) {
                                ctx.beginPath(); ctx.moveTo(plotLeft, mapY(g)); ctx.lineTo(plotRight, mapY(g)); ctx.stroke();
                            }

                            // Zero line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotLeft, mapY(0)); ctx.lineTo(plotRight, mapY(0)); ctx.stroke();

                            // +/- 2 reference
                            ctx.strokeStyle = viz.colors.red + '55';
                            ctx.setLineDash([4, 3]);
                            [2, -2].forEach(function(v) {
                                ctx.beginPath(); ctx.moveTo(plotLeft, mapY(v)); ctx.lineTo(plotRight, mapY(v)); ctx.stroke();
                            });

                            // Leverage threshold 2p/n
                            var hThresh = 2 * 2 / nn;
                            ctx.strokeStyle = viz.colors.yellow + '55';
                            ctx.beginPath(); ctx.moveTo(mapX(hThresh), plotTop); ctx.lineTo(mapX(hThresh), plotBot); ctx.stroke();
                            ctx.setLineDash([]);

                            // Cook's D = 0.5 and D = 1 contour curves
                            [0.5, 1.0].forEach(function(Dval) {
                                ctx.strokeStyle = Dval === 1.0 ? viz.colors.pink + 'aa' : viz.colors.pink + '55';
                                ctx.lineWidth = 1;
                                ctx.setLineDash([3, 3]);
                                ctx.beginPath();
                                var started = false;
                                for (var h = 0.01; h < 0.99; h += 0.005) {
                                    var rAbs = Math.sqrt(Dval * 2 * (1 - h) / h);
                                    if (rAbs > rMax) continue;
                                    var px = mapX(h);
                                    var py = mapY(rAbs);
                                    if (!started) { ctx.moveTo(px, py); started = true; }
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                ctx.beginPath();
                                started = false;
                                for (var h = 0.01; h < 0.99; h += 0.005) {
                                    var rAbs = Math.sqrt(Dval * 2 * (1 - h) / h);
                                    if (rAbs > rMax) continue;
                                    var px = mapX(h);
                                    var py = mapY(-rAbs);
                                    if (!started) { ctx.moveTo(px, py); started = true; }
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);
                            });

                            // Plot points as bubbles
                            for (var j = 0; j < nn; j++) {
                                var px = mapX(hii[j]);
                                var py = mapY(stdRes[j]);
                                var bRadius = Math.max(3, Math.min(25, Math.sqrt(cookD[j]) * 15));
                                var isSpecial = (j === nn - 1);
                                var col = isSpecial ? viz.colors.orange : viz.colors.teal;

                                ctx.fillStyle = col + '44';
                                ctx.beginPath(); ctx.arc(px, py, bRadius, 0, Math.PI * 2); ctx.fill();
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath(); ctx.arc(px, py, bRadius, 0, Math.PI * 2); ctx.stroke();

                                if (isSpecial) {
                                    ctx.fillStyle = col;
                                    ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2); ctx.fill();
                                }
                            }

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var g = 0; g <= 1; g += 0.2) {
                                ctx.fillText(g.toFixed(1), mapX(g), plotBot + 4);
                            }
                            ctx.fillText('Leverage (h_ii)', (plotLeft + plotRight) / 2, plotBot + 22);

                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            for (var g = -4; g <= 4; g += 2) {
                                ctx.fillText(g.toFixed(0), plotLeft - 6, mapY(g));
                            }
                            ctx.save();
                            ctx.translate(14, (plotTop + plotBot) / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.textAlign = 'center';
                            ctx.fillText('Studentized Residual', 0, 0);
                            ctx.restore();

                            viz.screenText('Influence Bubble Plot (size ~ Cook\'s D)', viz.width / 2, 16, viz.colors.white, 13, 'center');

                            // Info for dragged point
                            var lastIdx = nn - 1;
                            var info = 'h=' + hii[lastIdx].toFixed(3) + '  r=' + stdRes[lastIdx].toFixed(2) + '  D=' + cookD[lastIdx].toFixed(3);
                            viz.screenText(info, viz.width / 2, viz.height - 8, viz.colors.orange, 11, 'center');

                            // Legend
                            ctx.fillStyle = viz.colors.pink + 'aa';
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.fillText('D=0.5 / D=1.0 contours', viz.width - 35, plotTop + 10);
                            ctx.fillStyle = viz.colors.yellow + 'aa';
                            ctx.fillText('2p/n leverage threshold', viz.width - 35, plotTop + 24);

                            viz.drawDraggables();
                        }

                        viz.animate(function() { draw(); });

                        VizEngine.createButton(controls, 'Reset Point', function() {
                            dragPt.x = 4; dragPt.y = 4;
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Derive the formula \\(D_i = \\frac{r_i^2}{p} \\cdot \\frac{h_{ii}}{1 - h_{ii}}\\) starting from the definition \\(D_i = \\frac{(\\hat{\\mathbf{y}} - \\hat{\\mathbf{y}}_{(i)})^\\top(\\hat{\\mathbf{y}} - \\hat{\\mathbf{y}}_{(i)})}{p\\hat{\\sigma}^2}\\).',
                    hint: 'Use the leave-one-out result \\(\\hat{\\mathbf{y}} - \\hat{\\mathbf{y}}_{(i)} = \\frac{\\mathbf{h}_i e_i}{1 - h_{ii}}\\), where \\(\\mathbf{h}_i\\) is the \\(i\\)-th column of \\(\\mathbf{H}\\), and the identity \\(\\mathbf{h}_i^\\top \\mathbf{h}_i = h_{ii}\\).',
                    solution: 'By the leave-one-out formula, \\(\\hat{\\mathbf{y}} - \\hat{\\mathbf{y}}_{(i)} = \\frac{\\mathbf{h}_i e_i}{1 - h_{ii}}\\), where \\(\\mathbf{h}_i\\) is the \\(i\\)-th column of \\(\\mathbf{H}\\). Substituting into the definition: \\(D_i = \\frac{1}{p\\hat{\\sigma}^2} \\cdot \\frac{e_i^2}{(1-h_{ii})^2} \\cdot \\mathbf{h}_i^\\top \\mathbf{h}_i\\). Since \\(\\mathbf{H}\\) is idempotent and symmetric, \\(\\mathbf{h}_i^\\top \\mathbf{h}_i = (\\mathbf{H}^\\top \\mathbf{H})_{ii} = (\\mathbf{H}^2)_{ii} = (\\mathbf{H})_{ii} = h_{ii}\\). Therefore \\(D_i = \\frac{e_i^2 h_{ii}}{p \\hat{\\sigma}^2 (1-h_{ii})^2} = \\frac{1}{p} \\cdot \\frac{e_i^2}{\\hat{\\sigma}^2(1-h_{ii})} \\cdot \\frac{h_{ii}}{1-h_{ii}} = \\frac{r_i^2}{p} \\cdot \\frac{h_{ii}}{1-h_{ii}}\\).'
                },
                {
                    question: 'Show that Cook\'s distance can be expressed as a scaled \\(F\\)-statistic: \\(D_i = \\frac{(\\hat{\\boldsymbol{\\beta}} - \\hat{\\boldsymbol{\\beta}}_{(i)})^\\top (\\mathbf{X}^\\top\\mathbf{X})(\\hat{\\boldsymbol{\\beta}} - \\hat{\\boldsymbol{\\beta}}_{(i)})}{p \\hat{\\sigma}^2}\\).',
                    hint: 'Use the relationship \\(\\hat{\\mathbf{y}} - \\hat{\\mathbf{y}}_{(i)} = \\mathbf{X}(\\hat{\\boldsymbol{\\beta}} - \\hat{\\boldsymbol{\\beta}}_{(i)})\\) and expand the quadratic form.',
                    solution: 'The change in fitted values is \\(\\hat{\\mathbf{y}} - \\hat{\\mathbf{y}}_{(i)} = \\mathbf{X}(\\hat{\\boldsymbol{\\beta}} - \\hat{\\boldsymbol{\\beta}}_{(i)})\\). Substituting into the definition of Cook\'s distance: \\(D_i = \\frac{(\\hat{\\boldsymbol{\\beta}} - \\hat{\\boldsymbol{\\beta}}_{(i)})^\\top \\mathbf{X}^\\top \\mathbf{X} (\\hat{\\boldsymbol{\\beta}} - \\hat{\\boldsymbol{\\beta}}_{(i)})}{p \\hat{\\sigma}^2}\\). This has the form of a Wald-type statistic: the numerator is a quadratic form in the parameter change, weighted by the inverse of the covariance structure \\((\\mathbf{X}^\\top \\mathbf{X})\\) (up to scaling by \\(\\sigma^2\\)), divided by \\(p \\hat{\\sigma}^2\\). Comparing to \\(F_{p,n-p}\\) under the null that deleting observation \\(i\\) does not change the coefficients gives the \\(F\\)-statistic interpretation. This is why Cook\'s original proposal compared \\(D_i\\) to percentiles of \\(F_{p,n-p}\\).'
                },
                {
                    question: 'In a regression with \\(n = 30\\) and \\(p = 4\\), observation \\(i\\) has \\(r_i = 3.1\\) and \\(h_{ii} = 0.35\\). Compute \\(D_i\\), \\(\\text{DFFITS}_i\\) (approximately), and determine whether this observation is influential by any standard criterion.',
                    hint: 'For DFFITS, use \\(\\text{DFFITS}_i \\approx t_i \\sqrt{h_{ii}/(1-h_{ii})}\\) and note \\(t_i \\approx r_i\\) when \\(n\\) is moderately large.',
                    solution: 'Cook\'s distance: \\(D_i = \\frac{3.1^2}{4} \\cdot \\frac{0.35}{1-0.35} = \\frac{9.61}{4} \\cdot \\frac{0.35}{0.65} = 2.403 \\times 0.538 = 1.293\\). Since \\(D_i > 1\\), this exceeds the standard threshold. For DFFITS, approximating \\(t_i \\approx r_i = 3.1\\): \\(\\text{DFFITS}_i \\approx 3.1 \\sqrt{0.35/0.65} = 3.1 \\times 0.734 = 2.27\\). The threshold is \\(2\\sqrt{4/30} = 2\\sqrt{0.133} = 0.730\\), so \\(2.27 \\gg 0.730\\). By both Cook\'s distance and DFFITS criteria, this observation is clearly influential and warrants careful investigation.'
                }
            ]
        },

        // ===== SECTION 4: Normality Checks: QQ-Plots and Tests =====
        {
            id: 'ch02-sec04',
            title: 'Normality Checks: QQ-Plots and Tests',
            content: `
                <h2>Normality Checks: QQ-Plots and Tests</h2>

                <p>
                    The linear model assumes \\(\\boldsymbol{\\varepsilon} \\sim N(\\mathbf{0}, \\sigma^2 \\mathbf{I})\\). While OLS estimators remain unbiased and consistent under weaker assumptions, the normality assumption is critical for exact finite-sample inference (\\(t\\)-tests, \\(F\\)-tests, prediction intervals). We examine graphical and formal tests for normality of the residuals.
                </p>

                <div class="env-block definition">
                    <div class="env-title">Definition 2.9 (QQ-Plot)</div>
                    <div class="env-body"><p>
                        A <strong>quantile-quantile (QQ) plot</strong> plots the ordered sample values (or residuals) \\(e_{(1)} \\le e_{(2)} \\le \\cdots \\le e_{(n)}\\) against the corresponding theoretical quantiles \\(\\Phi^{-1}(p_i)\\) of the standard normal distribution, where \\(p_i = (i - 0.5)/n\\) (Hazen plotting position) or \\(p_i = (i - 3/8)/(n + 1/4)\\) (Blom plotting position). If the data are normally distributed, the points should lie approximately on a straight line.
                    </p></div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition: Reading QQ-Plots</div>
                    <div class="env-body"><p>
                        Different departures from normality produce characteristic patterns:
                    </p>
                    <ul>
                        <li><strong>Heavy tails (leptokurtic):</strong> The QQ-plot curves away from the line at both ends, with the left tail bending down and the right tail bending up (an S-shape).</li>
                        <li><strong>Light tails (platykurtic):</strong> The QQ-plot shows the opposite curvature, bending upward on the left and downward on the right (reverse S-shape).</li>
                        <li><strong>Right skew:</strong> Points curve upward at the right end only.</li>
                        <li><strong>Left skew:</strong> Points curve downward at the left end only.</li>
                        <li><strong>Outliers:</strong> One or a few points detach from the main line at either end.</li>
                    </ul>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 2.3 (Shapiro-Wilk Test)</div>
                    <div class="env-body"><p>
                        The <strong>Shapiro-Wilk test statistic</strong> is
                        \\[
                            W = \\frac{\\left(\\sum_{i=1}^n a_i e_{(i)}\\right)^2}{\\sum_{i=1}^n (e_i - \\bar{e})^2},
                        \\]
                        where \\(e_{(1)} \\le \\cdots \\le e_{(n)}\\) are the ordered residuals, and \\(\\mathbf{a} = (a_1, \\ldots, a_n)^\\top = \\frac{\\mathbf{m}^\\top \\mathbf{V}^{-1}}{(\\mathbf{m}^\\top \\mathbf{V}^{-1}\\mathbf{V}^{-1}\\mathbf{m})^{1/2}}\\), with \\(\\mathbf{m}\\) the expected values of the standard normal order statistics and \\(\\mathbf{V}\\) their covariance matrix. Under \\(H_0\\): normality, \\(W\\) is close to 1; small values of \\(W\\) indicate departure from normality.
                    </p></div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 2.4 (Other Normality Tests)</div>
                    <div class="env-body"><p>
                        Additional normality tests include:
                    </p>
                    <ul>
                        <li><strong>Anderson-Darling test:</strong> Based on the empirical distribution function, with extra weight on the tails. More sensitive to tail departures than the Kolmogorov-Smirnov test.</li>
                        <li><strong>Jarque-Bera test:</strong> Tests whether the sample skewness and kurtosis jointly match those of a normal distribution: \\(JB = \\frac{n}{6}\\left(S^2 + \\frac{(K-3)^2}{4}\\right) \\overset{\\text{approx}}{\\sim} \\chi^2_2\\).</li>
                        <li><strong>Kolmogorov-Smirnov test:</strong> Based on \\(\\sup_x |\\hat{F}(x) - \\Phi(x)|\\). Less powerful than the other tests for normality specifically.</li>
                    </ul>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning: Tests vs. Plots</div>
                    <div class="env-body"><p>
                        Formal normality tests become overpowered with large samples, rejecting normality for trivial departures that have no practical impact on inference. The QQ-plot is generally more informative because it shows the <em>nature</em> and <em>location</em> of the departure, not just whether one exists. With \\(n > 100\\), rely more on the QQ-plot than on test \\(p\\)-values.
                    </p></div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch02-qq-plot-interactive',
                    title: 'Interactive QQ-Plot with Sample Size Slider',
                    description: 'Generate samples from different distributions and compare their QQ-plots. Adjust sample size to see how the plot stabilizes. Choose between Normal, t-distribution (heavy tails), Exponential (right skew), and Uniform (light tails).',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 420, scale: 40, originX: 280, originY: 210 });

                        var sampleSize = 50;
                        var distType = 0; // 0=normal, 1=t(3), 2=exp, 3=uniform
                        var distNames = ['Normal(0,1)', 't(df=3) [heavy tails]', 'Exp(1) - 1 [right skew]', 'Uniform(-1,1) [light tails]'];

                        // Inverse normal CDF approximation (rational approximation)
                        function qnorm(p) {
                            if (p <= 0) return -Infinity;
                            if (p >= 1) return Infinity;
                            if (p === 0.5) return 0;
                            var t;
                            if (p < 0.5) {
                                t = Math.sqrt(-2 * Math.log(p));
                                return -(2.515517 + t * (0.802853 + t * 0.010328)) / (1 + t * (1.432788 + t * (0.189269 + t * 0.001308)));
                            } else {
                                t = Math.sqrt(-2 * Math.log(1 - p));
                                return (2.515517 + t * (0.802853 + t * 0.010328)) / (1 + t * (1.432788 + t * (0.189269 + t * 0.001308)));
                            }
                        }

                        function generateSample(n, dist) {
                            var arr = [];
                            for (var i = 0; i < n; i++) {
                                if (dist === 0) {
                                    arr.push(VizEngine.randomNormal(0, 1));
                                } else if (dist === 1) {
                                    // t(3) via ratio of normal / sqrt(chi2/3)
                                    var z = VizEngine.randomNormal(0, 1);
                                    var v = 0;
                                    for (var k = 0; k < 3; k++) {
                                        var u = VizEngine.randomNormal(0, 1);
                                        v += u * u;
                                    }
                                    arr.push(z / Math.sqrt(v / 3));
                                } else if (dist === 2) {
                                    arr.push(VizEngine.randomExponential(1) - 1);
                                } else {
                                    arr.push(Math.random() * 2 - 1);
                                }
                            }
                            return arr;
                        }

                        var currentSample = generateSample(sampleSize, distType);

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var sorted = currentSample.slice().sort(function(a, b) { return a - b; });
                            var n = sorted.length;

                            // Compute theoretical quantiles (Blom positions)
                            var theoQ = [];
                            for (var i = 0; i < n; i++) {
                                var p = (i + 0.625) / (n + 0.25);
                                theoQ.push(qnorm(p));
                            }

                            // Determine plot range
                            var allVals = sorted.concat(theoQ);
                            var vMin = Math.min.apply(null, allVals);
                            var vMax = Math.max.apply(null, allVals);
                            var margin = (vMax - vMin) * 0.1;
                            var lo = vMin - margin;
                            var hi = vMax + margin;
                            var range = hi - lo;

                            var plotLeft = 65;
                            var plotRight = viz.width - 25;
                            var plotTop = 40;
                            var plotBot = viz.height - 50;
                            var plotW = plotRight - plotLeft;
                            var plotH = plotBot - plotTop;

                            function mapX(v) { return plotLeft + (v - lo) / range * plotW; }
                            function mapY(v) { return plotBot - (v - lo) / range * plotH; }

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            var step = range > 8 ? 2 : 1;
                            for (var g = Math.ceil(lo); g <= Math.floor(hi); g += step) {
                                ctx.beginPath(); ctx.moveTo(mapX(g), plotTop); ctx.lineTo(mapX(g), plotBot); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(plotLeft, mapY(g)); ctx.lineTo(plotRight, mapY(g)); ctx.stroke();
                            }

                            // Reference line (fit through Q1 and Q3 of sample vs theoretical)
                            var q1Idx = Math.floor(n * 0.25);
                            var q3Idx = Math.floor(n * 0.75);
                            var slope = (sorted[q3Idx] - sorted[q1Idx]) / (theoQ[q3Idx] - theoQ[q1Idx]);
                            var intercept = sorted[q1Idx] - slope * theoQ[q1Idx];

                            ctx.strokeStyle = viz.colors.red + 'aa';
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(mapX(lo), mapY(intercept + slope * lo));
                            ctx.lineTo(mapX(hi), mapY(intercept + slope * hi));
                            ctx.stroke();

                            // 45-degree line for reference
                            ctx.strokeStyle = viz.colors.axis + '66';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.moveTo(mapX(lo), mapY(lo));
                            ctx.lineTo(mapX(hi), mapY(hi));
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Plot points
                            for (var i = 0; i < n; i++) {
                                var px = mapX(theoQ[i]);
                                var py = mapY(sorted[i]);
                                ctx.fillStyle = viz.colors.teal;
                                ctx.beginPath(); ctx.arc(px, py, 3, 0, Math.PI * 2); ctx.fill();
                            }

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var g = Math.ceil(lo); g <= Math.floor(hi); g += step) {
                                ctx.fillText(g.toFixed(0), mapX(g), plotBot + 4);
                            }
                            ctx.fillText('Theoretical Quantiles', (plotLeft + plotRight) / 2, plotBot + 22);

                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            for (var g = Math.ceil(lo); g <= Math.floor(hi); g += step) {
                                ctx.fillText(g.toFixed(0), plotLeft - 6, mapY(g));
                            }
                            ctx.save();
                            ctx.translate(14, (plotTop + plotBot) / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.textAlign = 'center';
                            ctx.fillText('Sample Quantiles', 0, 0);
                            ctx.restore();

                            viz.screenText('QQ-Plot: ' + distNames[distType] + ' (n=' + n + ')', viz.width / 2, 16, viz.colors.white, 13, 'center');
                            viz.screenText('Red line: robust fit through Q1,Q3', viz.width / 2, 32, viz.colors.red, 10, 'center');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Sample size n', 10, 500, sampleSize, 10, function(val) {
                            sampleSize = Math.round(val);
                            currentSample = generateSample(sampleSize, distType);
                            draw();
                        });

                        VizEngine.createButton(controls, 'Normal', function() { distType = 0; currentSample = generateSample(sampleSize, distType); draw(); });
                        VizEngine.createButton(controls, 't(3) Heavy', function() { distType = 1; currentSample = generateSample(sampleSize, distType); draw(); });
                        VizEngine.createButton(controls, 'Exp Skew', function() { distType = 2; currentSample = generateSample(sampleSize, distType); draw(); });
                        VizEngine.createButton(controls, 'Uniform', function() { distType = 3; currentSample = generateSample(sampleSize, distType); draw(); });
                        VizEngine.createButton(controls, 'Resample', function() { currentSample = generateSample(sampleSize, distType); draw(); });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'In a QQ-plot of regression residuals, you observe that the points follow the reference line well in the center but curve sharply upward at the right tail and sharply downward at the left tail. What does this indicate about the error distribution? How might it affect hypothesis tests based on the normal assumption?',
                    hint: 'Think about what kind of distribution has more mass in the tails than the normal.',
                    solution: 'This S-shaped pattern (down-up relative to the line) indicates heavy tails (leptokurtosis). The error distribution has more probability mass in the extreme tails than a normal distribution, possibly a Student\'s t-distribution or a contaminated normal. Effects on inference: (1) Standard errors may be underestimated because the residual variance is inflated by extreme observations, leading to liberal t-tests (too many rejections). (2) Prediction intervals based on normality will be too narrow, failing to capture the actual probability of extreme outcomes. (3) Confidence intervals for coefficients retain approximate coverage by the CLT if n is large, but finite-sample coverage may be poor. Remedies include robust regression (M-estimation with Huber or bisquare loss), or using the bootstrap for inference.'
                },
                {
                    question: 'The Jarque-Bera statistic for a set of \\(n = 200\\) residuals yields \\(S = 0.8\\) (skewness) and \\(K = 4.2\\) (kurtosis). Compute the JB statistic and determine whether to reject normality at the 5% level.',
                    hint: 'The JB statistic is \\(JB = \\frac{n}{6}(S^2 + (K-3)^2/4)\\), compared to \\(\\chi^2_2\\). The 5% critical value for \\(\\chi^2_2\\) is 5.991.',
                    solution: 'The Jarque-Bera statistic is \\(JB = \\frac{200}{6}\\left(0.8^2 + \\frac{(4.2-3)^2}{4}\\right) = 33.33 \\times (0.64 + 0.36) = 33.33 \\times 1.00 = 33.33\\). The critical value for \\(\\chi^2_2\\) at the 5% level is 5.991. Since \\(33.33 \\gg 5.991\\), we reject the null hypothesis of normality. Both skewness (\\(S = 0.8\\), suggesting right skew) and excess kurtosis (\\(K - 3 = 1.2\\), suggesting heavier tails than normal) contribute to the rejection. However, with \\(n = 200\\), the practical significance should be assessed via the QQ-plot: if the departure is mild, the central limit theorem may ensure that coefficient estimates and t-statistics are still approximately valid.'
                }
            ]
        },

        // ===== SECTION 5: Heteroscedasticity Detection and Remedies =====
        {
            id: 'ch02-sec05',
            title: 'Heteroscedasticity Detection and Remedies',
            content: `
                <h2>Heteroscedasticity Detection and Remedies</h2>

                <p>
                    Homoscedasticity, the assumption \\(\\operatorname{Var}(\\varepsilon_i) = \\sigma^2\\) for all \\(i\\), is frequently violated in practice. When the variance of the errors depends on the level of the predictors or the response, we have <strong>heteroscedasticity</strong>. Under heteroscedasticity, OLS estimates remain unbiased and consistent, but the standard errors are biased, leading to invalid inference.
                </p>

                <div class="env-block definition">
                    <div class="env-title">Definition 2.10 (Heteroscedasticity)</div>
                    <div class="env-body"><p>
                        The errors exhibit <strong>heteroscedasticity</strong> if \\(\\operatorname{Var}(\\varepsilon_i | \\mathbf{x}_i) = \\sigma_i^2\\), where the \\(\\sigma_i^2\\) are not all equal. Common forms include:
                    </p>
                    <ul>
                        <li>Variance proportional to a predictor: \\(\\sigma_i^2 = \\sigma^2 x_i\\)</li>
                        <li>Variance proportional to the square of the mean: \\(\\sigma_i^2 = \\sigma^2 (\\mathbf{x}_i^\\top \\boldsymbol{\\beta})^2\\)</li>
                        <li>Group-dependent variance: \\(\\sigma_i^2 = \\sigma_{g(i)}^2\\) where \\(g(i)\\) indexes groups</li>
                    </ul>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 2.4 (Breusch-Pagan Test)</div>
                    <div class="env-body"><p>
                        To test \\(H_0: \\sigma_1^2 = \\cdots = \\sigma_n^2\\) against the alternative that \\(\\sigma_i^2 = \\sigma^2 h(\\alpha_0 + \\boldsymbol{\\alpha}^\\top \\mathbf{z}_i)\\) for some function \\(h\\) and auxiliary variables \\(\\mathbf{z}_i\\):
                    </p>
                    <ol>
                        <li>Fit the original regression and obtain residuals \\(e_i\\).</li>
                        <li>Regress \\(e_i^2\\) on \\(\\mathbf{z}_i\\) (often \\(\\mathbf{z}_i = \\mathbf{x}_i\\) or \\(\\mathbf{z}_i = \\hat{y}_i\\)).</li>
                        <li>The test statistic is \\(\\text{BP} = nR^2\\) from this auxiliary regression, where \\(R^2\\) is the coefficient of determination.</li>
                        <li>Under \\(H_0\\), \\(\\text{BP} \\overset{d}{\\to} \\chi^2_q\\), where \\(q\\) is the number of regressors in the auxiliary regression.</li>
                    </ol>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 2.5 (White's Test)</div>
                    <div class="env-body"><p>
                        <strong>White's test</strong> is a more general test that does not assume a specific functional form for the heteroscedasticity. Regress \\(e_i^2\\) on all predictors, their squares, and all cross-products. Under \\(H_0\\) of homoscedasticity, \\(nR^2 \\overset{d}{\\to} \\chi^2_q\\) where \\(q\\) is the number of regressors in the auxiliary regression (excluding the intercept).
                    </p></div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 2.11 (Heteroscedasticity-Consistent Standard Errors)</div>
                    <div class="env-body"><p>
                        The <strong>White (HC0) sandwich estimator</strong> of the covariance matrix of \\(\\hat{\\boldsymbol{\\beta}}\\) is
                        \\[
                            \\widehat{\\operatorname{Cov}}(\\hat{\\boldsymbol{\\beta}}) = (\\mathbf{X}^\\top \\mathbf{X})^{-1} \\left(\\sum_{i=1}^n e_i^2 \\mathbf{x}_i \\mathbf{x}_i^\\top \\right) (\\mathbf{X}^\\top \\mathbf{X})^{-1}.
                        \\]
                        Improved variants include:
                    </p>
                    <ul>
                        <li><strong>HC1:</strong> Multiply by \\(n/(n-p)\\) (degrees-of-freedom correction)</li>
                        <li><strong>HC2:</strong> Replace \\(e_i^2\\) with \\(e_i^2/(1-h_{ii})\\)</li>
                        <li><strong>HC3:</strong> Replace \\(e_i^2\\) with \\(e_i^2/(1-h_{ii})^2\\) (jackknife-like; recommended for small samples)</li>
                    </ul>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition: The Sandwich Estimator</div>
                    <div class="env-body"><p>
                        Under homoscedasticity, the variance of \\(\\hat{\\boldsymbol{\\beta}}\\) is \\(\\sigma^2 (\\mathbf{X}^\\top \\mathbf{X})^{-1}\\). Under heteroscedasticity, the correct formula involves the "meat" \\(\\sum_i \\sigma_i^2 \\mathbf{x}_i \\mathbf{x}_i^\\top\\) sandwiched between two "bread" matrices \\((\\mathbf{X}^\\top \\mathbf{X})^{-1}\\). The sandwich estimator replaces the unknown \\(\\sigma_i^2\\) with \\(e_i^2\\). In information-geometric terms, the standard covariance formula corresponds to the Fisher information at the true model, while the sandwich form accounts for model misspecification by using the observed score covariance rather than the expected Fisher information.
                    </p></div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 2.5 (Remedies for Heteroscedasticity)</div>
                    <div class="env-body"><p>
                        Beyond robust standard errors, common remedies include:
                    </p>
                    <ul>
                        <li><strong>Weighted Least Squares (WLS):</strong> If \\(\\operatorname{Var}(\\varepsilon_i) = \\sigma^2/w_i\\) with known weights, minimize \\(\\sum w_i(y_i - \\mathbf{x}_i^\\top \\boldsymbol{\\beta})^2\\). This is efficient but requires knowing the variance structure.</li>
                        <li><strong>Feasible GLS (FGLS):</strong> Estimate the variance function from residuals and use estimated weights. Two-stage procedure.</li>
                        <li><strong>Variance-stabilizing transformations:</strong> For Poisson-like data (variance proportional to mean), use \\(\\sqrt{y}\\); for variance proportional to mean squared, use \\(\\log(y)\\). The Box-Cox family \\(y^{(\\lambda)} = (y^\\lambda - 1)/\\lambda\\) offers a flexible framework.</li>
                        <li><strong>Generalized linear models:</strong> Model the variance through the distributional assumption (e.g., Poisson, Gamma) and the variance function. This is the subject of Chapters 4-8.</li>
                    </ul>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'In a regression of household expenditure on income with \\(n = 100\\), you plot \\(e_i^2\\) against \\(\\hat{y}_i\\) and see a clear increasing trend. You run the Breusch-Pagan auxiliary regression of \\(e_i^2\\) on \\(\\hat{y}_i\\) and obtain \\(R^2 = 0.15\\). Test for heteroscedasticity at the 1% level.',
                    hint: 'The BP statistic is \\(nR^2\\), compared to \\(\\chi^2_1\\). The 1% critical value for \\(\\chi^2_1\\) is 6.635.',
                    solution: 'The Breusch-Pagan test statistic is \\(\\text{BP} = nR^2 = 100 \\times 0.15 = 15.0\\). With \\(q = 1\\) auxiliary regressor, we compare to \\(\\chi^2_1\\). The critical value at the 1% level is 6.635. Since \\(15.0 > 6.635\\), we reject the null hypothesis of homoscedasticity at the 1% level. This is consistent with the graphical evidence of increasing variance with income. This is a very common finding in expenditure data: wealthier households have more variation in spending patterns. Appropriate remedies include using log(expenditure) as the response, WLS with weights inversely proportional to income, or simply using HC3 robust standard errors.'
                },
                {
                    question: 'Show that under homoscedasticity (\\(\\operatorname{Var}(\\varepsilon_i) = \\sigma^2\\) for all \\(i\\)), the sandwich estimator reduces to the standard OLS covariance formula \\(\\sigma^2(\\mathbf{X}^\\top \\mathbf{X})^{-1}\\).',
                    hint: 'In the meat of the sandwich, replace \\(\\sigma_i^2\\) with the common \\(\\sigma^2\\) and simplify.',
                    solution: 'Under homoscedasticity, the true covariance is \\((\\mathbf{X}^\\top\\mathbf{X})^{-1}(\\sum_{i=1}^n \\sigma_i^2 \\mathbf{x}_i \\mathbf{x}_i^\\top)(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\). With \\(\\sigma_i^2 = \\sigma^2\\) for all \\(i\\), the middle term becomes \\(\\sigma^2 \\sum_{i=1}^n \\mathbf{x}_i \\mathbf{x}_i^\\top = \\sigma^2 \\mathbf{X}^\\top \\mathbf{X}\\). Substituting: \\((\\mathbf{X}^\\top\\mathbf{X})^{-1} \\sigma^2 \\mathbf{X}^\\top\\mathbf{X} (\\mathbf{X}^\\top\\mathbf{X})^{-1} = \\sigma^2 (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\). Thus, under homoscedasticity, the sandwich estimator collapses to the standard formula, as expected. The sandwich form only differs from the standard formula when the variances are heterogeneous, which is precisely when the standard formula is incorrect.'
                },
                {
                    question: 'Why is the HC3 estimator (using \\(e_i^2/(1-h_{ii})^2\\)) preferred over HC0 (using \\(e_i^2\\)) in small samples? Provide both a statistical and intuitive justification.',
                    hint: 'Think about how leverage affects the magnitude of residuals and what happens when you estimate \\(\\sigma_i^2\\) by \\(e_i^2\\) for high-leverage points.',
                    solution: 'Statistical justification: Under the true model, \\(\\operatorname{E}[e_i^2] = \\sigma_i^2(1 - h_{ii})\\), so \\(e_i^2\\) is a biased (downward) estimator of \\(\\sigma_i^2\\), especially for high-leverage points where \\(h_{ii}\\) is large. Using \\(e_i^2/(1-h_{ii})\\) corrects the bias on average (HC2), and \\(e_i^2/(1-h_{ii})^2\\) provides a further correction that is equivalent to the jackknife variance estimator (HC3). HC3 tends to be slightly conservative (upward biased for variance estimation), which is preferable to the liberal behavior of HC0 in small samples. Intuitive justification: high-leverage points pull the fitted line toward themselves, mechanically shrinking their residuals. HC0 uses these artificially small residuals as-is, underestimating the variance contribution of those observations. HC3 inflates the residuals of high-leverage points to compensate, producing confidence intervals with better finite-sample coverage. Long (2000) and Angrist and Pischke (2009) both recommend HC2 or HC3 for applied work.'
                }
            ]
        },

        // ===== SECTION 6: Added Variable Plots and Component-Plus-Residual =====
        {
            id: 'ch02-sec06',
            title: 'Added Variable Plots and Component-Plus-Residual',
            content: `
                <h2>Added Variable Plots and Component-Plus-Residual Plots</h2>

                <p>
                    In multiple regression, examining the marginal relationship between \\(y\\) and a single predictor \\(x_j\\) can be misleading because of confounding with the other predictors. Two specialized plots address this: the <strong>added variable plot</strong> (partial regression plot) and the <strong>component-plus-residual plot</strong> (partial residual plot).
                </p>

                <div class="env-block definition">
                    <div class="env-title">Definition 2.12 (Added Variable Plot)</div>
                    <div class="env-body"><p>
                        The <strong>added variable plot</strong> (also called the <strong>partial regression plot</strong> or <strong>AV plot</strong>) for predictor \\(x_j\\) is constructed as follows:
                    </p>
                    <ol>
                        <li>Regress \\(y\\) on all predictors <em>except</em> \\(x_j\\). Obtain residuals \\(e_{y \\mid \\mathbf{x}_{-j}}\\).</li>
                        <li>Regress \\(x_j\\) on all other predictors. Obtain residuals \\(e_{x_j \\mid \\mathbf{x}_{-j}}\\).</li>
                        <li>Plot \\(e_{y \\mid \\mathbf{x}_{-j}}\\) against \\(e_{x_j \\mid \\mathbf{x}_{-j}}\\).</li>
                    </ol>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 2.6 (Frisch-Waugh-Lovell Theorem)</div>
                    <div class="env-body"><p>
                        The slope of the OLS regression of \\(e_{y \\mid \\mathbf{x}_{-j}}\\) on \\(e_{x_j \\mid \\mathbf{x}_{-j}}\\) in the added variable plot is exactly \\(\\hat{\\beta}_j\\), the coefficient of \\(x_j\\) in the full multiple regression. Moreover, the residuals from this simple regression equal the residuals from the full model.
                    </p></div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof (Frisch-Waugh-Lovell)</div>
                    <div class="env-body"><p>
                        Partition the model as \\(\\mathbf{y} = \\mathbf{X}_1 \\boldsymbol{\\beta}_1 + \\mathbf{x}_j \\beta_j + \\boldsymbol{\\varepsilon}\\), where \\(\\mathbf{X}_1\\) collects all predictors except \\(x_j\\). Let \\(\\mathbf{M}_1 = \\mathbf{I} - \\mathbf{X}_1(\\mathbf{X}_1^\\top \\mathbf{X}_1)^{-1}\\mathbf{X}_1^\\top\\) be the residual-maker for \\(\\mathbf{X}_1\\). Premultiplying the model by \\(\\mathbf{M}_1\\):
                        \\[
                            \\mathbf{M}_1 \\mathbf{y} = \\mathbf{M}_1 \\mathbf{x}_j \\beta_j + \\mathbf{M}_1 \\boldsymbol{\\varepsilon},
                        \\]
                        since \\(\\mathbf{M}_1 \\mathbf{X}_1 = \\mathbf{0}\\). The left side is \\(e_{y \\mid \\mathbf{x}_{-j}}\\) and \\(\\mathbf{M}_1 \\mathbf{x}_j = e_{x_j \\mid \\mathbf{x}_{-j}}\\). The OLS estimate of \\(\\beta_j\\) from this partialled-out equation is
                        \\[
                            \\hat{\\beta}_j = \\frac{(\\mathbf{M}_1 \\mathbf{x}_j)^\\top (\\mathbf{M}_1 \\mathbf{y})}{(\\mathbf{M}_1 \\mathbf{x}_j)^\\top (\\mathbf{M}_1 \\mathbf{x}_j)},
                        \\]
                        which can be shown to equal the \\(j\\)-th component of \\((\\mathbf{X}^\\top \\mathbf{X})^{-1}\\mathbf{X}^\\top \\mathbf{y}\\) by the partitioned inverse formula.
                    </p></div>
                    <div class="qed">&#8718;</div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 2.6 (Connection to Semiparametric Theory)</div>
                    <div class="env-body"><p>
                        The Frisch-Waugh-Lovell theorem has a deep connection to semiparametric efficiency and Neyman orthogonality. The residual \\(e_{x_j \\mid \\mathbf{x}_{-j}}\\) is the "partialled-out" version of \\(x_j\\), free of confounding by other predictors. This is precisely the structure exploited in double/debiased machine learning (DML): first regress out the confounders from both the treatment and outcome, then estimate the effect from the residualized relationship. In the language of information geometry, we are performing an m-projection onto the orthogonal complement of the nuisance tangent space, isolating the component of information relevant to \\(\\beta_j\\).
                    </p></div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 2.13 (Component-Plus-Residual Plot)</div>
                    <div class="env-body"><p>
                        The <strong>component-plus-residual plot</strong> (CPR plot, or partial residual plot) for predictor \\(x_j\\) plots
                        \\[
                            e_i + \\hat{\\beta}_j x_{ij} \\quad \\text{against} \\quad x_{ij},
                        \\]
                        where \\(e_i\\) is the residual from the full model. This plot is designed to detect nonlinearity in the relationship between \\(y\\) and \\(x_j\\), after adjusting for the other predictors.
                    </p></div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition: AV Plot vs. CPR Plot</div>
                    <div class="env-body"><p>
                        The two plots serve different diagnostic purposes:
                    </p>
                    <ul>
                        <li><strong>Added variable plot:</strong> Best for assessing the <em>marginal contribution</em> of \\(x_j\\) to the model, identifying influential observations in the partial relationship, and confirming the coefficient estimate.</li>
                        <li><strong>CPR plot:</strong> Best for detecting <em>nonlinearity</em> in the effect of \\(x_j\\). If the plot shows curvature, it suggests that \\(x_j\\) should enter the model in a nonlinear form (polynomial, spline, log-transform, etc.).</li>
                    </ul>
                    <p>
                        The CPR plot is simpler to compute (it only requires one regression), while the AV plot requires two auxiliary regressions but provides a geometrically exact representation of the partial relationship.
                    </p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 2.3 (Detecting Nonlinearity)</div>
                    <div class="env-body"><p>
                        In a model predicting house prices from square footage (\\(x_1\\)), number of bedrooms (\\(x_2\\)), and age of house (\\(x_3\\)), the CPR plot for age might show a curved pattern, suggesting that the effect of age is not constant: very new houses and very old houses (historic homes) may command premiums, while middle-aged houses depreciate. This would motivate adding a quadratic term \\(x_3^2\\) or using a spline for age.
                    </p></div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning: Limitations of CPR Plots</div>
                    <div class="env-body"><p>
                        The CPR plot is only reliable for detecting the nonlinear effect of \\(x_j\\) when \\(x_j\\) is not highly correlated with the other predictors. If \\(x_j\\) is strongly collinear with other regressors, the CPR plot can show spurious nonlinearity or miss true nonlinearity. In such cases, the added variable plot or formal specification tests (RESET, link test) are more reliable.
                    </p></div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'In a multiple regression with three predictors, you construct the added variable plot for \\(x_2\\). You observe that most points cluster tightly around the regression line, but one point lies far from the line and also far to the right on the horizontal axis. What does this indicate about that observation?',
                    hint: 'In the AV plot, the horizontal position reflects the partial leverage of the observation with respect to \\(x_2\\), and the vertical deviation reflects the partial residual.',
                    solution: 'The observation has both high partial leverage with respect to \\(x_2\\) (it has an unusual value of \\(x_2\\) relative to what would be predicted by the other predictors \\(x_1, x_3\\)) and a large partial residual (it does not conform to the partial relationship between \\(y\\) and \\(x_2\\) after adjusting for the other predictors). This means it is potentially highly influential specifically on the coefficient \\(\\hat{\\beta}_2\\). By the Frisch-Waugh-Lovell theorem, this observation may be driving the estimated slope of \\(x_2\\) in the full model. The researcher should compute DFBETAS for \\(\\beta_2\\) and report the regression both with and without this observation to assess sensitivity.'
                },
                {
                    question: 'Explain why the Frisch-Waugh-Lovell theorem implies that adding irrelevant variables to a regression does not change the coefficient of a relevant variable, provided the irrelevant variables are uncorrelated with the relevant one in the sample.',
                    hint: 'If \\(\\mathbf{X}_1^\\top \\mathbf{x}_j = \\mathbf{0}\\), what does \\(\\mathbf{M}_1 \\mathbf{x}_j\\) simplify to?',
                    solution: 'If the irrelevant variables (collected in \\(\\mathbf{X}_1\\)) are orthogonal to \\(x_j\\) in the sample (i.e., \\(\\mathbf{X}_1^\\top \\mathbf{x}_j = \\mathbf{0}\\)), then \\(\\mathbf{M}_1 \\mathbf{x}_j = (\\mathbf{I} - \\mathbf{X}_1(\\mathbf{X}_1^\\top \\mathbf{X}_1)^{-1}\\mathbf{X}_1^\\top)\\mathbf{x}_j = \\mathbf{x}_j - \\mathbf{X}_1(\\mathbf{X}_1^\\top \\mathbf{X}_1)^{-1}\\mathbf{0} = \\mathbf{x}_j\\). The partialling-out does not change \\(x_j\\) at all. The FWL coefficient becomes \\(\\hat{\\beta}_j = (\\mathbf{x}_j^\\top \\mathbf{M}_1 \\mathbf{y}) / (\\mathbf{x}_j^\\top \\mathbf{x}_j)\\). If the added regressors are truly irrelevant (zero population coefficients) and uncorrelated with \\(x_j\\), then \\(\\mathbf{M}_1 \\mathbf{y} \\approx \\mathbf{y} - \\mathbf{X}_1 \\mathbf{0} = \\mathbf{y}\\) in expectation, so the coefficient is unchanged. This is the omitted variable bias formula in reverse: bias arises only when the omitted variable is correlated with the included one.'
                }
            ]
        }
    ]
});
