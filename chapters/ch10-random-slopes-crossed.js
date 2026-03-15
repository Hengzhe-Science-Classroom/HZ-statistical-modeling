// === Chapter 10: Random Slopes & Crossed Effects ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch10',
    number: 10,
    title: 'Random Slopes & Crossed Effects',
    subtitle: 'Flexible Mixed Effects Structures',
    sections: [
        // ============================================================
        // Section 1: The Random Slopes Model
        // ============================================================
        {
            id: 'ch10-sec01',
            title: 'The Random Slopes Model',
            content: `
                <h2>The Random Slopes Model</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Chapter Roadmap</div>
                    <div class="env-body">
                        <p>Chapter 9 introduced the random intercept model, where each group receives its own baseline shift but shares a common slope. In many applications this is too restrictive: the effect of a predictor may genuinely vary across groups. A tutoring program might boost test scores more in some schools than others; a drug might lower blood pressure more rapidly in some clinics than others.</p>
                        <p>This chapter extends the mixed model framework to <strong>random slopes</strong>, allowing both the intercept and the regression coefficient to vary by group. We then move beyond purely nested designs to <strong>crossed random effects</strong>, where observations belong simultaneously to two or more non-hierarchical grouping factors. Together, these tools let us model the rich dependency structures found in real longitudinal and multilevel data.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 10.1 (Random Slopes Model)</div>
                    <div class="env-body">
                        <p>Consider \\(n_i\\) observations nested within \\(J\\) groups. The random intercept and slope model for a single predictor \\(x_{ij}\\) is</p>
                        \\[
                            y_{ij} = (\\beta_0 + b_{0i}) + (\\beta_1 + b_{1i}) x_{ij} + \\varepsilon_{ij}, \\quad i = 1,\\ldots,J, \\quad j = 1,\\ldots,n_i,
                        \\]
                        <p>where</p>
                        <ul>
                            <li>\\(\\beta_0, \\beta_1\\) are the <strong>fixed effects</strong> (population-average intercept and slope),</li>
                            <li>\\(\\mathbf{b}_i = (b_{0i}, b_{1i})^\\top\\) are the <strong>random effects</strong> for group \\(i\\), assumed</li>
                        </ul>
                        \\[
                            \\mathbf{b}_i \\sim N\\!\\left(\\mathbf{0},\\, \\boldsymbol{D}\\right), \\quad \\boldsymbol{D} = \\begin{pmatrix} d_{00} & d_{01} \\\\ d_{01} & d_{11} \\end{pmatrix},
                        \\]
                        <ul>
                            <li>\\(\\varepsilon_{ij} \\sim N(0, \\sigma^2)\\) independently of the random effects.</li>
                        </ul>
                        <p>Here \\(d_{00} = \\operatorname{Var}(b_{0i})\\), \\(d_{11} = \\operatorname{Var}(b_{1i})\\), and \\(d_{01} = \\operatorname{Cov}(b_{0i}, b_{1i})\\).</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition</div>
                    <div class="env-body">
                        <p>Think of each group as having its own regression line. The random intercept model forces all lines to be parallel (same slope, different intercepts). The random slopes model allows each group's line to have a different slope as well. The population-average line \\(\\beta_0 + \\beta_1 x\\) represents the "typical" group, while individual groups fan out around it. The covariance matrix \\(\\boldsymbol{D}\\) captures how much the lines vary and whether groups with higher intercepts tend to have steeper or shallower slopes.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 10.2 (Matrix Formulation)</div>
                    <div class="env-body">
                        <p>In matrix notation for group \\(i\\):</p>
                        \\[
                            \\mathbf{y}_i = \\mathbf{X}_i \\boldsymbol{\\beta} + \\mathbf{Z}_i \\mathbf{b}_i + \\boldsymbol{\\varepsilon}_i,
                        \\]
                        <p>where \\(\\mathbf{X}_i\\) is the \\(n_i \\times 2\\) fixed-effects design matrix with rows \\((1, x_{ij})\\), \\(\\mathbf{Z}_i\\) is the \\(n_i \\times 2\\) random-effects design matrix (often identical to \\(\\mathbf{X}_i\\) for random intercept and slope), \\(\\boldsymbol{\\beta} = (\\beta_0, \\beta_1)^\\top\\), and \\(\\mathbf{b}_i \\sim N(\\mathbf{0}, \\boldsymbol{D})\\).</p>
                        <p>The marginal distribution of \\(\\mathbf{y}_i\\) is</p>
                        \\[
                            \\mathbf{y}_i \\sim N\\!\\left(\\mathbf{X}_i \\boldsymbol{\\beta},\\; \\mathbf{Z}_i \\boldsymbol{D} \\mathbf{Z}_i^\\top + \\sigma^2 \\mathbf{I}_{n_i}\\right).
                        \\]
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 10.1 (Growth Curves in Education)</div>
                    <div class="env-body">
                        <p>Suppose we measure reading scores for students in \\(J = 40\\) schools at grades 1, 3, and 5 (coded as \\(x = 0, 2, 4\\)). A random slopes model lets each school have its own growth trajectory:</p>
                        \\[
                            \\text{score}_{ij} = (\\beta_0 + b_{0i}) + (\\beta_1 + b_{1i}) \\cdot \\text{grade}_{ij} + \\varepsilon_{ij}.
                        \\]
                        <p>If \\(\\hat{d}_{11} = 2.4\\), the estimated standard deviation of school-specific growth rates is \\(\\sqrt{2.4} \\approx 1.55\\) points per grade, meaning some schools see much faster reading growth than others.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="ch10-spaghetti-random-slopes"></div>

                <div class="env-block remark">
                    <div class="env-title">Remark 10.1 (Degrees of Freedom)</div>
                    <div class="env-body">
                        <p>Moving from a random intercept model (1 variance component) to a random slopes model adds two parameters: \\(d_{11}\\) (the slope variance) and \\(d_{01}\\) (the intercept-slope covariance). This is a modest cost but requires sufficient data at the group level. As a rule of thumb, you need at least 2 observations per group to estimate a random slope, and reliable estimation typically requires many groups (say \\(J \\geq 20\\)).</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch10-spaghetti-random-slopes',
                    title: 'Spaghetti Plot: Random Intercepts and Slopes',
                    description: 'Each colored line represents one group. Adjust the variance components to see how the group-specific lines fan out around the population-average line (white dashed). The intercept-slope correlation controls whether higher intercepts are associated with steeper or shallower slopes.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 50,
                            originX: 70, originY: 340
                        });

                        var nGroups = 12;
                        var nObs = 5;
                        var beta0 = 1.0;
                        var beta1 = 0.8;
                        var sigmaEps = 0.3;

                        var params = { d00: 1.0, d11: 0.3, corr: 0.0 };

                        // Seed-based random for reproducibility
                        function seededRandom(seed) {
                            var x = Math.sin(seed) * 10000;
                            return x - Math.floor(x);
                        }

                        function seededNormal(seed) {
                            var u1 = seededRandom(seed);
                            var u2 = seededRandom(seed + 0.5);
                            if (u1 < 1e-10) u1 = 1e-10;
                            return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                        }

                        var groupColors = [
                            viz.colors.blue, viz.colors.teal, viz.colors.orange,
                            viz.colors.green, viz.colors.purple, viz.colors.red,
                            viz.colors.yellow, viz.colors.pink, '#7eb0d5',
                            '#fd7f6f', '#b2e061', '#bd7ebe'
                        ];

                        function draw() {
                            viz.clear();

                            // Draw light grid
                            var ctx = viz.ctx;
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
                            ctx.beginPath(); ctx.moveTo(70, 340); ctx.lineTo(viz.width - 10, 340); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(70, 340); ctx.lineTo(70, 10); ctx.stroke();
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tx = 0; tx <= 8; tx += 2) {
                                var sxl = viz.toScreen(tx, 0)[0];
                                ctx.fillText(tx.toString(), sxl, 344);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var ty = 0; ty <= 6; ty += 2) {
                                var syl = viz.toScreen(0, ty)[1];
                                ctx.fillText(ty.toString(), 64, syl);
                            }
                            viz.screenText('x (time)', viz.width / 2, 380, viz.colors.text, 12, 'center', 'middle');
                            ctx.save();
                            ctx.translate(18, viz.height / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('y (response)', 0, 0);
                            ctx.restore();

                            // Compute Cholesky of D
                            var sd0 = Math.sqrt(params.d00);
                            var sd1 = Math.sqrt(params.d11);
                            var rho = params.corr;
                            // L = [[sd0, 0], [rho*sd1, sd1*sqrt(1-rho^2)]]
                            var L00 = sd0;
                            var L10 = rho * sd1;
                            var L11 = sd1 * Math.sqrt(Math.max(0, 1 - rho * rho));

                            // Draw group lines and points
                            for (var g = 0; g < nGroups; g++) {
                                var z0 = seededNormal(g * 7 + 1);
                                var z1 = seededNormal(g * 7 + 3);
                                var b0 = L00 * z0;
                                var b1 = L10 * z0 + L11 * z1;

                                var intcpt = beta0 + b0;
                                var slope = beta1 + b1;
                                var col = groupColors[g % groupColors.length];

                                // Draw line
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 1.5;
                                ctx.globalAlpha = 0.7;
                                ctx.beginPath();
                                var p0 = viz.toScreen(0, intcpt);
                                var p1 = viz.toScreen(8, intcpt + slope * 8);
                                ctx.moveTo(p0[0], p0[1]);
                                ctx.lineTo(p1[0], p1[1]);
                                ctx.stroke();

                                // Draw data points
                                for (var j = 0; j < nObs; j++) {
                                    var xv = j * 2;
                                    var eps = seededNormal(g * 100 + j * 13 + 5) * sigmaEps;
                                    var yv = intcpt + slope * xv + eps;
                                    var sp = viz.toScreen(xv, yv);
                                    ctx.fillStyle = col;
                                    ctx.beginPath();
                                    ctx.arc(sp[0], sp[1], 3, 0, Math.PI * 2);
                                    ctx.fill();
                                }
                                ctx.globalAlpha = 1.0;
                            }

                            // Population-average line (dashed white)
                            ctx.setLineDash([6, 4]);
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var pa0 = viz.toScreen(0, beta0);
                            var pa1 = viz.toScreen(8, beta0 + beta1 * 8);
                            ctx.moveTo(pa0[0], pa0[1]);
                            ctx.lineTo(pa1[0], pa1[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Legend
                            viz.screenText('--- Population average', viz.width - 10, 20, viz.colors.white, 11, 'right', 'top');
                            viz.screenText('Colored = group-specific lines', viz.width - 10, 36, viz.colors.text, 10, 'right', 'top');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Intercept Var (d00)', 0, 3, params.d00, 0.1, function(v) {
                            params.d00 = v; draw();
                        });
                        VizEngine.createSlider(controls, 'Slope Var (d11)', 0, 1.5, params.d11, 0.05, function(v) {
                            params.d11 = v; draw();
                        });
                        VizEngine.createSlider(controls, 'Correlation', -0.95, 0.95, params.corr, 0.05, function(v) {
                            params.corr = v; draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Consider the random slopes model \\(y_{ij} = (\\beta_0 + b_{0i}) + (\\beta_1 + b_{1i})x_{ij} + \\varepsilon_{ij}\\). Show that the marginal variance of \\(y_{ij}\\) (integrating over the random effects) is \\(d_{00} + 2 d_{01} x_{ij} + d_{11} x_{ij}^2 + \\sigma^2\\).',
                    hint: 'Write \\(y_{ij} = \\beta_0 + \\beta_1 x_{ij} + b_{0i} + b_{1i} x_{ij} + \\varepsilon_{ij}\\) and compute the variance of the random part.',
                    solution: 'The random part of \\(y_{ij}\\) is \\(b_{0i} + b_{1i} x_{ij} + \\varepsilon_{ij}\\). Since \\(\\varepsilon_{ij}\\) is independent of \\(\\mathbf{b}_i\\):<br><br>\\[\\operatorname{Var}(y_{ij}) = \\operatorname{Var}(b_{0i} + b_{1i} x_{ij}) + \\operatorname{Var}(\\varepsilon_{ij}).\\]<br>Expanding the first term:<br>\\[\\operatorname{Var}(b_{0i} + b_{1i} x_{ij}) = \\operatorname{Var}(b_{0i}) + 2x_{ij}\\operatorname{Cov}(b_{0i}, b_{1i}) + x_{ij}^2 \\operatorname{Var}(b_{1i}) = d_{00} + 2d_{01} x_{ij} + d_{11} x_{ij}^2.\\]<br>Adding \\(\\operatorname{Var}(\\varepsilon_{ij}) = \\sigma^2\\) gives the result. Note that the marginal variance depends on \\(x_{ij}\\), so observations at different covariate values have different variances, which is a key feature of the random slopes model.'
                },
                {
                    question: 'In a study of 30 classrooms, students are tested at times \\(t = 0, 1, 2, 3\\). A random intercept model gives \\(\\hat{\\sigma}^2_{b_0} = 4.2\\) and \\(\\hat{\\sigma}^2 = 3.1\\). A random slopes model gives \\(\\hat{d}_{00} = 3.8\\), \\(\\hat{d}_{11} = 0.6\\), \\(\\hat{d}_{01} = -0.5\\), \\(\\hat{\\sigma}^2 = 2.4\\). (a) What is the marginal variance of an observation at \\(t = 3\\) under each model? (b) Interpret the negative covariance \\(\\hat{d}_{01} = -0.5\\).',
                    hint: 'For the random intercept model, marginal variance is \\(\\sigma^2_{b_0} + \\sigma^2\\). For the random slopes model, use the formula from Exercise 1.',
                    solution: '(a) <strong>Random intercept model:</strong> The marginal variance is \\(\\sigma^2_{b_0} + \\sigma^2 = 4.2 + 3.1 = 7.3\\), the same at every time point.<br><br><strong>Random slopes model at \\(t = 3\\):</strong><br>\\[d_{00} + 2 d_{01}(3) + d_{11}(3)^2 + \\sigma^2 = 3.8 + 2(-0.5)(3) + 0.6(9) + 2.4 = 3.8 - 3.0 + 5.4 + 2.4 = 8.6.\\]<br>(b) The negative covariance \\(\\hat{d}_{01} = -0.5\\) means that classrooms with higher initial scores (larger \\(b_{0i}\\)) tend to have slower growth rates (smaller \\(b_{1i}\\)). This is a "fan-in" pattern: classrooms that start high grow more slowly, while classrooms that start low grow more quickly, suggesting a convergence over time.'
                }
            ]
        },

        // ============================================================
        // Section 2: Variance-Covariance of Random Effects
        // ============================================================
        {
            id: 'ch10-sec02',
            title: 'Variance-Covariance of Random Effects',
            content: `
                <h2>Variance-Covariance of Random Effects</h2>

                <p>The random effects covariance matrix \\(\\boldsymbol{D}\\) is the key structural parameter in a random slopes model. Its entries determine how much group-level variability exists and how the random intercept and slope relate to each other.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 10.3 (Variance-Covariance Decomposition)</div>
                    <div class="env-body">
                        <p>For a model with \\(q\\) random effects per group, \\(\\mathbf{b}_i \\sim N(\\mathbf{0}, \\boldsymbol{D})\\), the \\(q \\times q\\) matrix \\(\\boldsymbol{D}\\) can be decomposed as</p>
                        \\[
                            \\boldsymbol{D} = \\boldsymbol{\\Lambda} \\boldsymbol{\\Sigma} \\boldsymbol{\\Lambda},
                        \\]
                        <p>where \\(\\boldsymbol{\\Lambda} = \\operatorname{diag}(\\sigma_{b_0}, \\sigma_{b_1}, \\ldots)\\) contains the standard deviations and \\(\\boldsymbol{\\Sigma}\\) is the correlation matrix. Equivalently, \\(\\boldsymbol{D}\\) admits a Cholesky factorization \\(\\boldsymbol{D} = \\mathbf{L}\\mathbf{L}^\\top\\), which is often used for parameterization in optimization because it automatically ensures positive semidefiniteness.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 10.1 (Marginal Covariance Structure)</div>
                    <div class="env-body">
                        <p>Under the random slopes model, the marginal covariance between two observations \\(y_{ij}\\) and \\(y_{ij'}\\) from the same group \\(i\\) is</p>
                        \\[
                            \\operatorname{Cov}(y_{ij}, y_{ij'}) = d_{00} + d_{01}(x_{ij} + x_{ij'}) + d_{11} x_{ij} x_{ij'} + \\sigma^2 \\mathbf{1}(j = j').
                        \\]
                        <p>In particular, the within-group correlation between observations at \\(x_{ij}\\) and \\(x_{ij'}\\) is not constant; it depends on the covariate values. This is fundamentally different from the compound symmetry structure induced by a random intercept alone.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Write \\(y_{ij} = \\mu_{ij} + b_{0i} + b_{1i} x_{ij} + \\varepsilon_{ij}\\) where \\(\\mu_{ij} = \\beta_0 + \\beta_1 x_{ij}\\). For \\(j \\neq j'\\), since \\(\\varepsilon_{ij}\\) and \\(\\varepsilon_{ij'}\\) are independent:</p>
                        \\[
                            \\operatorname{Cov}(y_{ij}, y_{ij'}) = \\operatorname{Cov}(b_{0i} + b_{1i} x_{ij},\\, b_{0i} + b_{1i} x_{ij'}).
                        \\]
                        <p>Expanding:</p>
                        \\[
                            = \\operatorname{Var}(b_{0i}) + \\operatorname{Cov}(b_{0i}, b_{1i})(x_{ij} + x_{ij'}) + \\operatorname{Var}(b_{1i}) x_{ij} x_{ij'} = d_{00} + d_{01}(x_{ij} + x_{ij'}) + d_{11} x_{ij} x_{ij'}.
                        \\]
                        <p>When \\(j = j'\\), we add \\(\\operatorname{Var}(\\varepsilon_{ij}) = \\sigma^2\\).</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 10.2 (Positive Definiteness Constraints)</div>
                    <div class="env-body">
                        <p>The matrix \\(\\boldsymbol{D}\\) must be positive semidefinite. For the \\(2 \\times 2\\) case, this requires \\(d_{00} \\geq 0\\), \\(d_{11} \\geq 0\\), and \\(d_{00} d_{11} - d_{01}^2 \\geq 0\\), i.e., the correlation \\(\\rho = d_{01}/\\sqrt{d_{00} d_{11}}\\) must satisfy \\(|\\rho| \\leq 1\\). If the optimizer converges to a boundary (e.g., \\(d_{11} = 0\\)), this suggests the random slope may not be needed.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 10.2 (Interpreting the Correlation)</div>
                    <div class="env-body">
                        <p>Suppose in a longitudinal medical trial we fit a random slopes model for blood pressure over time (months). The estimates are:</p>
                        \\[
                            \\hat{\\boldsymbol{D}} = \\begin{pmatrix} 25.0 & -3.5 \\\\ -3.5 & 1.2 \\end{pmatrix}.
                        \\]
                        <p>The correlation is \\(\\hat{\\rho} = -3.5 / \\sqrt{25.0 \\times 1.2} = -3.5/5.48 \\approx -0.64\\). This strong negative correlation indicates that patients who start with higher blood pressure tend to show a faster decrease over time, consistent with regression toward the mean or a treatment that is more effective for those with higher baseline values.</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning: Centering Matters</div>
                    <div class="env-body">
                        <p>The interpretation of \\(d_{00}\\) and \\(d_{01}\\) depends on the scaling of \\(x\\). If \\(x\\) represents time and is coded as \\(0, 1, 2, \\ldots\\), then \\(d_{00}\\) is the variance of intercepts at \\(x = 0\\). Centering \\(x\\) at its mean changes the interpretation of \\(d_{00}\\) (now at the average time) and can substantially affect the estimated correlation \\(\\rho\\). Always consider whether centering the predictor makes the intercept interpretable.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'In a random slopes model, suppose \\(\\boldsymbol{D} = \\begin{pmatrix} 4.0 & 1.0 \\\\ 1.0 & 0.5 \\end{pmatrix}\\) and \\(\\sigma^2 = 2.0\\). (a) Write the \\(3 \\times 3\\) marginal covariance matrix \\(\\operatorname{Var}(\\mathbf{y}_i)\\) for a group observed at \\(x = 0, 1, 2\\). (b) Verify that this matrix is positive definite.',
                    hint: 'Use \\(\\operatorname{Cov}(y_{ij}, y_{ij\'}) = d_{00} + d_{01}(x_{ij} + x_{ij\'}) + d_{11} x_{ij} x_{ij\'} + \\sigma^2 \\mathbf{1}(j = j\')\\) to fill in each entry.',
                    solution: '(a) Denote the observations at \\(x = 0, 1, 2\\). The marginal covariance \\(\\mathbf{V}_i = \\mathbf{Z}_i \\boldsymbol{D} \\mathbf{Z}_i^\\top + \\sigma^2 \\mathbf{I}\\). We compute each entry:<br><br>\\(V_{11}\\) (x=0,x=0): \\(4 + 0 + 0 + 2 = 6.0\\)<br>\\(V_{22}\\) (x=1,x=1): \\(4 + 2(1) + 0.5(1) + 2 = 8.5\\)<br>\\(V_{33}\\) (x=2,x=2): \\(4 + 4(1) + 0.5(4) + 2 = 12.0\\)<br>\\(V_{12}\\) (x=0,x=1): \\(4 + 1(0+1) + 0.5(0)(1) = 5.0\\)<br>\\(V_{13}\\) (x=0,x=2): \\(4 + 1(0+2) + 0.5(0)(2) = 6.0\\)<br>\\(V_{23}\\) (x=1,x=2): \\(4 + 1(1+2) + 0.5(1)(2) = 8.0\\)<br><br>\\[\\mathbf{V}_i = \\begin{pmatrix} 6.0 & 5.0 & 6.0 \\\\ 5.0 & 8.5 & 8.0 \\\\ 6.0 & 8.0 & 12.0 \\end{pmatrix}.\\]<br>(b) To check positive definiteness, verify all leading minors are positive: \\(6 > 0\\); \\(6(8.5) - 5^2 = 51 - 25 = 26 > 0\\); determinant \\(= 6(8.5 \\cdot 12 - 64) - 5(5 \\cdot 12 - 48) + 6(40 - 51) = 6(38) - 5(12) + 6(-11) = 228 - 60 - 66 = 102 > 0\\). All positive, so the matrix is positive definite.'
                },
                {
                    question: 'Show that the random intercept model is a special case of the random slopes model where \\(d_{11} = 0\\) and \\(d_{01} = 0\\). What does the marginal covariance structure simplify to?',
                    hint: 'Set \\(d_{11} = 0\\) and \\(d_{01} = 0\\) in the general formula and recognize the resulting pattern.',
                    solution: 'When \\(d_{11} = 0\\) and \\(d_{01} = 0\\), the covariance matrix \\(\\boldsymbol{D}\\) reduces to \\(\\begin{pmatrix} d_{00} & 0 \\\\ 0 & 0 \\end{pmatrix}\\), so \\(b_{1i} = 0\\) almost surely. The model becomes \\(y_{ij} = (\\beta_0 + b_{0i}) + \\beta_1 x_{ij} + \\varepsilon_{ij}\\), which is the random intercept model.<br><br>The marginal covariance simplifies to:<br>\\[\\operatorname{Cov}(y_{ij}, y_{ij\'}) = d_{00} + \\sigma^2 \\mathbf{1}(j = j\').\\]<br>This is compound symmetry: all pairs of observations within the same group have the same covariance \\(d_{00}\\), regardless of their covariate values. The intraclass correlation is \\(\\rho_{\\text{ICC}} = d_{00}/(d_{00} + \\sigma^2)\\), constant across all pairs.'
                }
            ]
        },

        // ============================================================
        // Section 3: Crossed vs Nested Random Effects
        // ============================================================
        {
            id: 'ch10-sec03',
            title: 'Crossed vs Nested Random Effects',
            content: `
                <h2>Crossed vs Nested Random Effects</h2>

                <p>So far we have considered models where observations are nested within a single grouping factor (e.g., students within schools). In many real designs, observations are classified by two or more factors that do not form a hierarchy. This leads to <strong>crossed random effects</strong>.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 10.4 (Nested vs Crossed Factors)</div>
                    <div class="env-body">
                        <p>Two grouping factors \\(A\\) and \\(B\\) are:</p>
                        <ul>
                            <li><strong>Nested:</strong> Factor \\(B\\) is nested within \\(A\\) if each level of \\(B\\) appears within only one level of \\(A\\). Example: students nested within schools (student 1 in school A is a different individual from student 1 in school B).</li>
                            <li><strong>Crossed:</strong> Factors \\(A\\) and \\(B\\) are crossed if levels of \\(B\\) can appear with multiple levels of \\(A\\) and vice versa. Example: students crossed with test items (each student answers multiple items, and each item is answered by multiple students).</li>
                        </ul>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="ch10-crossed-nested-diagram"></div>

                <div class="env-block definition">
                    <div class="env-title">Definition 10.5 (Crossed Random Effects Model)</div>
                    <div class="env-body">
                        <p>For an observation \\(y_{ij}\\) classified by factor \\(A\\) (level \\(i\\)) and factor \\(B\\) (level \\(j\\)), a crossed random effects model is</p>
                        \\[
                            y_{ij} = \\mathbf{x}_{ij}^\\top \\boldsymbol{\\beta} + a_i + b_j + \\varepsilon_{ij},
                        \\]
                        <p>where \\(a_i \\sim N(0, \\sigma^2_a)\\) are random effects for factor \\(A\\), \\(b_j \\sim N(0, \\sigma^2_b)\\) are random effects for factor \\(B\\), and all random effects and errors are mutually independent. The key structural feature is that \\(a_i\\) and \\(b_j\\) contribute additively; there is no nesting constraint.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 10.3 (Students Crossed with Items)</div>
                    <div class="env-body">
                        <p>In educational testing, 500 students each answer 20 test items. The response \\(y_{ij}\\) (correct/incorrect, or a score) for student \\(i\\) on item \\(j\\) can be modeled as:</p>
                        \\[
                            y_{ij} = \\beta_0 + a_i + b_j + \\varepsilon_{ij},
                        \\]
                        <p>where \\(a_i\\) captures student ability and \\(b_j\\) captures item difficulty. This is a crossed design because every student sees every item. In contrast, if students were divided into groups that each received different subsets of items with no overlap, the items would be nested within groups.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 10.1 (Variance Decomposition for Crossed Effects)</div>
                    <div class="env-body">
                        <p>Under the crossed random effects model with only random intercepts for both factors:</p>
                        \\[
                            \\operatorname{Var}(y_{ij}) = \\sigma^2_a + \\sigma^2_b + \\sigma^2.
                        \\]
                        <p>The intraclass correlation with respect to factor \\(A\\) (holding \\(B\\) fixed) is \\(\\rho_A = \\sigma^2_a / (\\sigma^2_a + \\sigma^2)\\), and similarly for factor \\(B\\). The total ICC attributable to either grouping factor is \\((\\sigma^2_a + \\sigma^2_b)/(\\sigma^2_a + \\sigma^2_b + \\sigma^2)\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 10.4 (Raters Crossed with Subjects)</div>
                    <div class="env-body">
                        <p>In a reliability study, 10 raters each evaluate 50 essay submissions. The scores can be decomposed into a rater effect (some raters are systematically stricter) and a subject effect (some essays are genuinely better). A crossed model is appropriate because every rater scores every essay:</p>
                        \\[
                            \\text{score}_{ij} = \\beta_0 + r_i + s_j + \\varepsilon_{ij}, \\quad r_i \\sim N(0, \\sigma^2_r), \\quad s_j \\sim N(0, \\sigma^2_s).
                        \\]
                        <p>If \\(\\hat{\\sigma}^2_r = 2.1\\), \\(\\hat{\\sigma}^2_s = 15.3\\), \\(\\hat{\\sigma}^2 = 4.6\\), then raters account for \\(2.1/22.0 \\approx 9.5\\%\\) of total variance, subjects for \\(15.3/22.0 \\approx 69.5\\%\\), and residual noise for \\(21\\%\\).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 10.3 (Partially Crossed Designs)</div>
                    <div class="env-body">
                        <p>In practice, designs are often <strong>partially crossed</strong>: not every combination of factor levels is observed, but the factors are not fully nested either. For example, in a multi-site clinical trial, not all investigators work at all sites, but some investigators work at multiple sites. Modern software handles partial crossing seamlessly; the distinction between crossed and nested is encoded in the random effects design matrix \\(\\mathbf{Z}\\) rather than requiring special syntax.</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning: Computational Cost</div>
                    <div class="env-body">
                        <p>Crossed random effects produce a random effects design matrix \\(\\mathbf{Z}\\) that is not block-diagonal, making the marginal covariance matrix \\(\\mathbf{V}\\) more complex. If both factors have many levels (e.g., 10,000 students crossed with 500 items), the total random effects vector has length 10,500, and the corresponding \\(\\mathbf{Z}\\) matrix is very large. Efficient algorithms exploit sparsity in \\(\\mathbf{Z}\\), which is why packages like lme4 use sparse matrix techniques internally.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch10-crossed-nested-diagram',
                    title: 'Crossed vs Nested Random Effects Structure',
                    description: 'Left panel shows a nested design (levels of Factor B are unique within each level of Factor A). Right panel shows a crossed design (levels of both factors co-occur). Click "Toggle" to switch between the two structures.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 380, scale: 40,
                            originX: 0, originY: 0
                        });

                        var showCrossed = false;

                        function drawNested(ctx) {
                            // Title
                            viz.screenText('Nested Design', 140, 25, viz.colors.orange, 15, 'center', 'top');

                            // Factor A boxes
                            var aColors = [viz.colors.blue, viz.colors.teal, viz.colors.purple];
                            var aLabels = ['School A', 'School B', 'School C'];
                            var aX = [40, 140, 240];

                            for (var a = 0; a < 3; a++) {
                                ctx.fillStyle = aColors[a] + '44';
                                ctx.strokeStyle = aColors[a];
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.roundRect(aX[a] - 35, 55, 70, 32, 6);
                                ctx.fill(); ctx.stroke();
                                viz.screenText(aLabels[a], aX[a], 71, aColors[a], 11, 'center', 'middle');
                            }

                            // Factor B (students nested within schools)
                            var bLabels = [['S1', 'S2'], ['S3', 'S4'], ['S5', 'S6']];
                            for (var a2 = 0; a2 < 3; a2++) {
                                for (var b = 0; b < 2; b++) {
                                    var bx = aX[a2] - 20 + b * 40;
                                    var by = 130;
                                    ctx.fillStyle = viz.colors.green + '44';
                                    ctx.strokeStyle = viz.colors.green;
                                    ctx.lineWidth = 1.5;
                                    ctx.beginPath();
                                    ctx.roundRect(bx - 18, by - 14, 36, 28, 5);
                                    ctx.fill(); ctx.stroke();
                                    viz.screenText(bLabels[a2][b], bx, by, viz.colors.green, 10, 'center', 'middle');

                                    // Arrow from A to B
                                    ctx.strokeStyle = viz.colors.text;
                                    ctx.lineWidth = 1;
                                    ctx.beginPath();
                                    ctx.moveTo(aX[a2], 87);
                                    ctx.lineTo(bx, by - 14);
                                    ctx.stroke();
                                }
                            }

                            // Observations
                            for (var a3 = 0; a3 < 3; a3++) {
                                for (var b2 = 0; b2 < 2; b2++) {
                                    var ox = aX[a3] - 20 + b2 * 40;
                                    for (var k = 0; k < 2; k++) {
                                        var oy = 185 + k * 25;
                                        ctx.fillStyle = viz.colors.text;
                                        ctx.beginPath();
                                        ctx.arc(ox, oy, 4, 0, Math.PI * 2);
                                        ctx.fill();
                                        ctx.strokeStyle = viz.colors.text + '66';
                                        ctx.lineWidth = 0.8;
                                        ctx.beginPath();
                                        ctx.moveTo(ox, 144);
                                        ctx.lineTo(ox, oy - 4);
                                        ctx.stroke();
                                    }
                                }
                            }

                            viz.screenText('Each student belongs to exactly one school', 140, 240, viz.colors.text, 10, 'center', 'top');
                        }

                        function drawCrossed(ctx) {
                            // Title
                            viz.screenText('Crossed Design', 140, 25, viz.colors.orange, 15, 'center', 'top');

                            // Factor A (Students)
                            var sColors = viz.colors.blue;
                            var sLabels = ['Stud 1', 'Stud 2', 'Stud 3'];
                            var sX = [50, 140, 230];

                            for (var s = 0; s < 3; s++) {
                                ctx.fillStyle = sColors + '44';
                                ctx.strokeStyle = sColors;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.roundRect(sX[s] - 32, 55, 64, 28, 6);
                                ctx.fill(); ctx.stroke();
                                viz.screenText(sLabels[s], sX[s], 69, sColors, 10, 'center', 'middle');
                            }

                            // Factor B (Items)
                            var iColors = viz.colors.green;
                            var iLabels = ['Item A', 'Item B', 'Item C'];
                            var iX = [50, 140, 230];

                            for (var i = 0; i < 3; i++) {
                                ctx.fillStyle = iColors + '44';
                                ctx.strokeStyle = iColors;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.roundRect(iX[i] - 32, 155, 64, 28, 6);
                                ctx.fill(); ctx.stroke();
                                viz.screenText(iLabels[i], iX[i], 169, iColors, 10, 'center', 'middle');
                            }

                            // Crossing lines: every student sees every item
                            ctx.strokeStyle = viz.colors.text + '55';
                            ctx.lineWidth = 1;
                            for (var si = 0; si < 3; si++) {
                                for (var ii = 0; ii < 3; ii++) {
                                    ctx.beginPath();
                                    ctx.moveTo(sX[si], 83);
                                    ctx.lineTo(iX[ii], 155);
                                    ctx.stroke();
                                }
                            }

                            // Observations at intersections
                            for (var si2 = 0; si2 < 3; si2++) {
                                for (var ii2 = 0; ii2 < 3; ii2++) {
                                    var midx = (sX[si2] + iX[ii2]) / 2;
                                    var midy = 119;
                                    ctx.fillStyle = viz.colors.yellow;
                                    ctx.beginPath();
                                    ctx.arc(midx, midy, 3, 0, Math.PI * 2);
                                    ctx.fill();
                                }
                            }

                            viz.screenText('Every student responds to every item', 140, 205, viz.colors.text, 10, 'center', 'top');
                            viz.screenText('Students (Factor A)', 140, 44, viz.colors.blue, 10, 'center', 'top');
                            viz.screenText('Items (Factor B)', 140, 190, viz.colors.green, 10, 'center', 'top');
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Dividing line
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.moveTo(280, 10);
                            ctx.lineTo(280, 370);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Left panel
                            ctx.save();
                            drawNested(ctx);
                            ctx.restore();

                            // Right panel
                            ctx.save();
                            ctx.translate(280, 0);
                            drawCrossed(ctx);
                            ctx.restore();

                            // Labels at bottom
                            viz.screenText('Factor B levels are UNIQUE within each A', 140, 268, viz.colors.red, 10, 'center', 'top');
                            viz.screenText('Factor B levels REPEAT across A levels', 420, 220, viz.colors.teal, 10, 'center', 'top');
                        }

                        draw();

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'In a psycholinguistics experiment, 40 participants each read 80 sentences and provide a reaction time. Are participants and sentences crossed or nested? Justify your answer and write the appropriate mixed model.',
                    hint: 'Ask: does each participant see the same set of sentences?',
                    solution: 'Participants and sentences are <strong>crossed</strong>, because every participant reads every sentence (each level of the "participant" factor co-occurs with every level of the "sentence" factor). The appropriate model is:<br><br>\\[\\text{RT}_{ij} = \\beta_0 + \\beta_1 x_{ij} + a_i + b_j + \\varepsilon_{ij},\\]<br>where \\(a_i \\sim N(0, \\sigma^2_a)\\) is the random effect for participant \\(i\\), \\(b_j \\sim N(0, \\sigma^2_b)\\) is the random effect for sentence \\(j\\), \\(x_{ij}\\) represents sentence-level predictors (e.g., word frequency), and \\(\\varepsilon_{ij} \\sim N(0, \\sigma^2)\\). In R/lme4 syntax: <code>lmer(RT ~ x + (1|participant) + (1|sentence))</code>.'
                },
                {
                    question: 'A hospital study has 5 hospitals, each with its own set of 10 unique doctors (no doctor works at multiple hospitals), and each doctor treats 20 patients. Are hospitals and doctors crossed or nested? Write the variance decomposition.',
                    hint: 'Consider whether the same doctor appears at multiple hospitals.',
                    solution: 'Doctors are <strong>nested</strong> within hospitals, because each doctor works at exactly one hospital. The three-level model is:<br><br>\\[y_{ijk} = \\beta_0 + h_i + d_{j(i)} + \\varepsilon_{ijk},\\]<br>where \\(h_i \\sim N(0, \\sigma^2_h)\\) is the hospital effect, \\(d_{j(i)} \\sim N(0, \\sigma^2_d)\\) is the doctor-within-hospital effect, and \\(\\varepsilon_{ijk} \\sim N(0, \\sigma^2)\\). The notation \\(j(i)\\) emphasizes nesting. The total variance is:<br>\\[\\operatorname{Var}(y_{ijk}) = \\sigma^2_h + \\sigma^2_d + \\sigma^2.\\]<br>The ICC at the hospital level is \\(\\sigma^2_h/(\\sigma^2_h + \\sigma^2_d + \\sigma^2)\\), while the ICC at the doctor level (within a hospital) is \\((\\sigma^2_h + \\sigma^2_d)/(\\sigma^2_h + \\sigma^2_d + \\sigma^2)\\).'
                },
                {
                    question: 'In a crossed random effects model \\(y_{ij} = \\beta_0 + a_i + b_j + \\varepsilon_{ij}\\) with \\(I\\) levels of factor \\(A\\) and \\(J\\) levels of factor \\(B\\), what is the dimension of the total random effects vector? How does the structure of the \\(\\mathbf{Z}\\) matrix differ from the nested case?',
                    hint: 'In the nested case, \\(\\mathbf{Z}\\) is block-diagonal. Think about what happens when the two factors are independent.',
                    solution: 'The total random effects vector is \\(\\mathbf{u} = (a_1, \\ldots, a_I, b_1, \\ldots, b_J)^\\top\\), which has dimension \\(I + J\\).<br><br>The design matrix \\(\\mathbf{Z}\\) has \\(N = I \\times J\\) rows (one per observation in a complete design) and \\(I + J\\) columns. For observation \\((i, j)\\), row \\((i,j)\\) of \\(\\mathbf{Z}\\) has a 1 in column \\(i\\) (for \\(a_i\\)) and a 1 in column \\(I + j\\) (for \\(b_j\\)), with zeros elsewhere.<br><br>In the nested case, \\(\\mathbf{Z}\\) is block-diagonal: each block corresponds to a group, and the random effects for different groups do not share observations. In the crossed case, \\(\\mathbf{Z}\\) is <strong>not</strong> block-diagonal because the same level of factor \\(A\\) appears with multiple levels of factor \\(B\\). However, \\(\\mathbf{Z}\\) is still very sparse (only two nonzero entries per row), which is why sparse matrix algorithms are essential for efficiency.'
                }
            ]
        },

        // ============================================================
        // Section 4: Fitting Complex Structures
        // ============================================================
        {
            id: 'ch10-sec04',
            title: 'Fitting Complex Structures',
            content: `
                <h2>Fitting Complex Structures</h2>

                <p>With random slopes and crossed effects, the mixed model becomes more complex to specify and fit. This section covers the practical aspects of specifying these models, choosing variance-covariance structures, and dealing with common fitting issues.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 10.6 (General Linear Mixed Model Specification)</div>
                    <div class="env-body">
                        <p>The general form of a linear mixed model with multiple random effects terms is</p>
                        \\[
                            \\mathbf{y} = \\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{Z}_1 \\mathbf{b}_1 + \\mathbf{Z}_2 \\mathbf{b}_2 + \\cdots + \\mathbf{Z}_K \\mathbf{b}_K + \\boldsymbol{\\varepsilon},
                        \\]
                        <p>where \\(\\mathbf{b}_k \\sim N(\\mathbf{0}, \\boldsymbol{D}_k)\\) for \\(k = 1,\\ldots,K\\), all random effects vectors are mutually independent, and \\(\\boldsymbol{\\varepsilon} \\sim N(\\mathbf{0}, \\sigma^2 \\mathbf{I})\\). Each term \\(\\mathbf{Z}_k \\mathbf{b}_k\\) corresponds to one random effects specification (e.g., random intercepts for schools, random slopes for schools, random intercepts for items).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 10.5 (Software Specification in R)</div>
                    <div class="env-body">
                        <p>In the R package lme4, the formula syntax compactly encodes the model structure:</p>
                        <ul>
                            <li><code>y ~ x + (1 | group)</code> : random intercept only</li>
                            <li><code>y ~ x + (1 + x | group)</code> : random intercept and slope, with covariance \\(d_{01}\\) estimated</li>
                            <li><code>y ~ x + (1 | group) + (0 + x | group)</code> : random intercept and slope, but with \\(d_{01} = 0\\) forced (independent random effects)</li>
                            <li><code>y ~ x + (1 | subject) + (1 | item)</code> : crossed random intercepts for subjects and items</li>
                            <li><code>y ~ x + (1 + x | subject) + (1 | item)</code> : random slope for subjects, random intercept for items (crossed)</li>
                        </ul>
                        <p>The vertical bar <code>|</code> separates the random effects formula (left) from the grouping factor (right).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 10.2 (Number of Variance Parameters)</div>
                    <div class="env-body">
                        <p>A random effects term with \\(q\\) random effects per group (e.g., intercept + slope gives \\(q = 2\\)) introduces \\(q(q+1)/2\\) variance-covariance parameters in the matrix \\(\\boldsymbol{D}\\). For a model with \\(K\\) independent random effects terms of dimensions \\(q_1, \\ldots, q_K\\), the total number of variance-covariance parameters is</p>
                        \\[
                            1 + \\sum_{k=1}^{K} \\frac{q_k(q_k + 1)}{2},
                        \\]
                        <p>where the leading 1 is for \\(\\sigma^2\\).</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning: Convergence Issues</div>
                    <div class="env-body">
                        <p>Complex random effects structures are prone to several fitting problems:</p>
                        <ul>
                            <li><strong>Singular fits:</strong> The optimizer finds \\(\\boldsymbol{D}\\) on the boundary of the parameter space (e.g., a variance component is exactly zero or the correlation is exactly \\(\\pm 1\\)). This indicates the model is overparameterized for the data.</li>
                            <li><strong>Non-convergence:</strong> The optimizer fails to find the maximum. Try different starting values, increase iterations, or simplify the model.</li>
                            <li><strong>Negative variance estimates:</strong> Some methods (e.g., ANOVA-based) can produce negative variance estimates. REML/ML constrain estimates to be non-negative by construction.</li>
                        </ul>
                        <p>When encountering these issues, consider simplifying the random effects structure: remove correlations (use independent random effects), drop random slopes that are near zero, or use a simpler covariance structure.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 10.4 (Scaling Predictors)</div>
                    <div class="env-body">
                        <p>Before fitting a random slopes model, it is good practice to center and possibly standardize the predictor(s) involved in the random slopes. This has several benefits: (1) the intercept variance \\(d_{00}\\) becomes interpretable as the variance at the mean covariate value, (2) the intercept-slope correlation is more numerically stable, and (3) the optimizer converges more reliably because the parameters are on similar scales.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 10.6 (Model Building Sequence)</div>
                    <div class="env-body">
                        <p>A typical strategy for building up a random effects structure:</p>
                        <ol>
                            <li>Start with a random intercept model: <code>y ~ x + (1 | group)</code></li>
                            <li>Add a random slope: <code>y ~ x + (1 + x | group)</code></li>
                            <li>If the model is singular, try uncorrelated random effects: <code>y ~ x + (1 | group) + (0 + x | group)</code></li>
                            <li>If you have crossed factors, add them: <code>y ~ x + (1 + x | subject) + (1 | item)</code></li>
                            <li>Compare models using likelihood ratio tests (Chapter 11) or information criteria</li>
                        </ol>
                        <p>The principle is to start simple and add complexity only when justified by the data.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'How many variance-covariance parameters (including \\(\\sigma^2\\)) are in the following model? <code>y ~ x1 + x2 + (1 + x1 + x2 | school) + (1 | student)</code>. Write out the dimensions of each \\(\\boldsymbol{D}_k\\) matrix.',
                    hint: 'The term <code>(1 + x1 + x2 | school)</code> has \\(q = 3\\) random effects per school. The term <code>(1 | student)</code> has \\(q = 1\\).',
                    solution: 'The term <code>(1 + x1 + x2 | school)</code> has \\(q_1 = 3\\) (random intercept, random slope for x1, random slope for x2), so \\(\\boldsymbol{D}_1\\) is \\(3 \\times 3\\) with \\(3(4)/2 = 6\\) unique parameters (3 variances + 3 covariances).<br><br>The term <code>(1 | student)</code> has \\(q_2 = 1\\), so \\(\\boldsymbol{D}_2\\) is \\(1 \\times 1\\) with \\(1(2)/2 = 1\\) parameter (just the variance).<br><br>Total variance-covariance parameters: \\(1 + 6 + 1 = 8\\) (the 1 is for \\(\\sigma^2\\)).'
                },
                {
                    question: 'A researcher fits the model <code>y ~ time + (1 + time | subject)</code> and obtains a singular fit with the estimated correlation between random intercept and slope equal to \\(\\hat{\\rho} = 1.0\\). (a) What does this imply about the relationship between \\(b_{0i}\\) and \\(b_{1i}\\)? (b) Suggest a remedial action.',
                    hint: 'A correlation of exactly 1 means the two random effects are linearly dependent.',
                    solution: '(a) A correlation of \\(\\hat{\\rho} = 1.0\\) means \\(b_{1i} = c \\cdot b_{0i}\\) for some constant \\(c > 0\\). The random intercept and slope are perfectly linearly related: groups with higher intercepts always have proportionally steeper slopes. The \\(\\boldsymbol{D}\\) matrix is singular (rank 1 instead of rank 2), so effectively there is only one source of random variation, not two.<br><br>(b) Remedial actions:<br>1. <strong>Remove the correlation:</strong> Fit <code>y ~ time + (1 | subject) + (0 + time | subject)</code>, which forces \\(d_{01} = 0\\).<br>2. <strong>Remove the random slope:</strong> If the slope variance is very small, a random intercept model <code>y ~ time + (1 | subject)</code> may suffice.<br>3. <strong>Center the time variable:</strong> Sometimes the boundary estimate is an artifact of poor scaling; centering time at its mean can resolve this.<br>4. <strong>Collect more data:</strong> The boundary estimate may result from insufficient data to separately identify the two variance components.'
                }
            ]
        },

        // ============================================================
        // Section 5: Prediction and Conditional Modes
        // ============================================================
        {
            id: 'ch10-sec05',
            title: 'Prediction and Conditional Modes',
            content: `
                <h2>Prediction and Conditional Modes</h2>

                <p>One of the most valuable features of mixed models is the ability to make predictions at two levels: <strong>population-average</strong> predictions (using only fixed effects) and <strong>subject-specific</strong> predictions (incorporating estimated random effects). The latter requires estimating the realized values of the random effects, known as <strong>conditional modes</strong> or <strong>best linear unbiased predictors (BLUPs)</strong>.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 10.7 (Conditional Mode / BLUP)</div>
                    <div class="env-body">
                        <p>The <strong>conditional mode</strong> (also called the empirical Bayes estimate or BLUP) of the random effects vector \\(\\mathbf{b}_i\\) for group \\(i\\) is</p>
                        \\[
                            \\hat{\\mathbf{b}}_i = \\boldsymbol{D} \\mathbf{Z}_i^\\top \\mathbf{V}_i^{-1} (\\mathbf{y}_i - \\mathbf{X}_i \\hat{\\boldsymbol{\\beta}}),
                        \\]
                        <p>where \\(\\mathbf{V}_i = \\mathbf{Z}_i \\boldsymbol{D} \\mathbf{Z}_i^\\top + \\sigma^2 \\mathbf{I}\\) is the marginal covariance of \\(\\mathbf{y}_i\\). This is equivalent to the posterior mean of \\(\\mathbf{b}_i\\) given \\(\\mathbf{y}_i\\) under the normal model.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 10.2 (Shrinkage Property)</div>
                    <div class="env-body">
                        <p>The conditional mode \\(\\hat{\\mathbf{b}}_i\\) is a <strong>shrinkage estimator</strong>: it is pulled toward zero (the prior mean) relative to what a simple group-level OLS estimate would give. Specifically, for a random intercept model:</p>
                        \\[
                            \\hat{b}_{0i} = \\frac{d_{00}}{d_{00} + \\sigma^2/n_i} \\left(\\bar{y}_i - \\mathbf{\\bar{x}}_i^\\top \\hat{\\boldsymbol{\\beta}}\\right).
                        \\]
                        <p>The shrinkage factor \\(d_{00}/(d_{00} + \\sigma^2/n_i)\\) is close to 1 when the group has many observations (\\(n_i\\) large) or when the between-group variance \\(d_{00}\\) is large relative to \\(\\sigma^2\\), and close to 0 when data are sparse or within-group noise dominates.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition: Borrowing Strength</div>
                    <div class="env-body">
                        <p>The shrinkage estimator "borrows strength" from other groups. If a particular group has very few observations, its estimated random effect is pulled heavily toward the overall mean, because the model does not trust the noisy group-specific estimate. Groups with abundant data are trusted more, so their BLUPs closely match the raw group-level estimate. This is the hallmark of mixed models and is sometimes called "partial pooling" as it lies between the two extremes of complete pooling (ignoring groups) and no pooling (fitting each group separately).</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 10.8 (Prediction Types)</div>
                    <div class="env-body">
                        <p>For a new observation in group \\(i\\) at covariate value \\(\\mathbf{x}_{\\text{new}}\\):</p>
                        <ul>
                            <li><strong>Population-average prediction:</strong> \\(\\hat{y}_{\\text{pop}} = \\mathbf{x}_{\\text{new}}^\\top \\hat{\\boldsymbol{\\beta}}\\). This ignores group identity.</li>
                            <li><strong>Subject-specific prediction:</strong> \\(\\hat{y}_i = \\mathbf{x}_{\\text{new}}^\\top \\hat{\\boldsymbol{\\beta}} + \\mathbf{z}_{\\text{new}}^\\top \\hat{\\mathbf{b}}_i\\). This uses the estimated random effects for group \\(i\\).</li>
                        </ul>
                        <p>The prediction uncertainty also differs: subject-specific prediction has lower variance for observations within known groups, but population-average prediction is appropriate for a new, unobserved group.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="ch10-predicted-trajectories"></div>

                <div class="env-block example">
                    <div class="env-title">Example 10.7 (Prediction Intervals)</div>
                    <div class="env-body">
                        <p>For a new observation from a known group \\(i\\):</p>
                        \\[
                            \\operatorname{Var}(y_{\\text{new}} - \\hat{y}_i) \\approx \\sigma^2 + \\mathbf{z}_{\\text{new}}^\\top (\\boldsymbol{D} - \\boldsymbol{D} \\mathbf{Z}_i^\\top \\mathbf{V}_i^{-1} \\mathbf{Z}_i \\boldsymbol{D}) \\mathbf{z}_{\\text{new}}.
                        \\]
                        <p>The first term is the irreducible observation noise. The second term reflects uncertainty in the estimated random effects; it is zero if \\(\\hat{\\mathbf{b}}_i\\) were known exactly. For a new group (no prior observations), the prediction variance is \\(\\sigma^2 + \\mathbf{z}_{\\text{new}}^\\top \\boldsymbol{D} \\mathbf{z}_{\\text{new}}\\), which is larger because we must account for the full random effects uncertainty.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch10-predicted-trajectories',
                    title: 'Predicted Trajectories with Uncertainty',
                    description: 'The white dashed line is the population-average trajectory. Colored solid lines are subject-specific (BLUP) predictions. The shaded band shows the 95% prediction interval for a new group. Adjust the number of observations per group to see how shrinkage changes.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 50,
                            originX: 70, originY: 340
                        });

                        var beta0 = 2.0;
                        var beta1 = 0.6;
                        var d00 = 1.5;
                        var d11 = 0.15;
                        var d01 = -0.3;
                        var sigma2 = 0.5;
                        var nGroups = 6;

                        var state = { nObs: 5 };

                        function seededRandom(seed) {
                            var x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
                            return x - Math.floor(x);
                        }

                        function seededNormal(seed) {
                            var u1 = seededRandom(seed);
                            var u2 = seededRandom(seed + 0.7);
                            if (u1 < 1e-10) u1 = 1e-10;
                            return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                        }

                        // Generate true random effects
                        var sd0 = Math.sqrt(d00);
                        var sd1 = Math.sqrt(d11);
                        var rho = d01 / (sd0 * sd1);
                        var L00 = sd0;
                        var L10 = rho * sd1;
                        var L11 = sd1 * Math.sqrt(Math.max(0, 1 - rho * rho));

                        var trueB = [];
                        for (var g = 0; g < nGroups; g++) {
                            var z0 = seededNormal(g * 11 + 1);
                            var z1 = seededNormal(g * 11 + 5);
                            trueB.push([L00 * z0, L10 * z0 + L11 * z1]);
                        }

                        var gColors = [
                            viz.colors.blue, viz.colors.teal, viz.colors.orange,
                            viz.colors.green, viz.colors.purple, viz.colors.red
                        ];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var nObs = state.nObs;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var gx = 0; gx <= 8; gx++) {
                                var sx = viz.toScreen(gx, 0)[0];
                                ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, viz.height); ctx.stroke();
                            }
                            for (var gy = 0; gy <= 6; gy++) {
                                var sy = viz.toScreen(0, gy)[1];
                                ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(viz.width, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(70, 340); ctx.lineTo(viz.width - 10, 340); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(70, 340); ctx.lineTo(70, 10); ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tx = 0; tx <= 8; tx += 2) {
                                ctx.fillText(tx.toString(), viz.toScreen(tx, 0)[0], 344);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var ty = 0; ty <= 6; ty += 2) {
                                ctx.fillText(ty.toString(), 64, viz.toScreen(0, ty)[1]);
                            }

                            // Prediction band for new group: Var = sigma^2 + d00 + 2*d01*x + d11*x^2
                            var xMin = 0;
                            var xMax = 8;
                            for (var pass = 0; pass < 1; pass++) {
                                ctx.fillStyle = viz.colors.white + '15';
                                ctx.beginPath();
                                for (var step = 0; step <= 100; step++) {
                                    var xv = xMin + (xMax - xMin) * step / 100;
                                    var predVar = sigma2 + d00 + 2 * d01 * xv + d11 * xv * xv;
                                    var upper = beta0 + beta1 * xv + 1.96 * Math.sqrt(Math.max(0, predVar));
                                    var pt = viz.toScreen(xv, upper);
                                    if (step === 0) ctx.moveTo(pt[0], pt[1]);
                                    else ctx.lineTo(pt[0], pt[1]);
                                }
                                for (var step2 = 100; step2 >= 0; step2--) {
                                    var xv2 = xMin + (xMax - xMin) * step2 / 100;
                                    var predVar2 = sigma2 + d00 + 2 * d01 * xv2 + d11 * xv2 * xv2;
                                    var lower = beta0 + beta1 * xv2 - 1.96 * Math.sqrt(Math.max(0, predVar2));
                                    var pt2 = viz.toScreen(xv2, lower);
                                    ctx.lineTo(pt2[0], pt2[1]);
                                }
                                ctx.closePath();
                                ctx.fill();
                            }

                            // Population-average line
                            ctx.setLineDash([6, 4]);
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var pStart = viz.toScreen(0, beta0);
                            var pEnd = viz.toScreen(8, beta0 + beta1 * 8);
                            ctx.moveTo(pStart[0], pStart[1]);
                            ctx.lineTo(pEnd[0], pEnd[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Generate data and compute BLUPs for each group
                            for (var gi = 0; gi < nGroups; gi++) {
                                var b0true = trueB[gi][0];
                                var b1true = trueB[gi][1];
                                var col = gColors[gi % gColors.length];

                                // Generate observations
                                var xData = [];
                                var yData = [];
                                for (var j = 0; j < nObs; j++) {
                                    var xj = j * (8.0 / Math.max(nObs - 1, 1));
                                    var eps = seededNormal(gi * 200 + j * 17 + 3) * Math.sqrt(sigma2);
                                    var yj = (beta0 + b0true) + (beta1 + b1true) * xj + eps;
                                    xData.push(xj);
                                    yData.push(yj);
                                }

                                // Compute BLUP (simplified for 2x2 D)
                                // Z_i = [1, x_j] for each obs
                                // V_i = Z_i D Z_i' + sigma^2 I
                                // b_hat = D Z_i' V_i^{-1} (y_i - X_i beta)
                                // For simplicity, use shrinkage formula
                                var sumResid = 0;
                                var sumXResid = 0;
                                var sumX = 0;
                                var sumX2 = 0;
                                for (var jj = 0; jj < nObs; jj++) {
                                    var resid = yData[jj] - beta0 - beta1 * xData[jj];
                                    sumResid += resid;
                                    sumXResid += xData[jj] * resid;
                                    sumX += xData[jj];
                                    sumX2 += xData[jj] * xData[jj];
                                }

                                // Build Z'Z and compute V_i inverse approximately
                                // Use (D^{-1} + Z'Z/sigma^2)^{-1} Z'r/sigma^2
                                var detD = d00 * d11 - d01 * d01;
                                if (Math.abs(detD) < 1e-10) detD = 1e-10;
                                var Dinv00 = d11 / detD;
                                var Dinv11 = d00 / detD;
                                var Dinv01 = -d01 / detD;

                                var A00 = Dinv00 + nObs / sigma2;
                                var A01 = Dinv01 + sumX / sigma2;
                                var A11 = Dinv11 + sumX2 / sigma2;
                                var detA = A00 * A11 - A01 * A01;
                                if (Math.abs(detA) < 1e-10) detA = 1e-10;
                                var Ainv00 = A11 / detA;
                                var Ainv01 = -A01 / detA;
                                var Ainv11 = A00 / detA;

                                var r0 = sumResid / sigma2;
                                var r1 = sumXResid / sigma2;
                                var bHat0 = Ainv00 * r0 + Ainv01 * r1;
                                var bHat1 = Ainv01 * r0 + Ainv11 * r1;

                                // Draw subject-specific line (BLUP)
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 1.8;
                                ctx.globalAlpha = 0.85;
                                ctx.beginPath();
                                var ls = viz.toScreen(0, beta0 + bHat0);
                                var le = viz.toScreen(8, (beta0 + bHat0) + (beta1 + bHat1) * 8);
                                ctx.moveTo(ls[0], ls[1]);
                                ctx.lineTo(le[0], le[1]);
                                ctx.stroke();

                                // Draw OLS line (thin dashed) for comparison
                                // Simple group-level OLS
                                var xBar = VizEngine.mean(xData);
                                var yBar = VizEngine.mean(yData);
                                var num = 0;
                                var den = 0;
                                for (var jk = 0; jk < nObs; jk++) {
                                    num += (xData[jk] - xBar) * (yData[jk] - yBar);
                                    den += (xData[jk] - xBar) * (xData[jk] - xBar);
                                }
                                var olsSlope = den > 1e-10 ? num / den : 0;
                                var olsInt = yBar - olsSlope * xBar;

                                ctx.setLineDash([3, 3]);
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 0.8;
                                ctx.beginPath();
                                var ols0 = viz.toScreen(0, olsInt);
                                var ols1 = viz.toScreen(8, olsInt + olsSlope * 8);
                                ctx.moveTo(ols0[0], ols0[1]);
                                ctx.lineTo(ols1[0], ols1[1]);
                                ctx.stroke();
                                ctx.setLineDash([]);

                                // Draw data points
                                for (var jp = 0; jp < nObs; jp++) {
                                    var ppt = viz.toScreen(xData[jp], yData[jp]);
                                    ctx.fillStyle = col;
                                    ctx.beginPath();
                                    ctx.arc(ppt[0], ppt[1], 3.5, 0, Math.PI * 2);
                                    ctx.fill();
                                }
                                ctx.globalAlpha = 1.0;
                            }

                            // Legend
                            viz.screenText('--- Pop. average', viz.width - 10, 15, viz.colors.white, 10, 'right', 'top');
                            viz.screenText('Solid = BLUP prediction', viz.width - 10, 30, viz.colors.text, 10, 'right', 'top');
                            viz.screenText('Dashed = Group OLS', viz.width - 10, 44, viz.colors.text, 10, 'right', 'top');
                            viz.screenText('Shaded = 95% new-group band', viz.width - 10, 58, viz.colors.text, 10, 'right', 'top');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Obs per group', 2, 15, state.nObs, 1, function(v) {
                            state.nObs = Math.round(v);
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'In a random intercept model with \\(d_{00} = 4\\) and \\(\\sigma^2 = 6\\), a group has \\(n_i = 3\\) observations with residuals (from the fixed effects fit) of 2.1, 3.5, and 1.8. Compute the BLUP \\(\\hat{b}_{0i}\\) and the shrinkage factor. What would the BLUP be if \\(n_i = 100\\)?',
                    hint: 'Use \\(\\hat{b}_{0i} = \\frac{d_{00}}{d_{00} + \\sigma^2/n_i} \\bar{r}_i\\) where \\(\\bar{r}_i\\) is the mean residual.',
                    solution: 'The mean residual is \\(\\bar{r}_i = (2.1 + 3.5 + 1.8)/3 = 2.467\\).<br><br>The shrinkage factor is:<br>\\[\\gamma_i = \\frac{d_{00}}{d_{00} + \\sigma^2/n_i} = \\frac{4}{4 + 6/3} = \\frac{4}{6} = 0.667.\\]<br>The BLUP is:<br>\\[\\hat{b}_{0i} = 0.667 \\times 2.467 = 1.644.\\]<br>Compare this to the raw group mean residual of 2.467. The BLUP is shrunk 33% toward zero.<br><br>If \\(n_i = 100\\):<br>\\[\\gamma_i = \\frac{4}{4 + 6/100} = \\frac{4}{4.06} = 0.985.\\]<br>The BLUP would be \\(0.985 \\times 2.467 = 2.430\\), barely shrunk at all because the group has abundant data.'
                },
                {
                    question: 'Explain why the prediction interval for a new observation from a <strong>new</strong> (unobserved) group is wider than for a new observation from a known group. Express the difference in variance mathematically for the random intercept model.',
                    hint: 'For a known group, we use the estimated \\(\\hat{b}_{0i}\\) and its associated uncertainty. For a new group, we only know \\(b_{0,\\text{new}} \\sim N(0, d_{00})\\).',
                    solution: 'For a <strong>known group</strong> \\(i\\) with \\(n_i\\) observations, the prediction variance for a new observation is approximately:<br>\\[\\operatorname{Var}(y_{\\text{new}} - \\hat{y}_i) = \\sigma^2 + d_{00} \\left(1 - \\frac{d_{00}}{d_{00} + \\sigma^2/n_i}\\right) = \\sigma^2 + \\frac{d_{00} \\sigma^2/n_i}{d_{00} + \\sigma^2/n_i}.\\]<br>For a <strong>new group</strong>, we have no data to estimate the random effect, so:<br>\\[\\operatorname{Var}(y_{\\text{new}} - \\hat{y}_{\\text{pop}}) = \\sigma^2 + d_{00}.\\]<br>The difference is:<br>\\[d_{00} - \\frac{d_{00} \\sigma^2/n_i}{d_{00} + \\sigma^2/n_i} = \\frac{d_{00}^2}{d_{00} + \\sigma^2/n_i} > 0.\\]<br>This is always positive, confirming that the new-group prediction interval is always wider. The extra variance reflects our complete ignorance about the new group\'s random effect. As \\(n_i \\to \\infty\\), the known-group prediction variance approaches \\(\\sigma^2\\) (we know the group effect perfectly), while the new-group variance remains \\(\\sigma^2 + d_{00}\\).'
                }
            ]
        },

        // ============================================================
        // Section 6: Model Building Strategy
        // ============================================================
        {
            id: 'ch10-sec06',
            title: 'Model Building Strategy',
            content: `
                <h2>Model Building Strategy</h2>

                <p>With the machinery of random intercepts, random slopes, crossed effects, and various covariance structures at our disposal, a natural question arises: how do we decide which random effects to include? This section presents a principled approach to model building for mixed models.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 10.9 (Maximal Model)</div>
                    <div class="env-body">
                        <p>The <strong>maximal model</strong> (Barr et al., 2013) includes random effects for all factors that could, in principle, vary across groups given the experimental design. For a within-subjects design where each subject sees all conditions, the maximal model includes random intercepts and random slopes for every within-subject factor and their interactions:</p>
                        \\[
                            y_{ij} = \\mathbf{x}_{ij}^\\top \\boldsymbol{\\beta} + \\mathbf{z}_{ij}^\\top \\mathbf{b}_i + \\varepsilon_{ij},
                        \\]
                        <p>where \\(\\mathbf{z}_{ij}\\) includes all within-group predictors (including interactions).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 10.5 (The Keep-It-Maximal Debate)</div>
                    <div class="env-body">
                        <p>Barr et al. (2013) argued that failing to include warranted random slopes leads to inflated Type I error rates for the corresponding fixed effects. Their recommendation: "keep it maximal" by including all random slopes justified by the design.</p>
                        <p>However, maximal models often fail to converge, especially with limited data. Matuschek et al. (2017) showed that overly complex random effects structures reduce statistical power. A pragmatic middle ground is to start maximal and simplify strategically when convergence issues arise.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 10.3 (LRT for Random Effects)</div>
                    <div class="env-body">
                        <p>To test whether a random effect is needed, compare models with and without the random effect using a likelihood ratio test (LRT). Under the null hypothesis \\(H_0\\!: d_{11} = 0\\) (no random slope), the LRT statistic is</p>
                        \\[
                            \\Lambda = -2\\left[\\ell(\\hat{\\boldsymbol{\\theta}}_0) - \\ell(\\hat{\\boldsymbol{\\theta}}_1)\\right],
                        \\]
                        <p>where \\(\\ell\\) denotes the (restricted) log-likelihood. Because the null value \\(d_{11} = 0\\) is on the boundary of the parameter space, the asymptotic null distribution is <strong>not</strong> the usual \\(\\chi^2\\), but rather a mixture of chi-squared distributions. For testing a single variance component, the distribution is approximately \\(\\frac{1}{2}\\chi^2_0 + \\frac{1}{2}\\chi^2_1\\), giving a conservative test if the naive \\(\\chi^2_1\\) critical values are used.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 10.8 (Stepwise Model Building)</div>
                    <div class="env-body">
                        <p>Consider a repeated-measures experiment with treatment (A vs B), time (3 time points), and subjects as the grouping factor. A systematic approach:</p>
                        <ol>
                            <li><strong>Model 1:</strong> <code>y ~ treat * time + (1 | subject)</code> (random intercept only)</li>
                            <li><strong>Model 2:</strong> <code>y ~ treat * time + (1 + time | subject)</code> (add random slope for time)</li>
                            <li><strong>Model 3:</strong> <code>y ~ treat * time + (1 + time + treat | subject)</code> (add random slope for treatment)</li>
                            <li><strong>Model 4:</strong> <code>y ~ treat * time + (1 + time * treat | subject)</code> (maximal: interaction slope too)</li>
                        </ol>
                        <p>Compare Models 1 vs 2 to test whether subjects differ in their time trends. Compare Models 2 vs 3 to test whether the treatment effect varies across subjects. If Model 4 fails to converge, fall back to Model 3 or simplify by removing correlations.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 10.10 (Information Criteria for Mixed Models)</div>
                    <div class="env-body">
                        <p>When comparing non-nested models or when the LRT boundary issue is problematic, information criteria provide alternatives:</p>
                        <ul>
                            <li><strong>AIC:</strong> \\(\\text{AIC} = -2\\ell + 2p\\), where \\(p\\) is the total number of parameters (fixed effects + variance components).</li>
                            <li><strong>BIC:</strong> \\(\\text{BIC} = -2\\ell + p \\ln(n^*)\\), where \\(n^*\\) is a measure of effective sample size (debated: some use total observations \\(N\\), others use the number of groups \\(J\\)).</li>
                            <li><strong>cAIC:</strong> The conditional AIC accounts for the effective degrees of freedom used by the random effects, providing a better approximation when the number of groups is not very large.</li>
                        </ul>
                        <p>Smaller values indicate better models. Note: AIC and BIC must be computed from the same estimation method (both ML or both REML) for comparisons to be valid. Models with different fixed effects should be compared using ML, not REML.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 10.6 (Practical Guidelines Summary)</div>
                    <div class="env-body">
                        <p>A practical workflow for mixed model building:</p>
                        <ol>
                            <li><strong>Fix the fixed effects first:</strong> Determine which predictors and interactions belong in the model based on the research question.</li>
                            <li><strong>Start with the maximal random effects structure</strong> justified by the design.</li>
                            <li><strong>If the model converges,</strong> report it (this is the most defensible approach).</li>
                            <li><strong>If not, simplify:</strong> First remove correlations between random effects. Then remove the highest-order random slopes. Then remove random slopes with near-zero variance.</li>
                            <li><strong>Compare models</strong> with LRT (using REML for random effects comparisons) or information criteria (using ML when fixed effects differ).</li>
                            <li><strong>Report the process:</strong> Transparent documentation of the model selection path is essential for reproducibility.</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning: Do Not Drop Random Effects Based on Fixed Effects p-values</div>
                    <div class="env-body">
                        <p>A common mistake is to test whether to include a random slope for predictor \\(x\\) by looking at whether the fixed effect of \\(x\\) is significant. These are different questions: the fixed effect asks "is the average slope nonzero?" while the random slope asks "does the slope vary across groups?" It is entirely possible to have a significant average slope with no variation (all groups have the same slope) or a nonsignificant average slope with substantial variation (slopes vary but average to near zero).</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'In a study with 50 subjects each measured at 4 time points under 2 conditions (A and B), a researcher fits the maximal model <code>y ~ condition * time + (1 + condition * time | subject)</code>. This model has \\(q = 4\\) random effects per subject (intercept, condition slope, time slope, interaction slope). How many variance-covariance parameters does the random effects structure have? If this model fails to converge, describe a principled sequence of simplifications.',
                    hint: 'A \\(4 \\times 4\\) covariance matrix has \\(4 \\times 5/2 = 10\\) unique elements.',
                    solution: 'The \\(4 \\times 4\\) covariance matrix \\(\\boldsymbol{D}\\) has \\(4(5)/2 = 10\\) unique parameters (4 variances + 6 covariances). Adding \\(\\sigma^2\\), there are 11 variance-covariance parameters total.<br><br>With only 50 subjects and \\(50 \\times 4 \\times 2 = 400\\) observations, estimating 10 random effects parameters can be challenging. A principled simplification sequence:<br><br>1. <strong>Remove correlations:</strong> <code>(1 | subject) + (0 + condition | subject) + (0 + time | subject) + (0 + condition:time | subject)</code>. This reduces to 4 variance parameters (plus \\(\\sigma^2\\)).<br><br>2. <strong>Remove highest-order random slope:</strong> Drop the interaction: <code>(1 + condition + time | subject)</code> (6 parameters) or its uncorrelated version (3 parameters).<br><br>3. <strong>Keep only the most important random slopes.</strong> Check which variance component is smallest and drop it. For instance, if condition varies little across subjects, simplify to <code>(1 + time | subject)</code>.<br><br>4. <strong>Fall back to random intercept:</strong> <code>(1 | subject)</code> (1 parameter) as a last resort.<br><br>At each step, compare with the previous model using LRT or AIC to assess whether the simplification is justified.'
                },
                {
                    question: 'A researcher compares two models using REML: Model A has AIC = 1234.5 and Model B has AIC = 1231.2. The models have the same fixed effects but different random effects structures. (a) Which model is preferred? (b) The researcher then wants to compare a model with an additional fixed predictor. Can they use REML-based AIC for this comparison? Why or why not?',
                    hint: 'Recall the distinction between REML and ML with respect to fixed effects.',
                    solution: '(a) Model B (AIC = 1231.2) is preferred because it has a lower AIC. The difference of 3.3 units on the AIC scale corresponds to an evidence ratio of \\(e^{3.3/2} \\approx 5.2\\), suggesting Model B is about 5 times more likely to be the better model.<br><br>(b) <strong>No</strong>, they cannot use REML-based AIC to compare models with different fixed effects. REML (Restricted Maximum Likelihood) operates on a transformed response that removes the fixed effects; thus, the REML likelihood is not comparable across models with different fixed effects designs. When comparing models that differ in their fixed effects, one must use ML (Maximum Likelihood) estimation for both models, then compare AIC or BIC based on the ML log-likelihoods.<br><br>In R/lme4, this means fitting with <code>REML = FALSE</code>. For comparing random effects structures with identical fixed effects, REML is preferred because it produces less biased variance component estimates.'
                }
            ]
        }
    ]
});
