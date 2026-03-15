window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch01',
    number: 1,
    title: 'Multiple Linear Regression',
    subtitle: 'Extending to Multiple Predictors',
    sections: [
        // ===== SECTION 1: The Multiple Regression Model in Matrix Form =====
        {
            id: 'ch01-sec01',
            title: 'The Multiple Regression Model in Matrix Form',
            content: `
                <h2>The Multiple Regression Model in Matrix Form</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Section Overview</div>
                    <div class="env-body">
                        <p>In simple linear regression we modeled a response as a function of a single predictor. Real phenomena, however, almost always depend on multiple factors simultaneously. In this section we extend the linear model to \\(p\\) predictors and express it compactly using matrix notation, which is essential for deriving estimators, stating properties, and performing inference.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Motivation</div>
                    <div class="env-body">
                        <p>Suppose we want to predict blood pressure using age, BMI, and sodium intake. Each observation \\(y_i\\) depends on all three predictors simultaneously. Writing individual scalar equations for \\(n\\) observations quickly becomes unwieldy. Matrix notation lets us express the entire model, its solution, and its properties in a few elegant lines.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 1.1 (Multiple Linear Regression Model)</div>
                    <div class="env-body">
                        <p>The <strong>multiple linear regression model</strong> with \\(p\\) predictors is</p>
                        \\[
                            y_i = \\beta_0 + \\beta_1 x_{i1} + \\beta_2 x_{i2} + \\cdots + \\beta_p x_{ip} + \\varepsilon_i, \\quad i = 1, \\dots, n,
                        \\]
                        <p>where \\(y_i\\) is the response for observation \\(i\\), \\(x_{ij}\\) is the value of the \\(j\\)-th predictor for observation \\(i\\), \\(\\beta_0, \\beta_1, \\dots, \\beta_p\\) are unknown regression coefficients, and \\(\\varepsilon_i\\) are random errors satisfying \\(E[\\varepsilon_i] = 0\\) and \\(\\operatorname{Var}(\\varepsilon_i) = \\sigma^2\\).</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 1.2 (Matrix Formulation)</div>
                    <div class="env-body">
                        <p>Let \\(\\mathbf{y} = (y_1, \\dots, y_n)^\\top\\) be the \\(n \\times 1\\) response vector, and define the \\(n \\times (p+1)\\) <strong>design matrix</strong></p>
                        \\[
                            \\mathbf{X} = \\begin{pmatrix} 1 & x_{11} & x_{12} & \\cdots & x_{1p} \\\\ 1 & x_{21} & x_{22} & \\cdots & x_{2p} \\\\ \\vdots & \\vdots & \\vdots & \\ddots & \\vdots \\\\ 1 & x_{n1} & x_{n2} & \\cdots & x_{np} \\end{pmatrix},
                        \\]
                        <p>the \\((p+1) \\times 1\\) coefficient vector \\(\\boldsymbol{\\beta} = (\\beta_0, \\beta_1, \\dots, \\beta_p)^\\top\\), and the \\(n \\times 1\\) error vector \\(\\boldsymbol{\\varepsilon} = (\\varepsilon_1, \\dots, \\varepsilon_n)^\\top\\). Then the model is</p>
                        \\[
                            \\mathbf{y} = \\mathbf{X} \\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon},
                        \\]
                        <p>with \\(E[\\boldsymbol{\\varepsilon}] = \\mathbf{0}\\) and \\(\\operatorname{Cov}(\\boldsymbol{\\varepsilon}) = \\sigma^2 \\mathbf{I}_n\\).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Column Space Interpretation)</div>
                    <div class="env-body">
                        <p>The model states that the mean response \\(E[\\mathbf{y}] = \\mathbf{X}\\boldsymbol{\\beta}\\) lies in the <strong>column space</strong> of \\(\\mathbf{X}\\), denoted \\(\\mathcal{C}(\\mathbf{X})\\). This is a \\((p+1)\\)-dimensional subspace of \\(\\mathbb{R}^n\\) (assuming \\(\\mathbf{X}\\) has full column rank). The OLS estimator finds the point in \\(\\mathcal{C}(\\mathbf{X})\\) closest to \\(\\mathbf{y}\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 1.1 (Blood Pressure Study)</div>
                    <div class="env-body">
                        <p>Consider \\(n = 5\\) patients with response \\(y\\) = systolic blood pressure and two predictors: \\(x_1\\) = age (years) and \\(x_2\\) = BMI. The design matrix is</p>
                        \\[
                            \\mathbf{X} = \\begin{pmatrix} 1 & 35 & 22.1 \\\\ 1 & 42 & 27.5 \\\\ 1 & 55 & 30.2 \\\\ 1 & 28 & 24.0 \\\\ 1 & 63 & 28.8 \\end{pmatrix}, \\quad \\mathbf{y} = \\begin{pmatrix} 120 \\\\ 135 \\\\ 148 \\\\ 118 \\\\ 155 \\end{pmatrix}.
                        \\]
                        <p>The model is \\(\\mathbf{y} = \\mathbf{X}\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}\\) where \\(\\boldsymbol{\\beta} = (\\beta_0, \\beta_1, \\beta_2)^\\top\\) and \\(p+1 = 3\\).</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 1.3 (Hat Matrix)</div>
                    <div class="env-body">
                        <p>The <strong>hat matrix</strong> (or projection matrix) is</p>
                        \\[
                            \\mathbf{H} = \\mathbf{X}(\\mathbf{X}^\\top \\mathbf{X})^{-1}\\mathbf{X}^\\top.
                        \\]
                        <p>It projects any vector in \\(\\mathbb{R}^n\\) onto \\(\\mathcal{C}(\\mathbf{X})\\). The fitted values satisfy \\(\\hat{\\mathbf{y}} = \\mathbf{H}\\mathbf{y}\\), which is why \\(\\mathbf{H}\\) "puts the hat on \\(\\mathbf{y}\\)." Key properties: \\(\\mathbf{H}\\) is symmetric and idempotent (\\(\\mathbf{H}^2 = \\mathbf{H}\\)), and \\(\\operatorname{tr}(\\mathbf{H}) = p + 1\\).</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch01-3d-regression-plane',
                    title: '3D Scatter with Regression Plane',
                    description: 'Interactive 3D scatter plot showing data points and the fitted regression plane for a two-predictor model. Drag the slider to rotate the view and observe the plane minimizing vertical distances to the points.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 420, scale: 1, originX: 280, originY: 350 });

                        // Generate data: y = 2 + 0.8*x1 + 1.2*x2 + noise
                        var seed = 42;
                        function seededRandom() {
                            seed = (seed * 16807 + 0) % 2147483647;
                            return (seed - 1) / 2147483646;
                        }
                        function seededNormal() {
                            var u1 = seededRandom();
                            var u2 = seededRandom();
                            return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                        }

                        var n = 25;
                        var data = [];
                        for (var i = 0; i < n; i++) {
                            var x1 = seededRandom() * 6 - 1;
                            var x2 = seededRandom() * 6 - 1;
                            var y = 2 + 0.8 * x1 + 1.2 * x2 + seededNormal() * 1.5;
                            data.push({ x1: x1, x2: x2, y: y });
                        }

                        // OLS fit
                        var b0 = 2, b1 = 0.8, b2 = 1.2;
                        var sumX1 = 0, sumX2 = 0, sumY = 0;
                        var sumX1X1 = 0, sumX1X2 = 0, sumX2X2 = 0;
                        var sumX1Y = 0, sumX2Y = 0;
                        for (var i = 0; i < n; i++) {
                            sumX1 += data[i].x1; sumX2 += data[i].x2; sumY += data[i].y;
                            sumX1X1 += data[i].x1 * data[i].x1;
                            sumX1X2 += data[i].x1 * data[i].x2;
                            sumX2X2 += data[i].x2 * data[i].x2;
                            sumX1Y += data[i].x1 * data[i].y;
                            sumX2Y += data[i].x2 * data[i].y;
                        }
                        var mX1 = sumX1 / n, mX2 = sumX2 / n, mY = sumY / n;
                        var S11 = sumX1X1 - n * mX1 * mX1;
                        var S12 = sumX1X2 - n * mX1 * mX2;
                        var S22 = sumX2X2 - n * mX2 * mX2;
                        var S1Y = sumX1Y - n * mX1 * mY;
                        var S2Y = sumX2Y - n * mX2 * mY;
                        var detS = S11 * S22 - S12 * S12;
                        b1 = (S22 * S1Y - S12 * S2Y) / detS;
                        b2 = (S11 * S2Y - S12 * S1Y) / detS;
                        b0 = mY - b1 * mX1 - b2 * mX2;

                        var angle = 0.5;
                        var elevation = 0.35;

                        function project3D(x, y, z, theta, elev) {
                            var cosT = Math.cos(theta), sinT = Math.sin(theta);
                            var cosE = Math.cos(elev), sinE = Math.sin(elev);
                            var xr = x * cosT - y * sinT;
                            var yr = x * sinT * sinE + y * cosT * sinE + z * cosE;
                            return { px: xr, py: yr };
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var cx = 280, cy = 220;
                            var sc = 28;

                            // Draw axes
                            var axisLen = 6;
                            var axes = [
                                { from: [0,0,0], to: [axisLen,0,0], label: 'x1', color: viz.colors.blue },
                                { from: [0,0,0], to: [0,axisLen,0], label: 'x2', color: viz.colors.green },
                                { from: [0,0,0], to: [0,0,axisLen*1.5], label: 'y', color: viz.colors.orange }
                            ];

                            for (var a = 0; a < axes.length; a++) {
                                var f = project3D(axes[a].from[0], axes[a].from[1], axes[a].from[2], angle, elevation);
                                var t = project3D(axes[a].to[0], axes[a].to[1], axes[a].to[2], angle, elevation);
                                ctx.strokeStyle = axes[a].color;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.moveTo(cx + f.px * sc, cy - f.py * sc);
                                ctx.lineTo(cx + t.px * sc, cy - t.py * sc);
                                ctx.stroke();
                                ctx.fillStyle = axes[a].color;
                                ctx.font = 'bold 13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(axes[a].label, cx + t.px * sc + 10, cy - t.py * sc);
                            }

                            // Draw regression plane (grid)
                            ctx.strokeStyle = viz.colors.purple + '44';
                            ctx.lineWidth = 0.5;
                            var gridSteps = 8;
                            for (var gi = 0; gi <= gridSteps; gi++) {
                                var gx = -1 + gi * 6 / gridSteps;
                                ctx.beginPath();
                                for (var gj = 0; gj <= gridSteps; gj++) {
                                    var gy = -1 + gj * 6 / gridSteps;
                                    var gz = b0 + b1 * gx + b2 * gy;
                                    var p = project3D(gx, gy, gz, angle, elevation);
                                    if (gj === 0) ctx.moveTo(cx + p.px * sc, cy - p.py * sc);
                                    else ctx.lineTo(cx + p.px * sc, cy - p.py * sc);
                                }
                                ctx.stroke();
                            }
                            for (var gj = 0; gj <= gridSteps; gj++) {
                                var gy = -1 + gj * 6 / gridSteps;
                                ctx.beginPath();
                                for (var gi = 0; gi <= gridSteps; gi++) {
                                    var gx = -1 + gi * 6 / gridSteps;
                                    var gz = b0 + b1 * gx + b2 * gy;
                                    var p = project3D(gx, gy, gz, angle, elevation);
                                    if (gi === 0) ctx.moveTo(cx + p.px * sc, cy - p.py * sc);
                                    else ctx.lineTo(cx + p.px * sc, cy - p.py * sc);
                                }
                                ctx.stroke();
                            }

                            // Plane fill
                            var corners = [[-1,-1],[5,-1],[5,5],[-1,5]];
                            ctx.fillStyle = viz.colors.purple + '18';
                            ctx.beginPath();
                            for (var ci = 0; ci < corners.length; ci++) {
                                var cz = b0 + b1 * corners[ci][0] + b2 * corners[ci][1];
                                var cp = project3D(corners[ci][0], corners[ci][1], cz, angle, elevation);
                                if (ci === 0) ctx.moveTo(cx + cp.px * sc, cy - cp.py * sc);
                                else ctx.lineTo(cx + cp.px * sc, cy - cp.py * sc);
                            }
                            ctx.closePath();
                            ctx.fill();

                            // Draw residual lines and data points
                            for (var i = 0; i < n; i++) {
                                var d = data[i];
                                var yHat = b0 + b1 * d.x1 + b2 * d.x2;
                                var pHat = project3D(d.x1, d.x2, yHat, angle, elevation);
                                var pObs = project3D(d.x1, d.x2, d.y, angle, elevation);

                                // Residual line
                                ctx.strokeStyle = viz.colors.red + '66';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(cx + pHat.px * sc, cy - pHat.py * sc);
                                ctx.lineTo(cx + pObs.px * sc, cy - pObs.py * sc);
                                ctx.stroke();

                                // Point
                                ctx.fillStyle = viz.colors.teal;
                                ctx.beginPath();
                                ctx.arc(cx + pObs.px * sc, cy - pObs.py * sc, 4, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // Label
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('y = ' + b0.toFixed(2) + ' + ' + b1.toFixed(2) + ' x1 + ' + b2.toFixed(2) + ' x2', 15, 20);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('Rotate to see the regression plane from different angles', 15, 38);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Rotation', 0, 6.28, angle, 0.05, function(v) {
                            angle = v;
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Elevation', -0.5, 1.2, elevation, 0.05, function(v) {
                            elevation = v;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Consider a multiple regression with \\(n = 20\\) observations and \\(p = 4\\) predictors (plus intercept). What are the dimensions of \\(\\mathbf{X}\\), \\(\\boldsymbol{\\beta}\\), and \\(\\mathbf{H}\\)?',
                    hint: 'The design matrix includes a column of ones for the intercept.',
                    solution: 'The design matrix \\(\\mathbf{X}\\) is \\(20 \\times 5\\). The coefficient vector \\(\\boldsymbol{\\beta}\\) is \\(5 \\times 1\\). The hat matrix \\(\\mathbf{H} = \\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\) is \\(20 \\times 20\\). Note that \\(\\operatorname{tr}(\\mathbf{H}) = p + 1 = 5\\).'
                },
                {
                    question: 'Prove that the hat matrix \\(\\mathbf{H} = \\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\) is idempotent, i.e., \\(\\mathbf{H}^2 = \\mathbf{H}\\).',
                    hint: 'Multiply \\(\\mathbf{H}\\) by itself and use the fact that \\((\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{X} = \\mathbf{I}\\).',
                    solution: 'We compute \\(\\mathbf{H}^2 = \\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top \\cdot \\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\). The middle product simplifies: \\(\\mathbf{X}^\\top \\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1} = \\mathbf{I}_{p+1}\\). Therefore \\(\\mathbf{H}^2 = \\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top = \\mathbf{H}\\). This confirms \\(\\mathbf{H}\\) is a projection matrix.'
                },
                {
                    question: 'Show that the residual vector \\(\\mathbf{e} = \\mathbf{y} - \\hat{\\mathbf{y}}\\) satisfies \\(\\mathbf{X}^\\top \\mathbf{e} = \\mathbf{0}\\), and explain its geometric meaning.',
                    hint: 'Write \\(\\mathbf{e} = (\\mathbf{I} - \\mathbf{H})\\mathbf{y}\\) and multiply by \\(\\mathbf{X}^\\top\\).',
                    solution: 'We have \\(\\mathbf{e} = (\\mathbf{I} - \\mathbf{H})\\mathbf{y}\\). Then \\(\\mathbf{X}^\\top \\mathbf{e} = \\mathbf{X}^\\top(\\mathbf{I} - \\mathbf{H})\\mathbf{y} = (\\mathbf{X}^\\top - \\mathbf{X}^\\top\\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top)\\mathbf{y} = (\\mathbf{X}^\\top - \\mathbf{X}^\\top)\\mathbf{y} = \\mathbf{0}\\). Geometrically, this means the residual vector is orthogonal to every column of \\(\\mathbf{X}\\), i.e., \\(\\mathbf{e} \\perp \\mathcal{C}(\\mathbf{X})\\). The fitted values \\(\\hat{\\mathbf{y}}\\) are the orthogonal projection of \\(\\mathbf{y}\\) onto the column space of \\(\\mathbf{X}\\).'
                }
            ]
        },

        // ===== SECTION 2: OLS Estimation: Normal Equations =====
        {
            id: 'ch01-sec02',
            title: 'OLS Estimation: Normal Equations',
            content: `
                <h2>OLS Estimation: Normal Equations</h2>

                <div class="env-block intuition">
                    <div class="env-title">Intuition</div>
                    <div class="env-body">
                        <p>Ordinary Least Squares (OLS) minimizes the sum of squared residuals. In matrix notation, we seek \\(\\hat{\\boldsymbol{\\beta}}\\) that minimizes \\(\\|\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}\\|^2\\). Setting the gradient to zero yields the <em>normal equations</em>, which have a clean closed-form solution when \\(\\mathbf{X}\\) has full column rank.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 1.4 (OLS Criterion)</div>
                    <div class="env-body">
                        <p>The <strong>OLS objective function</strong> is</p>
                        \\[
                            S(\\boldsymbol{\\beta}) = (\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta})^\\top (\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}) = \\sum_{i=1}^n \\left(y_i - \\mathbf{x}_i^\\top \\boldsymbol{\\beta}\\right)^2,
                        \\]
                        <p>where \\(\\mathbf{x}_i^\\top\\) is the \\(i\\)-th row of \\(\\mathbf{X}\\). The OLS estimator is \\(\\hat{\\boldsymbol{\\beta}} = \\arg\\min_{\\boldsymbol{\\beta}} S(\\boldsymbol{\\beta})\\).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 1.1 (Normal Equations)</div>
                    <div class="env-body">
                        <p>If \\(\\mathbf{X}\\) has full column rank (i.e., \\(\\operatorname{rank}(\\mathbf{X}) = p + 1\\)), the unique minimizer of \\(S(\\boldsymbol{\\beta})\\) is</p>
                        \\[
                            \\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^\\top \\mathbf{X})^{-1} \\mathbf{X}^\\top \\mathbf{y},
                        \\]
                        <p>obtained by solving the <strong>normal equations</strong> \\(\\mathbf{X}^\\top \\mathbf{X} \\hat{\\boldsymbol{\\beta}} = \\mathbf{X}^\\top \\mathbf{y}\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Expand the objective:</p>
                        \\[
                            S(\\boldsymbol{\\beta}) = \\mathbf{y}^\\top\\mathbf{y} - 2\\boldsymbol{\\beta}^\\top \\mathbf{X}^\\top \\mathbf{y} + \\boldsymbol{\\beta}^\\top \\mathbf{X}^\\top \\mathbf{X} \\boldsymbol{\\beta}.
                        \\]
                        <p>Taking the gradient with respect to \\(\\boldsymbol{\\beta}\\):</p>
                        \\[
                            \\frac{\\partial S}{\\partial \\boldsymbol{\\beta}} = -2\\mathbf{X}^\\top \\mathbf{y} + 2\\mathbf{X}^\\top \\mathbf{X} \\boldsymbol{\\beta}.
                        \\]
                        <p>Setting this equal to \\(\\mathbf{0}\\) gives the normal equations \\(\\mathbf{X}^\\top \\mathbf{X} \\boldsymbol{\\beta} = \\mathbf{X}^\\top \\mathbf{y}\\). Since \\(\\mathbf{X}\\) has full column rank, \\(\\mathbf{X}^\\top \\mathbf{X}\\) is positive definite (hence invertible), and the Hessian \\(2\\mathbf{X}^\\top\\mathbf{X}\\) is positive definite, confirming this is a minimum. The solution is \\(\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{y}\\).</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 1.5 (Fitted Values and Residuals)</div>
                    <div class="env-body">
                        <p>The <strong>fitted values</strong> are \\(\\hat{\\mathbf{y}} = \\mathbf{X}\\hat{\\boldsymbol{\\beta}} = \\mathbf{H}\\mathbf{y}\\). The <strong>residual vector</strong> is \\(\\mathbf{e} = \\mathbf{y} - \\hat{\\mathbf{y}} = (\\mathbf{I} - \\mathbf{H})\\mathbf{y}\\). The <strong>residual sum of squares</strong> is</p>
                        \\[
                            \\text{RSS} = \\mathbf{e}^\\top \\mathbf{e} = \\mathbf{y}^\\top(\\mathbf{I} - \\mathbf{H})\\mathbf{y}.
                        \\]
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 1.2 (Computing OLS by Hand)</div>
                    <div class="env-body">
                        <p>For a model with a single predictor (\\(p = 1\\)), we have \\(\\mathbf{X}^\\top\\mathbf{X} = \\begin{pmatrix} n & \\sum x_i \\\\ \\sum x_i & \\sum x_i^2 \\end{pmatrix}\\) and \\(\\mathbf{X}^\\top\\mathbf{y} = \\begin{pmatrix} \\sum y_i \\\\ \\sum x_i y_i \\end{pmatrix}\\). Inverting the \\(2 \\times 2\\) matrix recovers the familiar simple regression formulas: \\(\\hat{\\beta}_1 = S_{xy} / S_{xx}\\) and \\(\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x}\\).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 1.2 (Unbiased Estimate of \\(\\sigma^2\\))</div>
                    <div class="env-body">
                        <p>An unbiased estimator of the error variance is</p>
                        \\[
                            \\hat{\\sigma}^2 = \\frac{\\text{RSS}}{n - p - 1} = \\frac{\\mathbf{e}^\\top \\mathbf{e}}{n - p - 1},
                        \\]
                        <p>where \\(n - p - 1\\) is the residual degrees of freedom. Under the normality assumption \\(\\boldsymbol{\\varepsilon} \\sim N(\\mathbf{0}, \\sigma^2 \\mathbf{I})\\), we have \\(\\text{RSS}/\\sigma^2 \\sim \\chi^2_{n-p-1}\\).</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Given the design matrix \\(\\mathbf{X} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\\\ 1 & 3 \\end{pmatrix}\\) and response \\(\\mathbf{y} = \\begin{pmatrix} 2 \\\\ 4 \\\\ 5 \\end{pmatrix}\\), compute \\(\\mathbf{X}^\\top\\mathbf{X}\\), \\(\\mathbf{X}^\\top\\mathbf{y}\\), and the OLS estimate \\(\\hat{\\boldsymbol{\\beta}}\\).',
                    hint: 'Compute the matrix products directly. Then invert the \\(2 \\times 2\\) matrix \\(\\mathbf{X}^\\top\\mathbf{X}\\).',
                    solution: 'We compute \\(\\mathbf{X}^\\top\\mathbf{X} = \\begin{pmatrix} 3 & 6 \\\\ 6 & 14 \\end{pmatrix}\\) and \\(\\mathbf{X}^\\top\\mathbf{y} = \\begin{pmatrix} 11 \\\\ 25 \\end{pmatrix}\\). The inverse is \\((\\mathbf{X}^\\top\\mathbf{X})^{-1} = \\frac{1}{3 \\cdot 14 - 36} \\begin{pmatrix} 14 & -6 \\\\ -6 & 3 \\end{pmatrix} = \\frac{1}{6} \\begin{pmatrix} 14 & -6 \\\\ -6 & 3 \\end{pmatrix}\\). Therefore \\(\\hat{\\boldsymbol{\\beta}} = \\frac{1}{6}\\begin{pmatrix} 14 \\cdot 11 - 6 \\cdot 25 \\\\ -6 \\cdot 11 + 3 \\cdot 25 \\end{pmatrix} = \\frac{1}{6}\\begin{pmatrix} 4 \\\\ 9 \\end{pmatrix} = \\begin{pmatrix} 2/3 \\\\ 3/2 \\end{pmatrix}\\). So \\(\\hat{\\beta}_0 = 2/3\\) and \\(\\hat{\\beta}_1 = 3/2\\).'
                },
                {
                    question: 'Why does \\(\\hat{\\sigma}^2 = \\text{RSS}/(n - p - 1)\\) use \\(n - p - 1\\) rather than \\(n\\) in the denominator? Provide an intuitive and a formal explanation.',
                    hint: 'Think about degrees of freedom: how many independent pieces of information remain after estimating \\(p+1\\) parameters?',
                    solution: 'Intuitively, we lose \\(p + 1\\) degrees of freedom by estimating \\(\\hat{\\boldsymbol{\\beta}}\\), leaving \\(n - p - 1\\) independent residuals. Formally, the residual vector \\(\\mathbf{e} = (\\mathbf{I} - \\mathbf{H})\\mathbf{y}\\) lies in a subspace of dimension \\(n - p - 1\\) because \\(\\operatorname{rank}(\\mathbf{I} - \\mathbf{H}) = \\operatorname{tr}(\\mathbf{I} - \\mathbf{H}) = n - (p+1)\\). Under the model assumptions, \\(E[\\text{RSS}] = \\sigma^2(n - p - 1)\\), so dividing by \\(n - p - 1\\) gives an unbiased estimator. Dividing by \\(n\\) would systematically underestimate \\(\\sigma^2\\).'
                },
                {
                    question: 'Show that the OLS estimator can be written as \\(\\hat{\\boldsymbol{\\beta}} = \\boldsymbol{\\beta} + (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\boldsymbol{\\varepsilon}\\). Use this to verify that \\(\\hat{\\boldsymbol{\\beta}}\\) is unbiased.',
                    hint: 'Substitute \\(\\mathbf{y} = \\mathbf{X}\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}\\) into the OLS formula.',
                    solution: 'Substituting \\(\\mathbf{y} = \\mathbf{X}\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}\\): \\(\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top(\\mathbf{X}\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}) = (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{X}\\boldsymbol{\\beta} + (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\boldsymbol{\\varepsilon} = \\boldsymbol{\\beta} + (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\boldsymbol{\\varepsilon}\\). Taking expectations and using \\(E[\\boldsymbol{\\varepsilon}] = \\mathbf{0}\\): \\(E[\\hat{\\boldsymbol{\\beta}}] = \\boldsymbol{\\beta} + (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top \\cdot \\mathbf{0} = \\boldsymbol{\\beta}\\). Therefore \\(\\hat{\\boldsymbol{\\beta}}\\) is unbiased.'
                }
            ]
        },

        // ===== SECTION 3: Properties of OLS Estimators =====
        {
            id: 'ch01-sec03',
            title: 'Properties of OLS Estimators',
            content: `
                <h2>Properties of OLS Estimators</h2>

                <div class="env-block intuition">
                    <div class="env-title">Why OLS?</div>
                    <div class="env-body">
                        <p>There are infinitely many linear unbiased estimators of \\(\\boldsymbol{\\beta}\\). Why prefer OLS? The Gauss-Markov theorem answers this definitively: among all linear unbiased estimators, OLS has the smallest variance. This is a remarkably strong optimality result that requires only first- and second-moment assumptions on the errors, not normality.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 1.3 (Covariance of OLS Estimator)</div>
                    <div class="env-body">
                        <p>Under the model \\(\\mathbf{y} = \\mathbf{X}\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}\\) with \\(\\operatorname{Cov}(\\boldsymbol{\\varepsilon}) = \\sigma^2 \\mathbf{I}\\), the covariance matrix of \\(\\hat{\\boldsymbol{\\beta}}\\) is</p>
                        \\[
                            \\operatorname{Cov}(\\hat{\\boldsymbol{\\beta}}) = \\sigma^2 (\\mathbf{X}^\\top \\mathbf{X})^{-1}.
                        \\]
                        <p>In particular, \\(\\operatorname{Var}(\\hat{\\beta}_j) = \\sigma^2 [(\\mathbf{X}^\\top\\mathbf{X})^{-1}]_{jj}\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Since \\(\\hat{\\boldsymbol{\\beta}} = \\boldsymbol{\\beta} + (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\boldsymbol{\\varepsilon}\\) (from Section 2), we have</p>
                        \\[
                            \\operatorname{Cov}(\\hat{\\boldsymbol{\\beta}}) = (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top \\operatorname{Cov}(\\boldsymbol{\\varepsilon}) \\, \\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1} = \\sigma^2 (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1} = \\sigma^2(\\mathbf{X}^\\top\\mathbf{X})^{-1}.
                        \\]
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 1.4 (Gauss-Markov Theorem)</div>
                    <div class="env-body">
                        <p>Under the assumptions \\(E[\\boldsymbol{\\varepsilon}] = \\mathbf{0}\\) and \\(\\operatorname{Cov}(\\boldsymbol{\\varepsilon}) = \\sigma^2\\mathbf{I}\\), the OLS estimator \\(\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{y}\\) is the <strong>Best Linear Unbiased Estimator (BLUE)</strong>. That is, for any linear unbiased estimator \\(\\tilde{\\boldsymbol{\\beta}} = \\mathbf{C}\\mathbf{y}\\) with \\(E[\\tilde{\\boldsymbol{\\beta}}] = \\boldsymbol{\\beta}\\), we have</p>
                        \\[
                            \\operatorname{Cov}(\\tilde{\\boldsymbol{\\beta}}) - \\operatorname{Cov}(\\hat{\\boldsymbol{\\beta}}) \\succeq \\mathbf{0} \\quad \\text{(positive semi-definite)}.
                        \\]
                        <p>In particular, \\(\\operatorname{Var}(\\mathbf{a}^\\top\\tilde{\\boldsymbol{\\beta}}) \\geq \\operatorname{Var}(\\mathbf{a}^\\top\\hat{\\boldsymbol{\\beta}})\\) for every \\(\\mathbf{a} \\in \\mathbb{R}^{p+1}\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof (Sketch)</div>
                    <div class="env-body">
                        <p>Let \\(\\tilde{\\boldsymbol{\\beta}} = \\mathbf{C}\\mathbf{y}\\) be any linear unbiased estimator. Write \\(\\mathbf{C} = (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top + \\mathbf{D}\\) where \\(\\mathbf{D}\\) captures the deviation from the OLS solution. Unbiasedness requires \\(\\mathbf{C}\\mathbf{X} = \\mathbf{I}\\), which implies \\(\\mathbf{D}\\mathbf{X} = \\mathbf{0}\\). Then</p>
                        \\[
                            \\operatorname{Cov}(\\tilde{\\boldsymbol{\\beta}}) = \\sigma^2 \\mathbf{C}\\mathbf{C}^\\top = \\sigma^2(\\mathbf{X}^\\top\\mathbf{X})^{-1} + \\sigma^2 \\mathbf{D}\\mathbf{D}^\\top,
                        \\]
                        <p>where the cross terms vanish because \\(\\mathbf{D}\\mathbf{X} = \\mathbf{0}\\). Since \\(\\mathbf{D}\\mathbf{D}^\\top \\succeq \\mathbf{0}\\), we conclude \\(\\operatorname{Cov}(\\tilde{\\boldsymbol{\\beta}}) \\succeq \\operatorname{Cov}(\\hat{\\boldsymbol{\\beta}})\\).</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Normality and Efficiency)</div>
                    <div class="env-body">
                        <p>When we additionally assume \\(\\boldsymbol{\\varepsilon} \\sim N(\\mathbf{0}, \\sigma^2\\mathbf{I})\\), the OLS estimator coincides with the maximum likelihood estimator and achieves the Cramer-Rao lower bound. In this case, \\(\\hat{\\boldsymbol{\\beta}} \\sim N(\\boldsymbol{\\beta}, \\sigma^2(\\mathbf{X}^\\top\\mathbf{X})^{-1})\\), and \\(\\hat{\\boldsymbol{\\beta}}\\) is the best (minimum variance) among all unbiased estimators, not just linear ones.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 1.6 (\\(R^2\\) and Adjusted \\(R^2\\))</div>
                    <div class="env-body">
                        <p>The <strong>coefficient of determination</strong> is</p>
                        \\[
                            R^2 = 1 - \\frac{\\text{RSS}}{\\text{TSS}} = 1 - \\frac{\\sum_{i=1}^n (y_i - \\hat{y}_i)^2}{\\sum_{i=1}^n (y_i - \\bar{y})^2},
                        \\]
                        <p>which measures the proportion of variance in \\(\\mathbf{y}\\) explained by the model. Since \\(R^2\\) can only increase when adding predictors, the <strong>adjusted \\(R^2\\)</strong> penalizes model complexity:</p>
                        \\[
                            R^2_{\\text{adj}} = 1 - \\frac{\\text{RSS}/(n-p-1)}{\\text{TSS}/(n-1)} = 1 - \\frac{n-1}{n-p-1}(1 - R^2).
                        \\]
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch01-gauss-markov-demo',
                    title: 'Gauss-Markov Theorem: OLS vs Other Linear Estimators',
                    description: 'Compare the sampling variance of the OLS estimator with alternative linear unbiased estimators. Each trial generates new data and estimates coefficients. The OLS estimator (blue) always has the tightest sampling distribution.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 40, originX: 280, originY: 200 });

                        var nTrials = 500;
                        var nObs = 30;
                        var trueB0 = 1.0, trueB1 = 2.0;
                        var sigma = 2.0;

                        function runSimulation() {
                            var olsEstimates = [];
                            var altEstimates = [];

                            for (var t = 0; t < nTrials; t++) {
                                // Generate data
                                var xVals = [];
                                var yVals = [];
                                for (var i = 0; i < nObs; i++) {
                                    var xi = (i + 1) / nObs * 5;
                                    xVals.push(xi);
                                    yVals.push(trueB0 + trueB1 * xi + VizEngine.randomNormal(0, sigma));
                                }

                                // OLS estimate of beta1
                                var mx = VizEngine.mean(xVals);
                                var my = VizEngine.mean(yVals);
                                var sxy = 0, sxx = 0;
                                for (var i = 0; i < nObs; i++) {
                                    sxy += (xVals[i] - mx) * (yVals[i] - my);
                                    sxx += (xVals[i] - mx) * (xVals[i] - mx);
                                }
                                var olsB1 = sxy / sxx;
                                olsEstimates.push(olsB1);

                                // Alternative linear unbiased estimator (weighted with non-optimal weights)
                                // Use w_i = 1 + 0.5*sin(2*pi*i/n), then normalize for unbiasedness
                                var wSum = 0, wxSum = 0, wySum = 0;
                                var weights = [];
                                for (var i = 0; i < nObs; i++) {
                                    var w = 1 + 0.5 * Math.sin(2 * Math.PI * i / nObs);
                                    weights.push(w);
                                    wSum += w;
                                    wxSum += w * xVals[i];
                                    wySum += w * yVals[i];
                                }
                                var wmx = wxSum / wSum;
                                var wmy = wySum / wSum;
                                var wsxy = 0, wsxx = 0;
                                for (var i = 0; i < nObs; i++) {
                                    wsxy += weights[i] * (xVals[i] - wmx) * (yVals[i] - wmy);
                                    wsxx += weights[i] * (xVals[i] - wmx) * (xVals[i] - wmx);
                                }
                                var altB1 = wsxy / wsxx;
                                altEstimates.push(altB1);
                            }

                            return { ols: olsEstimates, alt: altEstimates };
                        }

                        function drawResults(results) {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Compute histograms
                            var binMin = 0.5, binMax = 3.5;
                            var numBins = 40;
                            var binWidth = (binMax - binMin) / numBins;

                            function makeHist(arr) {
                                var counts = new Array(numBins).fill(0);
                                for (var i = 0; i < arr.length; i++) {
                                    var bin = Math.floor((arr[i] - binMin) / binWidth);
                                    if (bin >= 0 && bin < numBins) counts[bin]++;
                                }
                                var maxCount = Math.max.apply(null, counts);
                                return { counts: counts, maxCount: maxCount };
                            }

                            var olsHist = makeHist(results.ols);
                            var altHist = makeHist(results.alt);
                            var globalMax = Math.max(olsHist.maxCount, altHist.maxCount);

                            // Axes
                            var leftMargin = 60;
                            var bottomMargin = 50;
                            var plotWidth = viz.width - leftMargin - 30;
                            var plotHeight = viz.height - bottomMargin - 50;
                            var plotTop = 40;

                            // Draw axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(leftMargin, plotTop);
                            ctx.lineTo(leftMargin, plotTop + plotHeight);
                            ctx.lineTo(leftMargin + plotWidth, plotTop + plotHeight);
                            ctx.stroke();

                            // X-axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var v = 0.5; v <= 3.5; v += 0.5) {
                                var xp = leftMargin + (v - binMin) / (binMax - binMin) * plotWidth;
                                ctx.fillText(v.toFixed(1), xp, plotTop + plotHeight + 5);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(xp, plotTop);
                                ctx.lineTo(xp, plotTop + plotHeight);
                                ctx.stroke();
                            }

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('Estimated slope coefficient', leftMargin + plotWidth / 2, plotTop + plotHeight + 25);

                            // True value line
                            var trueXp = leftMargin + (trueB1 - binMin) / (binMax - binMin) * plotWidth;
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(trueXp, plotTop);
                            ctx.lineTo(trueXp, plotTop + plotHeight);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw histograms
                            var bw = plotWidth / numBins;
                            for (var b = 0; b < numBins; b++) {
                                var xp = leftMargin + b * bw;

                                // Alternative estimator (behind)
                                if (altHist.counts[b] > 0) {
                                    var h1 = (altHist.counts[b] / globalMax) * plotHeight * 0.85;
                                    ctx.fillStyle = viz.colors.orange + '55';
                                    ctx.fillRect(xp, plotTop + plotHeight - h1, bw - 1, h1);
                                    ctx.strokeStyle = viz.colors.orange + '88';
                                    ctx.lineWidth = 0.5;
                                    ctx.strokeRect(xp, plotTop + plotHeight - h1, bw - 1, h1);
                                }

                                // OLS estimator (in front)
                                if (olsHist.counts[b] > 0) {
                                    var h2 = (olsHist.counts[b] / globalMax) * plotHeight * 0.85;
                                    ctx.fillStyle = viz.colors.blue + '66';
                                    ctx.fillRect(xp + 1, plotTop + plotHeight - h2, bw - 2, h2);
                                    ctx.strokeStyle = viz.colors.blue + 'aa';
                                    ctx.lineWidth = 0.5;
                                    ctx.strokeRect(xp + 1, plotTop + plotHeight - h2, bw - 2, h2);
                                }
                            }

                            // Compute variances
                            var olsVar = VizEngine.sampleVariance(results.ols);
                            var altVar = VizEngine.sampleVariance(results.alt);

                            // Legend
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';

                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(leftMargin + 10, plotTop + 5, 14, 10);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('OLS (var = ' + olsVar.toFixed(4) + ')', leftMargin + 30, plotTop + 14);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(leftMargin + 10, plotTop + 22, 14, 10);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Alt. linear unbiased (var = ' + altVar.toFixed(4) + ')', leftMargin + 30, plotTop + 31);

                            ctx.fillStyle = viz.colors.yellow;
                            ctx.fillText('--- True value = ' + trueB1.toFixed(1), leftMargin + 10, plotTop + 48);

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Sampling Distributions (' + nTrials + ' simulations, n = ' + nObs + ')', viz.width / 2, 18);
                        }

                        var results = runSimulation();
                        drawResults(results);

                        VizEngine.createButton(controls, 'New Simulation', function() {
                            results = runSimulation();
                            drawResults(results);
                        });

                        VizEngine.createSlider(controls, 'Noise (sigma)', 0.5, 5.0, sigma, 0.5, function(v) {
                            sigma = v;
                            results = runSimulation();
                            drawResults(results);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Derive the covariance matrix \\(\\operatorname{Cov}(\\hat{\\boldsymbol{\\beta}}) = \\sigma^2(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\) from the representation \\(\\hat{\\boldsymbol{\\beta}} = \\boldsymbol{\\beta} + (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\boldsymbol{\\varepsilon}\\).',
                    hint: 'Use the formula \\(\\operatorname{Cov}(\\mathbf{A}\\mathbf{z}) = \\mathbf{A}\\operatorname{Cov}(\\mathbf{z})\\mathbf{A}^\\top\\) with \\(\\mathbf{A} = (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\) and \\(\\mathbf{z} = \\boldsymbol{\\varepsilon}\\).',
                    solution: 'Let \\(\\mathbf{A} = (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\). Then \\(\\hat{\\boldsymbol{\\beta}} - \\boldsymbol{\\beta} = \\mathbf{A}\\boldsymbol{\\varepsilon}\\), so \\(\\operatorname{Cov}(\\hat{\\boldsymbol{\\beta}}) = \\mathbf{A}\\operatorname{Cov}(\\boldsymbol{\\varepsilon})\\mathbf{A}^\\top = \\sigma^2 \\mathbf{A}\\mathbf{A}^\\top = \\sigma^2 (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1} = \\sigma^2 (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\). Note the key simplification \\(\\mathbf{X}^\\top\\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1} = \\mathbf{I}\\).'
                },
                {
                    question: 'In the Gauss-Markov theorem proof, why does the constraint \\(\\mathbf{D}\\mathbf{X} = \\mathbf{0}\\) cause the cross terms to vanish when computing \\(\\operatorname{Cov}(\\tilde{\\boldsymbol{\\beta}})\\)?',
                    hint: 'Expand \\(\\mathbf{C}\\mathbf{C}^\\top\\) where \\(\\mathbf{C} = \\mathbf{A} + \\mathbf{D}\\) with \\(\\mathbf{A} = (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\).',
                    solution: 'We have \\(\\mathbf{C}\\mathbf{C}^\\top = (\\mathbf{A} + \\mathbf{D})(\\mathbf{A} + \\mathbf{D})^\\top = \\mathbf{A}\\mathbf{A}^\\top + \\mathbf{A}\\mathbf{D}^\\top + \\mathbf{D}\\mathbf{A}^\\top + \\mathbf{D}\\mathbf{D}^\\top\\). The cross term is \\(\\mathbf{D}\\mathbf{A}^\\top = \\mathbf{D}\\mathbf{X}(\\mathbf{X}^\\top\\mathbf{X})^{-1}\\). Since \\(\\mathbf{D}\\mathbf{X} = \\mathbf{0}\\), this equals \\(\\mathbf{0}\\). Similarly \\(\\mathbf{A}\\mathbf{D}^\\top = (\\mathbf{D}\\mathbf{A}^\\top)^\\top = \\mathbf{0}\\). Therefore \\(\\operatorname{Cov}(\\tilde{\\boldsymbol{\\beta}}) = \\sigma^2(\\mathbf{A}\\mathbf{A}^\\top + \\mathbf{D}\\mathbf{D}^\\top) = \\operatorname{Cov}(\\hat{\\boldsymbol{\\beta}}) + \\sigma^2\\mathbf{D}\\mathbf{D}^\\top \\succeq \\operatorname{Cov}(\\hat{\\boldsymbol{\\beta}})\\).'
                },
                {
                    question: 'A model with \\(p = 8\\) predictors and \\(n = 50\\) observations yields \\(R^2 = 0.72\\). Compute the adjusted \\(R^2\\). Would you be concerned about overfitting?',
                    hint: 'Use the formula \\(R^2_{\\text{adj}} = 1 - \\frac{n-1}{n-p-1}(1 - R^2)\\).',
                    solution: 'We compute \\(R^2_{\\text{adj}} = 1 - \\frac{49}{41}(1 - 0.72) = 1 - \\frac{49}{41} \\times 0.28 = 1 - 0.3346 = 0.6654\\). The adjusted \\(R^2\\) is noticeably lower than the raw \\(R^2\\) (0.67 vs 0.72), indicating that the penalty for 8 predictors is meaningful. With \\(n/p \\approx 6\\), this is a moderately concerning ratio; a common guideline suggests at least 10-20 observations per predictor. The gap between \\(R^2\\) and \\(R^2_{\\text{adj}}\\) suggests some of the predictors may not be contributing meaningfully.'
                }
            ]
        },

        // ===== SECTION 4: Hypothesis Testing: t-Tests and F-Tests =====
        {
            id: 'ch01-sec04',
            title: 'Hypothesis Testing: t-Tests and F-Tests',
            content: `
                <h2>Hypothesis Testing: t-Tests and F-Tests</h2>

                <div class="env-block intuition">
                    <div class="env-title">From Estimation to Inference</div>
                    <div class="env-body">
                        <p>Having estimated \\(\\hat{\\boldsymbol{\\beta}}\\), the natural next question is: which coefficients are "significantly" different from zero? We develop two testing frameworks. The <strong>t-test</strong> tests individual coefficients, while the <strong>F-test</strong> tests groups of coefficients simultaneously. Both require the normality assumption \\(\\boldsymbol{\\varepsilon} \\sim N(\\mathbf{0}, \\sigma^2\\mathbf{I})\\).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 1.5 (Distribution of Individual Coefficients)</div>
                    <div class="env-body">
                        <p>Under the normal linear model \\(\\mathbf{y} = \\mathbf{X}\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}\\) with \\(\\boldsymbol{\\varepsilon} \\sim N(\\mathbf{0}, \\sigma^2\\mathbf{I})\\), each coefficient estimator satisfies</p>
                        \\[
                            \\hat{\\beta}_j \\sim N\\bigl(\\beta_j, \\, \\sigma^2 c_{jj}\\bigr), \\quad \\text{where } c_{jj} = [(\\mathbf{X}^\\top\\mathbf{X})^{-1}]_{jj}.
                        \\]
                        <p>Since \\(\\sigma^2\\) is unknown and replaced by \\(\\hat{\\sigma}^2\\), the <strong>t-statistic</strong></p>
                        \\[
                            t_j = \\frac{\\hat{\\beta}_j - \\beta_{j,0}}{\\operatorname{se}(\\hat{\\beta}_j)}, \\quad \\operatorname{se}(\\hat{\\beta}_j) = \\hat{\\sigma}\\sqrt{c_{jj}},
                        \\]
                        <p>follows a \\(t_{n-p-1}\\) distribution under \\(H_0: \\beta_j = \\beta_{j,0}\\).</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 1.7 (Confidence Intervals)</div>
                    <div class="env-body">
                        <p>A \\((1-\\alpha)\\times 100\\%\\) confidence interval for \\(\\beta_j\\) is</p>
                        \\[
                            \\hat{\\beta}_j \\pm t_{n-p-1, \\alpha/2} \\cdot \\operatorname{se}(\\hat{\\beta}_j),
                        \\]
                        <p>where \\(t_{n-p-1, \\alpha/2}\\) is the upper \\(\\alpha/2\\) quantile of the \\(t\\)-distribution with \\(n-p-1\\) degrees of freedom.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 1.6 (F-Test for Nested Models)</div>
                    <div class="env-body">
                        <p>Consider testing \\(H_0: \\beta_{q+1} = \\beta_{q+2} = \\cdots = \\beta_p = 0\\) (the last \\(p - q\\) coefficients are zero). Let \\(\\text{RSS}_0\\) be the RSS from the reduced model (with \\(q\\) predictors) and \\(\\text{RSS}_1\\) from the full model (with \\(p\\) predictors). The <strong>F-statistic</strong> is</p>
                        \\[
                            F = \\frac{(\\text{RSS}_0 - \\text{RSS}_1) / (p - q)}{\\text{RSS}_1 / (n - p - 1)}.
                        \\]
                        <p>Under \\(H_0\\), \\(F \\sim F_{p-q, \\, n-p-1}\\). A large value of \\(F\\) provides evidence against \\(H_0\\).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Overall F-Test)</div>
                    <div class="env-body">
                        <p>When \\(q = 0\\) (the reduced model is intercept-only), the F-statistic tests \\(H_0: \\beta_1 = \\beta_2 = \\cdots = \\beta_p = 0\\). This is the <strong>overall F-test</strong> appearing in standard regression output, and is equivalent to testing \\(R^2 = 0\\). The relationship is</p>
                        \\[
                            F = \\frac{R^2 / p}{(1 - R^2)/(n - p - 1)}.
                        \\]
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 1.3 (Individual t-Test vs. Overall F-Test)</div>
                    <div class="env-body">
                        <p>A regression with \\(p = 3\\) predictors and \\(n = 50\\) yields \\(R^2 = 0.45\\). The overall F-statistic is \\(F = \\frac{0.45/3}{0.55/46} = \\frac{0.15}{0.01196} = 12.54\\). Comparing to \\(F_{3,46}\\) at the 5% level (critical value \\(\\approx 2.81\\)), we strongly reject the null that all slopes are zero. However, individual t-tests might show that not all predictors are significant, especially if some are correlated.</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning (Multiple Testing)</div>
                    <div class="env-body">
                        <p>When testing many individual coefficients, performing \\(p\\) separate t-tests at level \\(\\alpha\\) inflates the family-wise error rate. The probability of at least one false rejection is \\(1 - (1-\\alpha)^p\\), which grows rapidly with \\(p\\). For testing a group of coefficients, always prefer the F-test over multiple t-tests. For large \\(p\\), consider corrections (Bonferroni, Holm) or regularization approaches.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'In a regression with \\(n = 40\\) and \\(p = 3\\), you obtain \\(\\hat{\\beta}_2 = 1.85\\) with \\(\\operatorname{se}(\\hat{\\beta}_2) = 0.62\\). Test \\(H_0: \\beta_2 = 0\\) at the 5% significance level. Construct a 95% confidence interval.',
                    hint: 'The degrees of freedom are \\(n - p - 1 = 36\\). Use \\(t_{36, 0.025} \\approx 2.028\\).',
                    solution: 'The t-statistic is \\(t = 1.85 / 0.62 = 2.984\\). With \\(df = 36\\) and \\(t_{36, 0.025} \\approx 2.028\\), we have \\(|t| = 2.984 > 2.028\\), so we reject \\(H_0\\) at the 5% level. The 95% confidence interval is \\(1.85 \\pm 2.028 \\times 0.62 = 1.85 \\pm 1.257 = (0.593, 3.107)\\). Since 0 is not in the interval, this is consistent with the rejection.'
                },
                {
                    question: 'Prove that the square of the t-statistic for testing a single coefficient equals the F-statistic for the corresponding nested model comparison (dropping one predictor).',
                    hint: 'The F-statistic for dropping one predictor has \\(p - q = 1\\) in the numerator.',
                    solution: 'When \\(p - q = 1\\), the F-statistic is \\(F = \\frac{(\\text{RSS}_0 - \\text{RSS}_1)/1}{\\text{RSS}_1/(n-p-1)} = \\frac{\\text{RSS}_0 - \\text{RSS}_1}{\\hat{\\sigma}^2}\\). It is a standard result that \\(\\text{RSS}_0 - \\text{RSS}_1 = \\hat{\\beta}_j^2 / c_{jj}\\) where \\(c_{jj} = [(\\mathbf{X}^\\top\\mathbf{X})^{-1}]_{jj}\\). Therefore \\(F = \\frac{\\hat{\\beta}_j^2}{\\hat{\\sigma}^2 c_{jj}} = \\left(\\frac{\\hat{\\beta}_j}{\\hat{\\sigma}\\sqrt{c_{jj}}}\\right)^2 = t_j^2\\). This is consistent with the general result that \\(t_\\nu^2 \\sim F_{1, \\nu}\\).'
                },
                {
                    question: 'A full model with 6 predictors has \\(\\text{RSS}_1 = 120\\) with \\(n = 50\\). A reduced model dropping 3 predictors has \\(\\text{RSS}_0 = 160\\). Compute the F-statistic and determine whether the 3 dropped predictors are jointly significant at the 5% level.',
                    hint: 'The F-statistic has \\(p - q = 3\\) numerator df and \\(n - p - 1 = 43\\) denominator df. The critical value \\(F_{3,43,0.05} \\approx 2.82\\).',
                    solution: 'The F-statistic is \\(F = \\frac{(160 - 120)/3}{120/43} = \\frac{40/3}{120/43} = \\frac{13.333}{2.791} = 4.78\\). Since \\(F = 4.78 > F_{3,43,0.05} \\approx 2.82\\), we reject \\(H_0\\) and conclude that the 3 dropped predictors are jointly significant at the 5% level. The increase in RSS from 120 to 160 (a 33% increase) when dropping only 3 of 6 predictors is substantial.'
                }
            ]
        },

        // ===== SECTION 5: Multicollinearity and VIF =====
        {
            id: 'ch01-sec05',
            title: 'Multicollinearity and VIF',
            content: `
                <h2>Multicollinearity and VIF</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Problem of Correlated Predictors</div>
                    <div class="env-body">
                        <p>When predictors are highly correlated, the matrix \\(\\mathbf{X}^\\top\\mathbf{X}\\) is nearly singular. While OLS still works mathematically, the estimated coefficients become very sensitive to small changes in the data. Individual coefficient estimates have inflated standard errors, even though the overall model may fit well. This is the phenomenon of <strong>multicollinearity</strong>.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 1.8 (Multicollinearity)</div>
                    <div class="env-body">
                        <p><strong>Multicollinearity</strong> refers to the situation where some predictor variables are approximately linearly dependent. Formally, there exist constants \\(a_0, a_1, \\dots, a_p\\) (not all zero) such that \\(a_0 + a_1 x_{i1} + \\cdots + a_p x_{ip} \\approx 0\\) for all \\(i\\). Perfect multicollinearity (exact linear dependence) makes \\(\\mathbf{X}^\\top\\mathbf{X}\\) singular; near-multicollinearity makes it ill-conditioned.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 1.7 (Variance Inflation)</div>
                    <div class="env-body">
                        <p>Denote by \\(R_j^2\\) the coefficient of determination from regressing the \\(j\\)-th predictor on all other predictors. Then</p>
                        \\[
                            \\operatorname{Var}(\\hat{\\beta}_j) = \\frac{\\sigma^2}{\\sum_{i=1}^n (x_{ij} - \\bar{x}_j)^2} \\cdot \\frac{1}{1 - R_j^2}.
                        \\]
                        <p>The first factor is the variance when \\(x_j\\) is the <em>only</em> predictor. The second factor shows how multicollinearity inflates the variance.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 1.9 (Variance Inflation Factor)</div>
                    <div class="env-body">
                        <p>The <strong>Variance Inflation Factor</strong> for the \\(j\\)-th predictor is</p>
                        \\[
                            \\text{VIF}_j = \\frac{1}{1 - R_j^2},
                        \\]
                        <p>where \\(R_j^2\\) is obtained by regressing \\(x_j\\) on all other predictors. A VIF of 1 indicates no collinearity; VIF > 5 suggests moderate collinearity; VIF > 10 indicates severe collinearity warranting attention.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Consequences and Remedies)</div>
                    <div class="env-body">
                        <p>High multicollinearity causes:</p>
                        <ul>
                            <li>Large standard errors for individual coefficients, making them insignificant even when the group is jointly significant.</li>
                            <li>Unstable coefficient estimates: small data changes lead to large swings in \\(\\hat{\\beta}_j\\).</li>
                            <li>Difficulty interpreting individual coefficients ("the effect of \\(x_j\\) holding others constant" is ill-defined if \\(x_j\\) cannot vary independently).</li>
                        </ul>
                        <p>Remedies include: removing redundant predictors, combining correlated predictors via PCA, using ridge regression (Chapter 20), or collecting more data with greater predictor variation.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 1.4 (Height and Arm Span)</div>
                    <div class="env-body">
                        <p>Predicting weight from height and arm span (correlation \\(\\approx 0.95\\)). Regressing arm span on height gives \\(R_j^2 = 0.90\\), so \\(\\text{VIF} = 1/(1-0.90) = 10\\). The variance of each coefficient estimate is inflated by a factor of 10 compared to what it would be if the predictors were uncorrelated. Individual t-tests may show neither predictor is significant, even though the F-test for the overall model is highly significant.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch01-multicollinearity-vif',
                    title: 'Multicollinearity and Inflated Variance',
                    description: 'See how increasing correlation between two predictors inflates the variance of coefficient estimates. As correlation grows, the sampling distribution of the OLS slope becomes wider, even though the model overall may still fit well.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 1, originX: 0, originY: 0 });

                        var rho = 0.0;
                        var nSim = 400;
                        var nObs = 40;

                        function simulate(corr) {
                            var b1Estimates = [];
                            var b2Estimates = [];

                            for (var t = 0; t < nSim; t++) {
                                // Generate correlated x1, x2
                                var x1Vals = [], x2Vals = [], yVals = [];
                                for (var i = 0; i < nObs; i++) {
                                    var z1 = VizEngine.randomNormal(0, 1);
                                    var z2 = VizEngine.randomNormal(0, 1);
                                    var x1 = z1;
                                    var x2 = corr * z1 + Math.sqrt(1 - corr * corr) * z2;
                                    var y = 1.0 + 2.0 * x1 + 1.5 * x2 + VizEngine.randomNormal(0, 1.5);
                                    x1Vals.push(x1);
                                    x2Vals.push(x2);
                                    yVals.push(y);
                                }

                                // OLS via normal equations for 2 predictors
                                var n = nObs;
                                var s1 = 0, s2 = 0, sy = 0;
                                for (var i = 0; i < n; i++) { s1 += x1Vals[i]; s2 += x2Vals[i]; sy += yVals[i]; }
                                var m1 = s1/n, m2 = s2/n, my = sy/n;

                                var S11 = 0, S12 = 0, S22 = 0, S1y = 0, S2y = 0;
                                for (var i = 0; i < n; i++) {
                                    var d1 = x1Vals[i] - m1, d2 = x2Vals[i] - m2, dy = yVals[i] - my;
                                    S11 += d1*d1; S12 += d1*d2; S22 += d2*d2;
                                    S1y += d1*dy; S2y += d2*dy;
                                }
                                var det = S11*S22 - S12*S12;
                                if (Math.abs(det) < 1e-10) continue;
                                var bhat1 = (S22*S1y - S12*S2y) / det;
                                var bhat2 = (S11*S2y - S12*S1y) / det;
                                b1Estimates.push(bhat1);
                                b2Estimates.push(bhat2);
                            }
                            return { b1: b1Estimates, b2: b2Estimates };
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var results = simulate(rho);

                            // Scatter plot of (b1_hat, b2_hat)
                            var cx = 300, cy = 210;
                            var sc = 40;

                            // Axes through true values
                            var trueB1 = 2.0, trueB2 = 1.5;

                            // Draw grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var g = -4; g <= 8; g++) {
                                var gx = cx + (g - trueB1) * sc;
                                ctx.beginPath(); ctx.moveTo(gx, 30); ctx.lineTo(gx, viz.height - 30); ctx.stroke();
                                var gy = cy - (g - trueB2) * sc;
                                ctx.beginPath(); ctx.moveTo(50, gy); ctx.lineTo(viz.width - 20, gy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(50, cy);
                            ctx.lineTo(viz.width - 20, cy);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(cx, 30);
                            ctx.lineTo(cx, viz.height - 30);
                            ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var g = -2; g <= 6; g++) {
                                var gx = cx + (g - trueB1) * sc;
                                if (gx > 55 && gx < viz.width - 25) {
                                    ctx.fillText(g.toString(), gx, cy + 5);
                                }
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var g = -2; g <= 6; g++) {
                                var gy = cy - (g - trueB2) * sc;
                                if (gy > 35 && gy < viz.height - 35) {
                                    ctx.fillText(g.toString(), cx - 6, gy);
                                }
                            }

                            // Plot estimates
                            for (var i = 0; i < results.b1.length; i++) {
                                var px = cx + (results.b1[i] - trueB1) * sc;
                                var py = cy - (results.b2[i] - trueB2) * sc;
                                ctx.fillStyle = viz.colors.blue + '44';
                                ctx.beginPath();
                                ctx.arc(px, py, 2.5, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // True value marker
                            ctx.fillStyle = viz.colors.red;
                            ctx.beginPath();
                            ctx.arc(cx, cy, 6, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = viz.colors.white;
                            ctx.beginPath();
                            ctx.arc(cx, cy, 2, 0, Math.PI * 2);
                            ctx.fill();

                            // VIF computation
                            var vif = 1 / (1 - rho * rho);
                            var varB1 = VizEngine.sampleVariance(results.b1);
                            var varB2 = VizEngine.sampleVariance(results.b2);

                            // Labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Sampling Distribution of OLS Coefficients', viz.width / 2, 14);

                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('Correlation: ' + rho.toFixed(2), 60, viz.height - 55);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('VIF = ' + vif.toFixed(2), 60, viz.height - 40);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('Var(b1) = ' + varB1.toFixed(3) + '   Var(b2) = ' + varB2.toFixed(3), 60, viz.height - 25);

                            ctx.fillStyle = viz.colors.red;
                            ctx.textAlign = 'right';
                            ctx.fillText('True: (2.0, 1.5)', viz.width - 30, viz.height - 25);

                            ctx.fillStyle = viz.colors.white;
                            ctx.textAlign = 'center';
                            ctx.fillText('b1', viz.width - 30, cy - 5);
                            ctx.fillText('b2', cx + 10, 38);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Correlation (rho)', 0, 0.98, rho, 0.02, function(v) {
                            rho = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Resimulate', function() {
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'If the correlation between two predictors is \\(r = 0.95\\) in a two-predictor model, compute the VIF and explain its practical meaning for the coefficient standard errors.',
                    hint: 'In a two-predictor model, \\(R_j^2 = r^2\\) when regressing one predictor on the other.',
                    solution: 'With \\(r = 0.95\\), we have \\(R_j^2 = 0.95^2 = 0.9025\\). Therefore \\(\\text{VIF} = 1/(1-0.9025) = 1/0.0975 = 10.26\\). This means the standard error of each coefficient is inflated by a factor of \\(\\sqrt{10.26} \\approx 3.2\\) compared to what it would be with uncorrelated predictors. Confidence intervals are 3.2 times wider, and t-statistics are 3.2 times smaller, making it much harder to detect significant effects of individual predictors.'
                },
                {
                    question: 'Explain why the overall F-test can be highly significant while all individual t-tests are insignificant. Under what condition does this paradox arise?',
                    hint: 'Think about what happens when predictors are jointly explanatory but individually redundant.',
                    solution: 'This paradox arises under severe multicollinearity. The F-test evaluates whether the predictors are jointly useful by comparing \\(\\text{RSS}_0\\) (intercept-only) with \\(\\text{RSS}_1\\) (full model). When predictors are highly correlated but collectively explain substantial variance, the F-test will reject. However, each individual t-test asks "does \\(x_j\\) contribute beyond all other predictors?" When \\(x_j\\) is nearly a linear combination of the other predictors, the marginal contribution is small and the inflated standard error (from VIF) makes \\(t_j\\) small. Essentially, each predictor is "explained away" by the others. The condition is high VIF (equivalently, \\(\\mathbf{X}^\\top\\mathbf{X}\\) near-singular) combined with strong collective predictive power.'
                }
            ]
        },

        // ===== SECTION 6: Partial Regression and Added Variable Plots =====
        {
            id: 'ch01-sec06',
            title: 'Partial Regression and Added Variable Plots',
            content: `
                <h2>Partial Regression and Added Variable Plots</h2>

                <div class="env-block intuition">
                    <div class="env-title">Isolating the Unique Effect of a Predictor</div>
                    <div class="env-body">
                        <p>In multiple regression, the coefficient \\(\\hat{\\beta}_j\\) represents the effect of \\(x_j\\) <em>after accounting for</em> all other predictors. But how do we visualize this partial effect in a simple 2D plot? The <strong>added variable plot</strong> (also called partial regression plot) provides exactly this: it shows the unique relationship between \\(y\\) and \\(x_j\\), after removing the influence of all other predictors from both.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 1.8 (Frisch-Waugh-Lovell Theorem)</div>
                    <div class="env-body">
                        <p>Partition the design matrix as \\(\\mathbf{X} = [\\mathbf{X}_1 \\;\\; \\mathbf{X}_2]\\) where \\(\\mathbf{X}_1\\) is \\(n \\times q\\) and \\(\\mathbf{X}_2\\) is \\(n \\times (p+1-q)\\), with corresponding coefficient vectors \\(\\boldsymbol{\\beta}_1\\) and \\(\\boldsymbol{\\beta}_2\\). Let \\(\\mathbf{M}_1 = \\mathbf{I} - \\mathbf{X}_1(\\mathbf{X}_1^\\top\\mathbf{X}_1)^{-1}\\mathbf{X}_1^\\top\\) be the residual-maker that projects off \\(\\mathcal{C}(\\mathbf{X}_1)\\). Then</p>
                        \\[
                            \\hat{\\boldsymbol{\\beta}}_2 = (\\mathbf{X}_2^\\top \\mathbf{M}_1 \\mathbf{X}_2)^{-1} \\mathbf{X}_2^\\top \\mathbf{M}_1 \\mathbf{y}.
                        \\]
                        <p>In words, \\(\\hat{\\boldsymbol{\\beta}}_2\\) from the full regression equals the OLS estimate from regressing the \\(\\mathbf{X}_1\\)-residuals of \\(\\mathbf{y}\\) on the \\(\\mathbf{X}_1\\)-residuals of \\(\\mathbf{X}_2\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>The normal equations for the full model give \\(\\mathbf{X}^\\top\\mathbf{X}\\hat{\\boldsymbol{\\beta}} = \\mathbf{X}^\\top\\mathbf{y}\\). Partitioning:</p>
                        \\[
                            \\begin{pmatrix} \\mathbf{X}_1^\\top\\mathbf{X}_1 & \\mathbf{X}_1^\\top\\mathbf{X}_2 \\\\ \\mathbf{X}_2^\\top\\mathbf{X}_1 & \\mathbf{X}_2^\\top\\mathbf{X}_2 \\end{pmatrix} \\begin{pmatrix} \\hat{\\boldsymbol{\\beta}}_1 \\\\ \\hat{\\boldsymbol{\\beta}}_2 \\end{pmatrix} = \\begin{pmatrix} \\mathbf{X}_1^\\top\\mathbf{y} \\\\ \\mathbf{X}_2^\\top\\mathbf{y} \\end{pmatrix}.
                        \\]
                        <p>From the first block: \\(\\hat{\\boldsymbol{\\beta}}_1 = (\\mathbf{X}_1^\\top\\mathbf{X}_1)^{-1}(\\mathbf{X}_1^\\top\\mathbf{y} - \\mathbf{X}_1^\\top\\mathbf{X}_2\\hat{\\boldsymbol{\\beta}}_2)\\). Substituting into the second block and simplifying (using \\(\\mathbf{M}_1 = \\mathbf{I} - \\mathbf{X}_1(\\mathbf{X}_1^\\top\\mathbf{X}_1)^{-1}\\mathbf{X}_1^\\top\\)):</p>
                        \\[
                            \\mathbf{X}_2^\\top \\mathbf{M}_1 \\mathbf{X}_2 \\hat{\\boldsymbol{\\beta}}_2 = \\mathbf{X}_2^\\top \\mathbf{M}_1 \\mathbf{y},
                        \\]
                        <p>which gives the stated result.</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 1.10 (Added Variable Plot)</div>
                    <div class="env-body">
                        <p>The <strong>added variable plot</strong> (or partial regression plot) for the \\(j\\)-th predictor is the scatter plot of:</p>
                        <ul>
                            <li><strong>x-axis:</strong> residuals from regressing \\(x_j\\) on all other predictors (\\(\\mathbf{M}_{-j}\\mathbf{x}_j\\))</li>
                            <li><strong>y-axis:</strong> residuals from regressing \\(y\\) on all other predictors (\\(\\mathbf{M}_{-j}\\mathbf{y}\\))</li>
                        </ul>
                        <p>By the Frisch-Waugh-Lovell theorem, the slope of the simple regression line through these points equals \\(\\hat{\\beta}_j\\) from the full multiple regression.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Practical Uses)</div>
                    <div class="env-body">
                        <p>Added variable plots serve several diagnostic purposes:</p>
                        <ul>
                            <li><strong>Visualizing partial effects:</strong> the slope shows \\(\\hat{\\beta}_j\\) and the scatter shows the precision of the estimate.</li>
                            <li><strong>Detecting nonlinearity:</strong> a curved pattern suggests a linear term for \\(x_j\\) is inadequate.</li>
                            <li><strong>Identifying influential observations:</strong> points far from the origin in the x-direction have high leverage for \\(\\hat{\\beta}_j\\).</li>
                            <li><strong>Spotting outliers:</strong> points far from the fitted line in the y-direction are partial-regression outliers.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 1.5 (Interpreting an Added Variable Plot)</div>
                    <div class="env-body">
                        <p>In a model predicting exam scores from study hours \\((x_1)\\) and sleep hours \\((x_2)\\), the added variable plot for \\(x_1\\) first removes the effect of \\(x_2\\) from both exam scores and study hours. If the resulting plot shows a clear positive linear trend, it means study hours have a genuine positive partial effect on exam scores beyond what is explained by sleep. If the points cluster around zero with no trend, then study hours add no predictive value once sleep is accounted for.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Explain in your own words what the Frisch-Waugh-Lovell theorem says and why it is useful for understanding multiple regression coefficients.',
                    hint: 'Focus on the intuition of "partialing out" the effect of other variables.',
                    solution: 'The Frisch-Waugh-Lovell theorem states that the coefficient \\(\\hat{\\beta}_j\\) in a multiple regression can be obtained by a two-step procedure: (1) regress both \\(y\\) and \\(x_j\\) on all other predictors and take the residuals, and (2) regress the \\(y\\)-residuals on the \\(x_j\\)-residuals. The slope from step 2 equals \\(\\hat{\\beta}_j\\) from the full model. This is useful because it makes precise what "controlling for other variables" means: we literally remove the linear effects of all other predictors from both the response and the predictor of interest, then examine what relationship remains. It also justifies the added variable plot as a visualization tool and explains why \\(\\hat{\\beta}_j\\) can differ dramatically from the simple regression slope of \\(y\\) on \\(x_j\\).'
                },
                {
                    question: 'In a three-predictor model, \\(\\hat{\\beta}_1 = 3.2\\) from the full regression. You construct the added variable plot for \\(x_1\\): residuals of \\(y\\) on \\((x_2, x_3)\\) versus residuals of \\(x_1\\) on \\((x_2, x_3)\\). If the simple regression slope through this plot is \\(b = 2.8\\), what went wrong?',
                    hint: 'The FWL theorem guarantees equality. If there is a discrepancy, check the procedure.',
                    solution: 'The Frisch-Waugh-Lovell theorem guarantees that the slope in the added variable plot must equal \\(\\hat{\\beta}_1 = 3.2\\) from the full model. If you obtain \\(b = 2.8\\), there must be a computational error. Common mistakes include: (a) forgetting to include the intercept in the auxiliary regressions, (b) partialing out different sets of variables, (c) using \\(x_1\\) directly instead of its residuals, or (d) numerical precision issues. The theorem is exact, not approximate, so any discrepancy indicates a procedural error. Check that you are regressing \\(y\\) on \\(\\{1, x_2, x_3\\}\\) (including the intercept) and similarly for \\(x_1\\).'
                }
            ]
        }
    ]
});
