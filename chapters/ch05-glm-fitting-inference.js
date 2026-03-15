window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch05',
    number: 5,
    title: 'GLM Fitting & Inference',
    subtitle: 'Iterative Estimation and Hypothesis Testing',
    sections: [
        // ============================================================
        // Section 1: The GLM Log-Likelihood
        // ============================================================
        {
            id: 'ch05-sec01',
            title: 'The GLM Log-Likelihood',
            content: `
                <h2>The GLM Log-Likelihood</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Chapter Roadmap</div>
                    <div class="env-body">
                        <p>In Chapter 4 we assembled the three components of a GLM: an exponential-family response, a linear predictor, and a link function. Now we ask: given data, how do we actually <em>fit</em> such a model and draw inferences from it? This chapter develops the machinery of maximum likelihood estimation for GLMs, culminating in iteratively reweighted least squares (IRLS), deviance-based goodness-of-fit measures, and the three classical test statistics (Wald, likelihood ratio, score).</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Why Maximum Likelihood?</div>
                    <div class="env-body">
                        <p>For ordinary least squares, minimizing the residual sum of squares and maximizing the Gaussian likelihood yield the same estimates. For non-Gaussian GLMs (logistic, Poisson, gamma, etc.) there is no sum-of-squares shortcut; we must work directly with the likelihood. Maximum likelihood estimation (MLE) provides a unified, principled framework that applies to every member of the exponential family.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 5.1 (GLM Log-Likelihood)</div>
                    <div class="env-body">
                        <p>Suppose \\(Y_1, \\dots, Y_n\\) are independent with \\(Y_i \\sim \\text{EF}(\\theta_i, \\phi)\\), each having density or mass function in canonical form</p>
                        \\[
                            f(y_i; \\theta_i, \\phi) = \\exp\\!\\left\\{\\frac{y_i \\theta_i - b(\\theta_i)}{a(\\phi)} + c(y_i, \\phi)\\right\\}.
                        \\]
                        <p>The log-likelihood for the full sample is</p>
                        \\[
                            \\ell(\\boldsymbol{\\beta}; \\mathbf{y}) = \\sum_{i=1}^{n} \\left\\{\\frac{y_i \\theta_i - b(\\theta_i)}{a(\\phi)} + c(y_i, \\phi)\\right\\},
                        \\]
                        <p>where \\(\\theta_i\\) depends on \\(\\boldsymbol{\\beta}\\) through the mean function \\(\\mu_i = b'(\\theta_i)\\) and the link \\(g(\\mu_i) = \\mathbf{x}_i^\\top \\boldsymbol{\\beta}\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 5.1 (Poisson Log-Likelihood)</div>
                    <div class="env-body">
                        <p>For \\(Y_i \\sim \\text{Poisson}(\\mu_i)\\) with canonical link \\(\\log \\mu_i = \\mathbf{x}_i^\\top \\boldsymbol{\\beta}\\), we have \\(\\theta_i = \\log \\mu_i\\), \\(b(\\theta_i) = e^{\\theta_i} = \\mu_i\\), \\(a(\\phi)=1\\). The log-likelihood is</p>
                        \\[
                            \\ell(\\boldsymbol{\\beta}) = \\sum_{i=1}^{n} \\left(y_i \\mathbf{x}_i^\\top \\boldsymbol{\\beta} - e^{\\mathbf{x}_i^\\top \\boldsymbol{\\beta}} - \\log(y_i!)\\right).
                        \\]
                        <p>This is globally concave in \\(\\boldsymbol{\\beta}\\), guaranteeing a unique maximum (when it exists).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 5.1 (Concavity for Canonical Links)</div>
                    <div class="env-body">
                        <p>When the canonical link is used, the log-likelihood is a concave function of \\(\\boldsymbol{\\beta}\\). This follows because \\(b(\\theta)\\) is convex (since \\(b''(\\theta) = \\text{Var}(Y) / a(\\phi) > 0\\)) and \\(\\theta_i = \\mathbf{x}_i^\\top \\boldsymbol{\\beta}\\) is linear in \\(\\boldsymbol{\\beta}\\). With non-canonical links, concavity is not guaranteed, and multiple local maxima may exist in principle.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 5.2 (Saturated Model)</div>
                    <div class="env-body">
                        <p>The <strong>saturated model</strong> is the model with one parameter per observation, so that \\(\\hat{\\mu}_i = y_i\\) exactly. Its log-likelihood \\(\\ell(\\hat{\\boldsymbol{\\theta}}_\\text{sat}; \\mathbf{y})\\) serves as a benchmark for assessing fit. No model of interest can exceed this log-likelihood, and the shortfall from it gives us the deviance (Section 5).</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch05-loglik-surface',
                    title: 'Log-Likelihood Surface for a 2-Parameter GLM',
                    description: 'Explore the log-likelihood surface for a Poisson GLM with intercept and one covariate. Drag the point to see how the log-likelihood changes. The contours show the shape of the surface, and the MLE is marked.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 420, scale: 1, originX: 280, originY: 210 });

                        // Generate a small Poisson dataset
                        var xData = [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2, 2.5];
                        var seed = 42;
                        function seededRandom() {
                            seed = (seed * 16807 + 0) % 2147483647;
                            return seed / 2147483647;
                        }
                        var yData = [];
                        for (var i = 0; i < xData.length; i++) {
                            var mu = Math.exp(0.5 + 0.8 * xData[i]);
                            // Simple Poisson sampling via inverse CDF
                            var u = seededRandom();
                            var cumP = 0;
                            var k = 0;
                            while (k < 50) {
                                cumP += VizEngine.poissonPMF(k, mu);
                                if (u <= cumP) break;
                                k++;
                            }
                            yData.push(k);
                        }

                        // Compute log-likelihood for given (beta0, beta1)
                        function logLik(b0, b1) {
                            var ll = 0;
                            for (var i = 0; i < xData.length; i++) {
                                var eta = b0 + b1 * xData[i];
                                var mu = Math.exp(eta);
                                ll += yData[i] * eta - mu;
                                // Omit log(y!) as it is constant
                            }
                            return ll;
                        }

                        // Find MLE by grid search
                        var bestB0 = 0, bestB1 = 0, bestLL = -Infinity;
                        for (var g0 = -1; g0 <= 3; g0 += 0.05) {
                            for (var g1 = -1; g1 <= 3; g1 += 0.05) {
                                var v = logLik(g0, g1);
                                if (v > bestLL) { bestLL = v; bestB0 = g0; bestB1 = g1; }
                            }
                        }

                        // Plot range
                        var b0Min = -0.5, b0Max = 2.5, b1Min = -0.5, b1Max = 2.5;
                        var gridN = 80;

                        // Compute log-likelihood on grid
                        var llGrid = [];
                        var llMax = -Infinity, llMin = Infinity;
                        for (var gi = 0; gi <= gridN; gi++) {
                            llGrid[gi] = [];
                            for (var gj = 0; gj <= gridN; gj++) {
                                var b0v = b0Min + (b0Max - b0Min) * gi / gridN;
                                var b1v = b1Min + (b1Max - b1Min) * gj / gridN;
                                var val = logLik(b0v, b1v);
                                llGrid[gi][gj] = val;
                                if (val > llMax) llMax = val;
                                if (val < llMin) llMin = val;
                            }
                        }

                        var currentB0 = bestB0;
                        var currentB1 = bestB1;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var w = viz.width, h = viz.height;
                            var padL = 60, padR = 20, padT = 30, padB = 50;
                            var pw = w - padL - padR;
                            var ph = h - padT - padB;

                            // Draw heatmap
                            var cellW = pw / gridN;
                            var cellH = ph / gridN;
                            for (var gi = 0; gi < gridN; gi++) {
                                for (var gj = 0; gj < gridN; gj++) {
                                    var val = llGrid[gi][gj];
                                    var t = Math.max(0, Math.min(1, (val - llMax) / (llMax - llMin + 1) + 1));
                                    // Color map: dark blue (low) to teal (mid) to yellow (high)
                                    var r, g, b;
                                    if (t < 0.5) {
                                        var s = t * 2;
                                        r = Math.round(10 + s * 40);
                                        g = Math.round(10 + s * 150);
                                        b = Math.round(80 + s * 80);
                                    } else {
                                        var s = (t - 0.5) * 2;
                                        r = Math.round(50 + s * 200);
                                        g = Math.round(160 + s * 80);
                                        b = Math.round(160 - s * 120);
                                    }
                                    ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
                                    ctx.fillRect(padL + gi * cellW, padT + (gridN - gj - 1) * cellH, Math.ceil(cellW), Math.ceil(cellH));
                                }
                            }

                            // Draw contour lines
                            ctx.strokeStyle = 'rgba(255,255,255,0.3)';
                            ctx.lineWidth = 0.8;
                            var nContours = 10;
                            for (var ci = 1; ci <= nContours; ci++) {
                                var level = llMax - ci * (llMax - llMin) / (nContours + 1);
                                // Simple marching squares contour
                                for (var gi = 0; gi < gridN; gi++) {
                                    for (var gj = 0; gj < gridN; gj++) {
                                        var v00 = llGrid[gi][gj] - level;
                                        var v10 = llGrid[gi + 1] ? llGrid[gi + 1][gj] - level : v00;
                                        var v01 = llGrid[gi][gj + 1] - level;
                                        var v11 = (llGrid[gi + 1] && llGrid[gi + 1][gj + 1] !== undefined) ? llGrid[gi + 1][gj + 1] - level : v00;
                                        var code = (v00 > 0 ? 8 : 0) | (v10 > 0 ? 4 : 0) | (v11 > 0 ? 2 : 0) | (v01 > 0 ? 1 : 0);
                                        if (code === 0 || code === 15) continue;
                                        var x0 = padL + gi * cellW;
                                        var y0 = padT + (gridN - gj - 1) * cellH;
                                        var x1 = x0 + cellW;
                                        var y1 = y0 - cellH;
                                        // Draw a simple cross for boundary cells
                                        ctx.beginPath();
                                        ctx.arc((x0 + x1) / 2, (y0 + y1) / 2, 0.5, 0, Math.PI * 2);
                                        ctx.stroke();
                                    }
                                }
                            }

                            // Axes labels
                            ctx.fillStyle = '#c9d1d9';
                            ctx.font = '13px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('\u03B20 (intercept)', padL + pw / 2, h - 18);
                            ctx.save();
                            ctx.translate(16, padT + ph / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.textBaseline = 'middle';
                            ctx.fillText('\u03B21 (slope)', 0, 0);
                            ctx.restore();

                            // Tick marks
                            ctx.font = '10px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = 0; t <= 3; t++) {
                                var bv = b0Min + t * (b0Max - b0Min) / 3;
                                var sx = padL + t * pw / 3;
                                ctx.fillText(bv.toFixed(1), sx, padT + ph + 4);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var t = 0; t <= 3; t++) {
                                var bv = b1Min + t * (b1Max - b1Min) / 3;
                                var sy = padT + ph - t * ph / 3;
                                ctx.fillText(bv.toFixed(1), padL - 6, sy);
                            }

                            // Mark MLE
                            var mleX = padL + (bestB0 - b0Min) / (b0Max - b0Min) * pw;
                            var mleY = padT + ph - (bestB1 - b1Min) / (b1Max - b1Min) * ph;
                            ctx.strokeStyle = '#f0883e';
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(mleX - 7, mleY - 7); ctx.lineTo(mleX + 7, mleY + 7);
                            ctx.moveTo(mleX + 7, mleY - 7); ctx.lineTo(mleX - 7, mleY + 7);
                            ctx.stroke();

                            // Mark current point
                            var cpX = padL + (currentB0 - b0Min) / (b0Max - b0Min) * pw;
                            var cpY = padT + ph - (currentB1 - b1Min) / (b1Max - b1Min) * ph;
                            ctx.fillStyle = '#f85149';
                            ctx.beginPath();
                            ctx.arc(cpX, cpY, 6, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.strokeStyle = '#ffffff';
                            ctx.lineWidth = 1.5;
                            ctx.stroke();

                            // Info panel
                            var llVal = logLik(currentB0, currentB1);
                            ctx.fillStyle = 'rgba(12, 12, 32, 0.85)';
                            ctx.fillRect(padL + 4, padT + 4, 220, 62);
                            ctx.fillStyle = '#c9d1d9';
                            ctx.font = '11px -apple-system, sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('Current: \u03B20 = ' + currentB0.toFixed(2) + ', \u03B21 = ' + currentB1.toFixed(2), padL + 10, padT + 10);
                            ctx.fillText('log L = ' + llVal.toFixed(2), padL + 10, padT + 26);
                            ctx.fillStyle = '#f0883e';
                            ctx.fillText('MLE: \u03B20 = ' + bestB0.toFixed(2) + ', \u03B21 = ' + bestB1.toFixed(2), padL + 10, padT + 42);
                        }

                        // Mouse interaction: drag on the heatmap area
                        var padL = 60, padR = 20, padT = 30, padB = 50;
                        var pw = viz.width - padL - padR;
                        var ph = viz.height - padT - padB;

                        var dragging = false;
                        viz.canvas.addEventListener('mousedown', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            var mx = e.clientX - rect.left;
                            var my = e.clientY - rect.top;
                            if (mx >= padL && mx <= padL + pw && my >= padT && my <= padT + ph) {
                                dragging = true;
                                currentB0 = b0Min + (mx - padL) / pw * (b0Max - b0Min);
                                currentB1 = b1Min + (1 - (my - padT) / ph) * (b1Max - b1Min);
                                draw();
                            }
                        });
                        viz.canvas.addEventListener('mousemove', function(e) {
                            if (!dragging) return;
                            var rect = viz.canvas.getBoundingClientRect();
                            var mx = e.clientX - rect.left;
                            var my = e.clientY - rect.top;
                            currentB0 = b0Min + Math.max(0, Math.min(1, (mx - padL) / pw)) * (b0Max - b0Min);
                            currentB1 = b1Min + Math.max(0, Math.min(1, 1 - (my - padT) / ph)) * (b1Max - b1Min);
                            draw();
                        });
                        viz.canvas.addEventListener('mouseup', function() { dragging = false; });
                        viz.canvas.addEventListener('mouseleave', function() { dragging = false; });

                        VizEngine.createButton(controls, 'Jump to MLE', function() {
                            currentB0 = bestB0;
                            currentB1 = bestB1;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Random Start', function() {
                            currentB0 = b0Min + Math.random() * (b0Max - b0Min);
                            currentB1 = b1Min + Math.random() * (b1Max - b1Min);
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For a Bernoulli GLM with canonical link (logistic regression), write the log-likelihood \\(\\ell(\\boldsymbol{\\beta})\\) explicitly in terms of \\(\\mathbf{x}_i^\\top \\boldsymbol{\\beta}\\) and \\(y_i \\in \\{0,1\\}\\). Show that it is concave in \\(\\boldsymbol{\\beta}\\).',
                    hint: 'Use \\(b(\\theta) = \\log(1 + e^\\theta)\\) and compute the Hessian. Show the Hessian is negative semidefinite.',
                    solution: 'For \\(Y_i \\sim \\text{Bernoulli}(\\mu_i)\\), the canonical parameter is \\(\\theta_i = \\log\\frac{\\mu_i}{1-\\mu_i} = \\mathbf{x}_i^\\top \\boldsymbol{\\beta}\\) and \\(b(\\theta) = \\log(1+e^\\theta)\\). The log-likelihood is \\[\\ell(\\boldsymbol{\\beta}) = \\sum_{i=1}^n \\bigl[y_i \\mathbf{x}_i^\\top \\boldsymbol{\\beta} - \\log(1 + e^{\\mathbf{x}_i^\\top \\boldsymbol{\\beta}})\\bigr].\\] The Hessian is \\[\\frac{\\partial^2 \\ell}{\\partial \\boldsymbol{\\beta} \\partial \\boldsymbol{\\beta}^\\top} = -\\sum_{i=1}^n \\mu_i(1-\\mu_i) \\mathbf{x}_i \\mathbf{x}_i^\\top = -\\mathbf{X}^\\top \\mathbf{W} \\mathbf{X},\\] where \\(\\mathbf{W} = \\text{diag}(\\mu_i(1-\\mu_i))\\). Since \\(0 < \\mu_i < 1\\), the matrix \\(\\mathbf{W}\\) is positive definite, so \\(-\\mathbf{X}^\\top \\mathbf{W} \\mathbf{X}\\) is negative semidefinite. This confirms concavity.'
                },
                {
                    question: 'Suppose \\(Y_i \\sim \\text{Gamma}(\\alpha, \\beta_i)\\) with \\(E[Y_i] = \\alpha / \\beta_i\\). Using the canonical link \\(\\theta_i = -\\beta_i = -\\alpha/\\mu_i\\), show that the log-likelihood depends on \\(\\boldsymbol{\\beta}\\) only through the term \\(\\sum_i [y_i \\theta_i - (-\\log(-\\theta_i))]\\) (up to constants not involving \\(\\boldsymbol{\\beta}\\)).',
                    hint: 'Write the gamma density in exponential family form and identify \\(b(\\theta)\\).',
                    solution: 'The gamma density with shape \\(\\alpha\\) and rate parameter \\(\\beta_i\\) can be written as \\[f(y_i) = \\frac{\\beta_i^\\alpha}{\\Gamma(\\alpha)} y_i^{\\alpha-1} e^{-\\beta_i y_i} = \\exp\\bigl\\{\\alpha[-\\beta_i y_i - (-\\log \\beta_i)] + (\\alpha-1)\\log y_i + \\alpha \\log \\alpha - \\log\\Gamma(\\alpha)\\bigr\\}.\\] With \\(\\theta_i = -\\beta_i\\), we have \\(b(\\theta_i) = -\\log(-\\theta_i)\\), so \\[\\ell \\propto \\sum_i \\frac{y_i \\theta_i - b(\\theta_i)}{a(\\phi)} = \\alpha \\sum_i [y_i \\theta_i + \\log(-\\theta_i)],\\] which depends on \\(\\boldsymbol{\\beta}\\) only through \\(\\theta_i = -\\alpha / \\mu_i\\) and the link function relating \\(\\mu_i\\) to \\(\\mathbf{x}_i^\\top \\boldsymbol{\\beta}\\).'
                }
            ]
        },

        // ============================================================
        // Section 2: Score Equations and Information Matrix
        // ============================================================
        {
            id: 'ch05-sec02',
            title: 'Score Equations and Information Matrix',
            content: `
                <h2>Score Equations and Information Matrix</h2>

                <div class="env-block intuition">
                    <div class="env-title">From Calculus to Estimation</div>
                    <div class="env-body">
                        <p>To find the MLE, we differentiate the log-likelihood with respect to \\(\\boldsymbol{\\beta}\\) and set the result to zero. The first derivative (the score) tells us the direction of steepest ascent, and the second derivative (the information matrix) tells us the curvature. Together they drive all iterative fitting algorithms and underpin the asymptotic theory of GLMs.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 5.1 (Score Function for GLMs)</div>
                    <div class="env-body">
                        <p>Let \\(\\eta_i = \\mathbf{x}_i^\\top \\boldsymbol{\\beta}\\) and \\(g(\\mu_i) = \\eta_i\\). The score vector is</p>
                        \\[
                            \\mathbf{U}(\\boldsymbol{\\beta}) = \\frac{\\partial \\ell}{\\partial \\boldsymbol{\\beta}} = \\sum_{i=1}^{n} \\frac{(y_i - \\mu_i)}{\\text{Var}(Y_i)} \\cdot \\frac{\\partial \\mu_i}{\\partial \\eta_i} \\cdot \\mathbf{x}_i = \\mathbf{X}^\\top \\mathbf{W} \\boldsymbol{\\Delta} (\\mathbf{y} - \\boldsymbol{\\mu}),
                        \\]
                        <p>where \\(\\mathbf{W} = \\text{diag}\\!\\left(\\frac{1}{\\text{Var}(Y_i)}\\left(\\frac{\\partial \\mu_i}{\\partial \\eta_i}\\right)^2\\right)\\) and \\(\\boldsymbol{\\Delta} = \\text{diag}\\!\\left(\\frac{\\text{Var}(Y_i)}{\\partial \\mu_i / \\partial \\eta_i}\\right)\\cdot \\mathbf{W}^{-1}\\) simplifies so that</p>
                        \\[
                            U_j = \\sum_{i=1}^n \\frac{(y_i - \\mu_i)}{\\text{Var}(Y_i)} \\cdot \\frac{\\partial \\mu_i}{\\partial \\eta_i} \\cdot x_{ij}.
                        \\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof (Sketch)</div>
                    <div class="env-body">
                        <p>By the chain rule,</p>
                        \\[
                            \\frac{\\partial \\ell}{\\partial \\beta_j} = \\sum_i \\frac{\\partial \\ell_i}{\\partial \\theta_i} \\cdot \\frac{\\partial \\theta_i}{\\partial \\mu_i} \\cdot \\frac{\\partial \\mu_i}{\\partial \\eta_i} \\cdot \\frac{\\partial \\eta_i}{\\partial \\beta_j}.
                        \\]
                        <p>We have \\(\\partial \\ell_i / \\partial \\theta_i = (y_i - b'(\\theta_i))/a(\\phi) = (y_i - \\mu_i)/a(\\phi)\\), \\(\\partial \\theta_i / \\partial \\mu_i = 1/b''(\\theta_i) = a(\\phi)/\\text{Var}(Y_i)\\), and \\(\\partial \\eta_i / \\partial \\beta_j = x_{ij}\\). Combining yields the stated form.</p>
                        <div class="qed">∎</div>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 5.3 (Fisher Information Matrix)</div>
                    <div class="env-body">
                        <p>The <strong>expected (Fisher) information matrix</strong> is</p>
                        \\[
                            \\mathcal{I}(\\boldsymbol{\\beta}) = E[-\\nabla^2 \\ell] = \\mathbf{X}^\\top \\mathbf{W} \\mathbf{X},
                        \\]
                        <p>where \\(\\mathbf{W} = \\text{diag}(w_i)\\) with weights</p>
                        \\[
                            w_i = \\frac{1}{\\text{Var}(Y_i)} \\left(\\frac{\\partial \\mu_i}{\\partial \\eta_i}\\right)^2.
                        \\]
                        <p>The <strong>observed information</strong> \\(\\mathcal{J}(\\boldsymbol{\\beta}) = -\\nabla^2 \\ell\\) differs from \\(\\mathcal{I}\\) in general, but coincides with it when the canonical link is used.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 5.2 (Canonical Link Simplification)</div>
                    <div class="env-body">
                        <p>With the canonical link, \\(\\theta_i = \\eta_i = \\mathbf{x}_i^\\top \\boldsymbol{\\beta}\\), so \\(\\partial \\mu_i / \\partial \\eta_i = b''(\\theta_i) = \\text{Var}(Y_i)/a(\\phi)\\). The weight simplifies to \\(w_i = \\text{Var}(Y_i)/a(\\phi)^2\\), the score becomes \\(\\mathbf{U} = \\mathbf{X}^\\top (\\mathbf{y} - \\boldsymbol{\\mu})/a(\\phi)\\), and the observed and expected information matrices are identical.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 5.2 (Score and Information for Logistic Regression)</div>
                    <div class="env-body">
                        <p>For logistic regression with \\(\\mu_i = \\text{logit}^{-1}(\\mathbf{x}_i^\\top \\boldsymbol{\\beta})\\):</p>
                        <ul>
                            <li>\\(\\text{Var}(Y_i) = \\mu_i(1-\\mu_i)\\)</li>
                            <li>\\(\\partial \\mu_i / \\partial \\eta_i = \\mu_i(1-\\mu_i)\\) (canonical link)</li>
                            <li>\\(w_i = \\mu_i(1-\\mu_i)\\)</li>
                        </ul>
                        <p>Score: \\(\\mathbf{U} = \\mathbf{X}^\\top (\\mathbf{y} - \\boldsymbol{\\mu})\\). Information: \\(\\mathcal{I} = \\mathbf{X}^\\top \\mathbf{W} \\mathbf{X}\\) with \\(\\mathbf{W} = \\text{diag}(\\mu_i(1-\\mu_i))\\).</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Derive the score equation for a Poisson GLM with canonical (log) link. Verify that it can be written as \\(\\mathbf{X}^\\top(\\mathbf{y} - \\boldsymbol{\\mu}) = \\mathbf{0}\\), where \\(\\mu_i = \\exp(\\mathbf{x}_i^\\top \\boldsymbol{\\beta})\\).',
                    hint: 'With the canonical link, the score simplifies greatly because \\(\\theta_i = \\eta_i\\).',
                    solution: 'For Poisson with canonical link, \\(\\theta_i = \\eta_i = \\mathbf{x}_i^\\top \\boldsymbol{\\beta}\\), \\(b(\\theta) = e^\\theta\\), \\(a(\\phi) = 1\\). The log-likelihood is \\(\\ell = \\sum_i [y_i \\eta_i - e^{\\eta_i}]\\) (omitting constants). Then \\[\\frac{\\partial \\ell}{\\partial \\beta_j} = \\sum_i (y_i - e^{\\eta_i}) x_{ij} = \\sum_i (y_i - \\mu_i) x_{ij}.\\] In matrix form, \\(\\mathbf{U} = \\mathbf{X}^\\top(\\mathbf{y} - \\boldsymbol{\\mu}) = \\mathbf{0}\\). This is the familiar score equation for canonical-link GLMs.'
                },
                {
                    question: 'Show that for any GLM with canonical link, the score equations imply \\(\\sum_{i=1}^n y_i = \\sum_{i=1}^n \\hat{\\mu}_i\\) (i.e., the sum of observed values equals the sum of fitted values) whenever the model includes an intercept.',
                    hint: 'Consider the score equation for the intercept term \\(\\beta_0\\).',
                    solution: 'When the canonical link is used, the score equation is \\(\\mathbf{X}^\\top(\\mathbf{y} - \\hat{\\boldsymbol{\\mu}}) = \\mathbf{0}\\). If the model includes an intercept, the first column of \\(\\mathbf{X}\\) is the vector of ones \\(\\mathbf{1}\\). The corresponding score equation is \\[\\mathbf{1}^\\top(\\mathbf{y} - \\hat{\\boldsymbol{\\mu}}) = \\sum_{i=1}^n (y_i - \\hat{\\mu}_i) = 0,\\] which gives \\(\\sum_i y_i = \\sum_i \\hat{\\mu}_i\\). This property (preservation of marginal totals) is a hallmark of canonical-link GLMs and is important for model-checking: the fitted model reproduces the overall total of the response.'
                }
            ]
        },

        // ============================================================
        // Section 3: Newton-Raphson and Fisher Scoring
        // ============================================================
        {
            id: 'ch05-sec03',
            title: 'Newton-Raphson and Fisher Scoring',
            content: `
                <h2>Newton-Raphson and Fisher Scoring</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Iterative Idea</div>
                    <div class="env-body">
                        <p>Unlike OLS, where the normal equations have a closed-form solution, GLM score equations are typically nonlinear in \\(\\boldsymbol{\\beta}\\). We must solve them iteratively. Two closely related algorithms dominate: Newton-Raphson (which uses the observed information) and Fisher scoring (which uses the expected information). For canonical links, they are identical.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 5.4 (Newton-Raphson for GLMs)</div>
                    <div class="env-body">
                        <p>The <strong>Newton-Raphson</strong> update is</p>
                        \\[
                            \\boldsymbol{\\beta}^{(t+1)} = \\boldsymbol{\\beta}^{(t)} + \\mathcal{J}(\\boldsymbol{\\beta}^{(t)})^{-1} \\mathbf{U}(\\boldsymbol{\\beta}^{(t)}),
                        \\]
                        <p>where \\(\\mathcal{J} = -\\nabla^2 \\ell\\) is the <em>observed</em> information. This is equivalent to forming a quadratic (Taylor) approximation to \\(\\ell\\) at the current iterate and jumping to its maximum.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 5.5 (Fisher Scoring)</div>
                    <div class="env-body">
                        <p><strong>Fisher scoring</strong> replaces the observed information with the expected information:</p>
                        \\[
                            \\boldsymbol{\\beta}^{(t+1)} = \\boldsymbol{\\beta}^{(t)} + \\mathcal{I}(\\boldsymbol{\\beta}^{(t)})^{-1} \\mathbf{U}(\\boldsymbol{\\beta}^{(t)}).
                        \\]
                        <p>Since \\(\\mathcal{I} = \\mathbf{X}^\\top \\mathbf{W} \\mathbf{X}\\), this update is</p>
                        \\[
                            \\boldsymbol{\\beta}^{(t+1)} = \\boldsymbol{\\beta}^{(t)} + (\\mathbf{X}^\\top \\mathbf{W}^{(t)} \\mathbf{X})^{-1} \\mathbf{X}^\\top \\mathbf{W}^{(t)} \\boldsymbol{\\Delta}^{(t)} (\\mathbf{y} - \\boldsymbol{\\mu}^{(t)}).
                        \\]
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 5.2 (Equivalence for Canonical Links)</div>
                    <div class="env-body">
                        <p>When the canonical link is used, \\(\\mathcal{J}(\\boldsymbol{\\beta}) = \\mathcal{I}(\\boldsymbol{\\beta})\\), so Newton-Raphson and Fisher scoring produce identical iterates.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>With the canonical link, \\(\\theta_i = \\eta_i\\), so \\(\\partial^2 \\ell / \\partial \\beta_j \\partial \\beta_k = -\\sum_i b''(\\theta_i) x_{ij} x_{ik} / a(\\phi) = -\\sum_i w_i x_{ij} x_{ik}\\). This expression is non-random (it depends only on \\(\\boldsymbol{\\beta}\\) through \\(\\mu_i\\), not on \\(y_i\\)), so the observed and expected Hessians coincide.</p>
                        <div class="qed">∎</div>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 5.3 (Convergence)</div>
                    <div class="env-body">
                        <p>Both algorithms enjoy <em>quadratic convergence</em> near the solution (the number of correct digits roughly doubles at each step). Fisher scoring has the additional advantage that \\(\\mathcal{I}\\) is always positive semidefinite, guaranteeing uphill steps. Newton-Raphson can occasionally produce downhill steps if the observed information is not positive definite far from the MLE. In practice, convergence typically requires 5-10 iterations for well-behaved problems.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 5.3 (One Newton Step for Logistic Regression)</div>
                    <div class="env-body">
                        <p>Consider \\(n=4\\) observations with \\(x = (1, 2, 3, 4)\\), \\(y = (0, 0, 1, 1)\\), and model \\(\\text{logit}(\\mu_i) = \\beta_0 + \\beta_1 x_i\\). Starting from \\(\\boldsymbol{\\beta}^{(0)} = (0, 0)^\\top\\) (so \\(\\mu_i = 0.5\\) for all \\(i\\)):</p>
                        <ul>
                            <li>Score: \\(U_0 = \\sum(y_i - 0.5) = 0\\), \\(U_1 = \\sum x_i(y_i - 0.5) = 1(0)+2(0)+3(0.5)+4(0.5)-0.5\\cdot10 = -1.5 + 3.5 = 2\\)... wait, let us compute carefully: \\(U_1 = 1(-0.5)+2(-0.5)+3(0.5)+4(0.5) = -0.5-1+1.5+2 = 2\\).</li>
                            <li>\\(\\mathbf{W} = 0.25 \\cdot \\mathbf{I}_4\\). Information: \\(\\mathcal{I} = 0.25 \\cdot \\mathbf{X}^\\top \\mathbf{X}\\).</li>
                            <li>One Newton step updates \\(\\boldsymbol{\\beta}^{(1)} = (0,0)^\\top + (0.25 \\mathbf{X}^\\top \\mathbf{X})^{-1}(0, 2)^\\top\\).</li>
                        </ul>
                        <p>The visualization below lets you watch this process unfold step by step.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch05-newton-iteration',
                    title: 'Newton-Raphson / Fisher Scoring Iteration',
                    description: 'Watch Newton-Raphson optimize the log-likelihood for a simple logistic regression. Each step shows the quadratic approximation and the jump to its maximum.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 1, originX: 80, originY: 350 });

                        // Simple 1D logistic regression: logit(mu) = beta * x
                        // Data
                        var xData = [-3, -2, -1, 0, 1, 2, 3, 4];
                        var yData = [0, 0, 0, 0, 1, 0, 1, 1];

                        function logLik1D(beta) {
                            var ll = 0;
                            for (var i = 0; i < xData.length; i++) {
                                var eta = beta * xData[i];
                                var mu = 1 / (1 + Math.exp(-eta));
                                mu = Math.max(1e-15, Math.min(1 - 1e-15, mu));
                                ll += yData[i] * Math.log(mu) + (1 - yData[i]) * Math.log(1 - mu);
                            }
                            return ll;
                        }

                        function scoreFn(beta) {
                            var s = 0;
                            for (var i = 0; i < xData.length; i++) {
                                var eta = beta * xData[i];
                                var mu = 1 / (1 + Math.exp(-eta));
                                s += (yData[i] - mu) * xData[i];
                            }
                            return s;
                        }

                        function fisherInfo(beta) {
                            var info = 0;
                            for (var i = 0; i < xData.length; i++) {
                                var eta = beta * xData[i];
                                var mu = 1 / (1 + Math.exp(-eta));
                                info += mu * (1 - mu) * xData[i] * xData[i];
                            }
                            return info;
                        }

                        // Find MLE
                        var betaMLE = 0;
                        for (var iter = 0; iter < 50; iter++) {
                            var s = scoreFn(betaMLE);
                            var info = fisherInfo(betaMLE);
                            if (Math.abs(s) < 1e-12) break;
                            betaMLE += s / info;
                        }

                        var betaHistory = [0];
                        var currentStep = 0;
                        var maxSteps = 15;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var w = viz.width, h = viz.height;
                            var padL = 60, padR = 30, padT = 30, padB = 50;
                            var pw = w - padL - padR;
                            var ph = h - padT - padB;

                            // Beta range
                            var bMin = -1, bMax = 2;

                            function bToX(b) { return padL + (b - bMin) / (bMax - bMin) * pw; }
                            function llToY(ll) {
                                var llAtMin = logLik1D(bMin);
                                var llAtMax = logLik1D(bMax);
                                var llLow = -12;
                                var llHigh = logLik1D(betaMLE) + 0.5;
                                return padT + ph - (ll - llLow) / (llHigh - llLow) * ph;
                            }

                            // Draw log-likelihood curve
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var px = 0; px <= pw; px++) {
                                var b = bMin + px / pw * (bMax - bMin);
                                var ll = logLik1D(b);
                                var sy = llToY(ll);
                                if (sy < padT - 20 || sy > padT + ph + 20) { started = false; continue; }
                                if (!started) { ctx.moveTo(padL + px, sy); started = true; }
                                else ctx.lineTo(padL + px, sy);
                            }
                            ctx.stroke();

                            // Draw quadratic approximation at current iterate
                            if (betaHistory.length > 0) {
                                var bCur = betaHistory[Math.min(currentStep, betaHistory.length - 1)];
                                var llCur = logLik1D(bCur);
                                var sCur = scoreFn(bCur);
                                var iCur = fisherInfo(bCur);

                                // Quadratic: Q(b) = llCur + sCur*(b - bCur) - 0.5*iCur*(b - bCur)^2
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 1.5;
                                ctx.setLineDash([5, 3]);
                                ctx.beginPath();
                                started = false;
                                for (var px = 0; px <= pw; px++) {
                                    var b = bMin + px / pw * (bMax - bMin);
                                    var db = b - bCur;
                                    var q = llCur + sCur * db - 0.5 * iCur * db * db;
                                    var sy = llToY(q);
                                    if (sy < padT - 20 || sy > padT + ph + 20) { started = false; continue; }
                                    if (!started) { ctx.moveTo(padL + px, sy); started = true; }
                                    else ctx.lineTo(padL + px, sy);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);

                                // Current point
                                ctx.fillStyle = viz.colors.red;
                                ctx.beginPath();
                                ctx.arc(bToX(bCur), llToY(llCur), 7, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.strokeStyle = '#fff';
                                ctx.lineWidth = 1.5;
                                ctx.stroke();

                                // Show next point if exists
                                if (currentStep < betaHistory.length - 1) {
                                    var bNext = betaHistory[currentStep + 1];
                                    var llNext = logLik1D(bNext);

                                    // Arrow from current to next
                                    ctx.strokeStyle = viz.colors.yellow;
                                    ctx.lineWidth = 1.5;
                                    ctx.setLineDash([3, 3]);
                                    ctx.beginPath();
                                    ctx.moveTo(bToX(bCur), llToY(llCur));
                                    ctx.lineTo(bToX(bNext), llToY(llCur));
                                    ctx.lineTo(bToX(bNext), llToY(llNext));
                                    ctx.stroke();
                                    ctx.setLineDash([]);
                                }
                            }

                            // Draw iteration history points
                            for (var j = 0; j < Math.min(currentStep + 1, betaHistory.length); j++) {
                                var bj = betaHistory[j];
                                var llj = logLik1D(bj);
                                var alpha = j === currentStep ? 1.0 : 0.5;
                                ctx.globalAlpha = alpha;
                                ctx.fillStyle = j === currentStep ? viz.colors.red : viz.colors.teal;
                                ctx.beginPath();
                                ctx.arc(bToX(bj), llToY(llj), j === currentStep ? 7 : 4, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.globalAlpha = 1;

                                // Label step number
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '10px -apple-system, sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('t=' + j, bToX(bj), llToY(llj) - 12);
                            }

                            // Mark MLE
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            ctx.moveTo(bToX(betaMLE), padT);
                            ctx.lineTo(bToX(betaMLE), padT + ph);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(padL, padT + ph);
                            ctx.lineTo(padL + pw, padT + ph);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(padL, padT);
                            ctx.lineTo(padL, padT + ph);
                            ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = '#c9d1d9';
                            ctx.font = '13px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('\u03B2', padL + pw / 2, h - 12);
                            ctx.save();
                            ctx.translate(14, padT + ph / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('\u2113(\u03B2)', 0, 0);
                            ctx.restore();

                            // Tick marks on beta axis
                            ctx.font = '10px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = bMin; t <= bMax; t += 0.5) {
                                ctx.fillText(t.toFixed(1), bToX(t), padT + ph + 4);
                            }

                            // Info box
                            ctx.fillStyle = 'rgba(12,12,32,0.9)';
                            ctx.fillRect(padL + pw - 200, padT + 4, 196, 52);
                            ctx.fillStyle = '#c9d1d9';
                            ctx.font = '11px -apple-system, sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            var bShow = betaHistory[Math.min(currentStep, betaHistory.length - 1)];
                            ctx.fillText('Step ' + currentStep + ':  \u03B2 = ' + bShow.toFixed(5), padL + pw - 194, padT + 10);
                            ctx.fillText('\u2113(\u03B2) = ' + logLik1D(bShow).toFixed(4), padL + pw - 194, padT + 26);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('MLE: \u03B2 = ' + betaMLE.toFixed(5), padL + pw - 194, padT + 40);

                            // Legend
                            ctx.fillStyle = 'rgba(12,12,32,0.85)';
                            ctx.fillRect(padL + 4, padT + 4, 145, 42);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(padL + 10, padT + 10, 16, 3);
                            ctx.fillStyle = '#c9d1d9';
                            ctx.font = '10px -apple-system, sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('log-likelihood', padL + 30, padT + 14);
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.setLineDash([4, 2]);
                            ctx.beginPath();
                            ctx.moveTo(padL + 10, padT + 26);
                            ctx.lineTo(padL + 26, padT + 26);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillText('quadratic approx.', padL + 30, padT + 30);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillRect(padL + 10, padT + 38, 16, 2);
                            ctx.fillStyle = '#c9d1d9';
                            ctx.fillText('MLE', padL + 30, padT + 40);
                        }

                        VizEngine.createButton(controls, 'Step', function() {
                            if (currentStep < betaHistory.length - 1) {
                                currentStep++;
                            } else if (betaHistory.length < maxSteps) {
                                var bCur = betaHistory[betaHistory.length - 1];
                                var s = scoreFn(bCur);
                                var info = fisherInfo(bCur);
                                if (Math.abs(s) > 1e-14 && info > 1e-14) {
                                    betaHistory.push(bCur + s / info);
                                    currentStep = betaHistory.length - 1;
                                }
                            }
                            draw();
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            betaHistory = [0];
                            currentStep = 0;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Start at -0.5', function() {
                            betaHistory = [-0.5];
                            currentStep = 0;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Run to Convergence', function() {
                            var bCur = betaHistory[betaHistory.length - 1];
                            for (var iter = 0; iter < 20; iter++) {
                                var s = scoreFn(bCur);
                                var info = fisherInfo(bCur);
                                if (Math.abs(s) < 1e-12) break;
                                bCur = bCur + s / info;
                                betaHistory.push(bCur);
                            }
                            currentStep = betaHistory.length - 1;
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Suppose we use a Poisson GLM with log link and a single covariate: \\(\\log \\mu_i = \\beta x_i\\) (no intercept). With data \\((x, y) = \\{(1, 2), (2, 7), (3, 12)\\}\\), perform one Fisher scoring step starting from \\(\\beta^{(0)} = 1\\). Report \\(\\beta^{(1)}\\).',
                    hint: 'Compute \\(\\mu_i^{(0)} = e^{x_i}\\), then the score \\(U = \\sum x_i(y_i - \\mu_i)\\) and information \\(\\mathcal{I} = \\sum \\mu_i x_i^2\\).',
                    solution: 'At \\(\\beta^{(0)} = 1\\): \\(\\mu_1 = e^1 = 2.718\\), \\(\\mu_2 = e^2 = 7.389\\), \\(\\mu_3 = e^3 = 20.086\\). Score: \\(U = 1(2 - 2.718) + 2(7 - 7.389) + 3(12 - 20.086) = -0.718 - 0.778 - 24.257 = -25.753\\). Information: \\(\\mathcal{I} = 2.718 \\cdot 1 + 7.389 \\cdot 4 + 20.086 \\cdot 9 = 2.718 + 29.556 + 180.771 = 213.045\\). Update: \\(\\beta^{(1)} = 1 + (-25.753)/213.045 = 1 - 0.1209 = 0.879\\).'
                },
                {
                    question: 'Explain conceptually why Fisher scoring can be more stable than Newton-Raphson for GLMs with non-canonical links, especially when the current iterate is far from the MLE.',
                    hint: 'Think about what can go wrong with the observed Hessian when you are far from the optimum.',
                    solution: 'Newton-Raphson uses the observed Hessian \\(\\mathcal{J} = -\\nabla^2 \\ell\\), which depends on the data \\(y_i\\). Far from the MLE, the observed Hessian can fail to be positive definite (especially with non-canonical links), leading to steps in the wrong direction or overshooting. Fisher scoring uses the expected Hessian \\(\\mathcal{I} = E[-\\nabla^2 \\ell] = \\mathbf{X}^\\top \\mathbf{W} \\mathbf{X}\\), which is always positive semidefinite (since \\(\\mathbf{W}\\) has non-negative diagonal entries). This guarantees that the Fisher scoring step is always an ascent direction for the log-likelihood (locally), providing greater numerical stability. Near the MLE, both algorithms produce essentially the same iterates and share quadratic convergence.'
                }
            ]
        },

        // ============================================================
        // Section 4: IRLS as Iterative WLS
        // ============================================================
        {
            id: 'ch05-sec04',
            title: 'IRLS as Iterative WLS',
            content: `
                <h2>IRLS as Iterative WLS</h2>

                <div class="env-block intuition">
                    <div class="env-title">Turning Nonlinear into Linear</div>
                    <div class="env-body">
                        <p>The key insight behind <strong>iteratively reweighted least squares</strong> (IRLS) is that each Fisher scoring step can be rewritten as a weighted least squares (WLS) regression. This transforms the nonlinear optimization problem into a sequence of familiar linear algebra problems. At each iteration, we construct a "working response" and "working weights," then solve a WLS problem to obtain updated coefficients.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 5.3 (IRLS Algorithm)</div>
                    <div class="env-body">
                        <p>The Fisher scoring update \\(\\boldsymbol{\\beta}^{(t+1)} = \\boldsymbol{\\beta}^{(t)} + (\\mathbf{X}^\\top \\mathbf{W}^{(t)} \\mathbf{X})^{-1} \\mathbf{X}^\\top \\mathbf{W}^{(t)} \\boldsymbol{\\Delta}^{(t)}(\\mathbf{y} - \\boldsymbol{\\mu}^{(t)})\\) is equivalent to the WLS solution</p>
                        \\[
                            \\boldsymbol{\\beta}^{(t+1)} = (\\mathbf{X}^\\top \\mathbf{W}^{(t)} \\mathbf{X})^{-1} \\mathbf{X}^\\top \\mathbf{W}^{(t)} \\mathbf{z}^{(t)},
                        \\]
                        <p>where the <strong>working (adjusted) response</strong> is</p>
                        \\[
                            z_i^{(t)} = \\eta_i^{(t)} + (y_i - \\mu_i^{(t)}) \\cdot \\frac{d\\eta_i}{d\\mu_i}\\bigg|_{\\mu_i^{(t)}} = g(\\mu_i^{(t)}) + (y_i - \\mu_i^{(t)}) \\, g'(\\mu_i^{(t)}),
                        \\]
                        <p>and the <strong>working weights</strong> are</p>
                        \\[
                            w_i^{(t)} = \\frac{(d\\mu_i / d\\eta_i)^2}{\\text{Var}(Y_i)}\\bigg|_{\\mu_i^{(t)}}.
                        \\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Starting from the Fisher scoring update, add and subtract \\(\\mathbf{X} \\boldsymbol{\\beta}^{(t)}\\) inside the inverse:</p>
                        \\[
                            \\boldsymbol{\\beta}^{(t+1)} = (\\mathbf{X}^\\top \\mathbf{W}^{(t)} \\mathbf{X})^{-1} \\mathbf{X}^\\top \\mathbf{W}^{(t)} \\left[\\mathbf{X}\\boldsymbol{\\beta}^{(t)} + \\mathbf{D}^{(t)}(\\mathbf{y} - \\boldsymbol{\\mu}^{(t)})\\right],
                        \\]
                        <p>where \\(\\mathbf{D}^{(t)} = \\text{diag}(d\\eta_i / d\\mu_i)\\). The bracketed expression is exactly \\(\\mathbf{z}^{(t)} = \\boldsymbol{\\eta}^{(t)} + \\mathbf{D}^{(t)}(\\mathbf{y} - \\boldsymbol{\\mu}^{(t)})\\). Since \\((\\mathbf{X}^\\top \\mathbf{W} \\mathbf{X})^{-1} \\mathbf{X}^\\top \\mathbf{W} \\mathbf{z}\\) is the WLS estimator of \\(\\boldsymbol{\\beta}\\) in the model \\(\\mathbf{z} = \\mathbf{X} \\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}\\) with \\(\\text{Cov}(\\boldsymbol{\\varepsilon}) \\propto \\mathbf{W}^{-1}\\), the equivalence is established.</p>
                        <div class="qed">∎</div>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 5.6 (IRLS Algorithm, Procedural Form)</div>
                    <div class="env-body">
                        <p>Given starting values \\(\\boldsymbol{\\beta}^{(0)}\\), repeat until convergence:</p>
                        <ol>
                            <li>Compute \\(\\boldsymbol{\\eta}^{(t)} = \\mathbf{X} \\boldsymbol{\\beta}^{(t)}\\) and \\(\\boldsymbol{\\mu}^{(t)} = g^{-1}(\\boldsymbol{\\eta}^{(t)})\\).</li>
                            <li>Compute working weights \\(w_i^{(t)}\\) and working responses \\(z_i^{(t)}\\).</li>
                            <li>Solve the WLS problem: \\(\\boldsymbol{\\beta}^{(t+1)} = (\\mathbf{X}^\\top \\mathbf{W}^{(t)} \\mathbf{X})^{-1} \\mathbf{X}^\\top \\mathbf{W}^{(t)} \\mathbf{z}^{(t)}\\).</li>
                        </ol>
                        <p>Convergence is typically checked by \\(\\|\\boldsymbol{\\beta}^{(t+1)} - \\boldsymbol{\\beta}^{(t)}\\| < \\varepsilon\\) or by monitoring the change in deviance.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 5.4 (IRLS for Logistic Regression)</div>
                    <div class="env-body">
                        <p>For logistic regression with canonical (logit) link:</p>
                        <ul>
                            <li>\\(g(\\mu) = \\log(\\mu/(1-\\mu))\\), so \\(g'(\\mu) = 1/(\\mu(1-\\mu))\\)</li>
                            <li>Working response: \\(z_i = \\eta_i + (y_i - \\mu_i)/(\\mu_i(1-\\mu_i))\\)</li>
                            <li>Working weight: \\(w_i = \\mu_i(1-\\mu_i)\\)</li>
                        </ul>
                        <p>Each IRLS iteration solves the WLS problem \\(\\boldsymbol{\\beta}^{\\text{new}} = (\\mathbf{X}^\\top \\mathbf{W} \\mathbf{X})^{-1} \\mathbf{X}^\\top \\mathbf{W} \\mathbf{z}\\). This is exactly the algorithm that R's <code>glm()</code> function uses internally.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 5.4 (Why IRLS Matters in Practice)</div>
                    <div class="env-body">
                        <p>IRLS is the workhorse of GLM fitting for several reasons: (1) it reuses stable, well-optimized WLS solvers; (2) it naturally produces the hat matrix \\(\\mathbf{H} = \\mathbf{W}^{1/2} \\mathbf{X} (\\mathbf{X}^\\top \\mathbf{W} \\mathbf{X})^{-1} \\mathbf{X}^\\top \\mathbf{W}^{1/2}\\) as a by-product, which is needed for diagnostics; (3) it connects GLM fitting to the rich theory of weighted regression, allowing immediate generalization to quasi-likelihood and robust estimation.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'For a Poisson GLM with log link, write out the working response \\(z_i\\) and working weight \\(w_i\\) for IRLS. Verify that they simplify to \\(z_i = \\eta_i + (y_i - \\mu_i)/\\mu_i\\) and \\(w_i = \\mu_i\\).',
                    hint: 'Recall \\(g(\\mu) = \\log \\mu\\) so \\(g\'(\\mu) = 1/\\mu\\) and \\(\\text{Var}(Y_i) = \\mu_i\\).',
                    solution: 'With \\(g(\\mu) = \\log \\mu\\), we have \\(g\'(\\mu) = 1/\\mu\\) and \\(d\\mu/d\\eta = \\mu\\) (since \\(\\mu = e^\\eta\\)). The working response is \\[z_i = \\eta_i + (y_i - \\mu_i) \\cdot g\'(\\mu_i) = \\log \\mu_i + \\frac{y_i - \\mu_i}{\\mu_i}.\\] The working weight is \\[w_i = \\frac{(d\\mu_i/d\\eta_i)^2}{\\text{Var}(Y_i)} = \\frac{\\mu_i^2}{\\mu_i} = \\mu_i.\\] Thus each IRLS step solves the weighted regression of \\(z_i\\) on \\(\\mathbf{x}_i\\) with weight \\(\\mu_i\\). Note that \\(z_i\\) is a linearized version of the data on the log scale, adjusted for the current fit.'
                },
                {
                    question: 'Explain why the IRLS algorithm may fail to converge (or converge very slowly) in logistic regression when the data are perfectly or nearly separable. What happens to the working weights in this case?',
                    hint: 'Consider what happens to \\(\\hat{\\mu}_i\\) as \\(\\|\\boldsymbol{\\beta}\\| \\to \\infty\\).',
                    solution: 'When the data are perfectly separable, there exists a \\(\\boldsymbol{\\beta}\\) such that \\(\\mathbf{x}_i^\\top \\boldsymbol{\\beta} > 0\\) for all \\(y_i = 1\\) and \\(\\mathbf{x}_i^\\top \\boldsymbol{\\beta} < 0\\) for all \\(y_i = 0\\). In this case, the MLE does not exist in a finite sense; \\(\\|\\hat{\\boldsymbol{\\beta}}\\| \\to \\infty\\). As \\(\\|\\boldsymbol{\\beta}\\|\\) grows, the fitted probabilities \\(\\hat{\\mu}_i\\) approach 0 or 1, causing the working weights \\(w_i = \\hat{\\mu}_i(1 - \\hat{\\mu}_i) \\to 0\\). The information matrix \\(\\mathbf{X}^\\top \\mathbf{W} \\mathbf{X}\\) becomes nearly singular, and the WLS step produces enormous updates. IRLS may iterate indefinitely with coefficients growing without bound, or numerical overflow may occur. Detection methods include Hauck-Donner effects, very large standard errors, and convergence warnings. Remedies include penalized likelihood (Firth correction) or exact methods.'
                }
            ]
        },

        // ============================================================
        // Section 5: Deviance, Pearson Chi-Square, and Model Fit
        // ============================================================
        {
            id: 'ch05-sec05',
            title: 'Deviance, Pearson Chi-Square, and Model Fit',
            content: `
                <h2>Deviance, Pearson Chi-Square, and Model Fit</h2>

                <div class="env-block intuition">
                    <div class="env-title">Measuring How Well the Model Fits</div>
                    <div class="env-body">
                        <p>In ordinary regression, the residual sum of squares measures lack of fit. For GLMs, the analogous quantities are the <strong>deviance</strong> and the <strong>Pearson chi-square statistic</strong>. Both compare the fitted model to the saturated model (which fits the data perfectly), but they weight residuals differently. Together they form the basis of goodness-of-fit assessment for GLMs.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 5.7 (Deviance)</div>
                    <div class="env-body">
                        <p>The <strong>deviance</strong> (or <strong>scaled deviance</strong>) of a fitted model is</p>
                        \\[
                            D = 2\\bigl[\\ell(\\hat{\\boldsymbol{\\theta}}_\\text{sat}; \\mathbf{y}) - \\ell(\\hat{\\boldsymbol{\\theta}}; \\mathbf{y})\\bigr],
                        \\]
                        <p>where \\(\\hat{\\boldsymbol{\\theta}}_\\text{sat}\\) denotes the MLE under the saturated model (\\(\\hat{\\mu}_i = y_i\\)) and \\(\\hat{\\boldsymbol{\\theta}}\\) denotes the MLE under the model of interest. The unscaled deviance is \\(D^* = D \\cdot a(\\phi)\\). The deviance is always non-negative and equals zero only when the fitted model matches the saturated model exactly.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 5.4 (Deviance Formulas)</div>
                    <div class="env-body">
                        <p>For common GLMs, the deviance has explicit formulas:</p>
                        <ul>
                            <li><strong>Gaussian:</strong> \\(D = \\sum_{i=1}^n (y_i - \\hat{\\mu}_i)^2\\) (the usual RSS)</li>
                            <li><strong>Poisson:</strong> \\(D = 2 \\sum_{i=1}^n \\left[y_i \\log\\frac{y_i}{\\hat{\\mu}_i} - (y_i - \\hat{\\mu}_i)\\right]\\)</li>
                            <li><strong>Binomial:</strong> \\(D = 2 \\sum_{i=1}^n \\left[y_i \\log\\frac{y_i}{\\hat{\\mu}_i} + (m_i - y_i)\\log\\frac{m_i - y_i}{m_i - \\hat{\\mu}_i}\\right]\\)</li>
                            <li><strong>Gamma:</strong> \\(D = 2 \\sum_{i=1}^n \\left[-\\log\\frac{y_i}{\\hat{\\mu}_i} + \\frac{y_i - \\hat{\\mu}_i}{\\hat{\\mu}_i}\\right]\\)</li>
                        </ul>
                        <p>The convention \\(0 \\log 0 = 0\\) is used when \\(y_i = 0\\).</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 5.8 (Deviance Residuals)</div>
                    <div class="env-body">
                        <p>The <strong>deviance residual</strong> for observation \\(i\\) is</p>
                        \\[
                            d_i = \\text{sign}(y_i - \\hat{\\mu}_i) \\sqrt{d_i^2},
                        \\]
                        <p>where \\(d_i^2\\) is the \\(i\\)-th contribution to the deviance: \\(D = \\sum_i d_i^2\\). These residuals have approximately constant variance, making them more suitable for diagnostic plots than raw residuals in non-Gaussian GLMs.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 5.9 (Pearson Chi-Square Statistic)</div>
                    <div class="env-body">
                        <p>The <strong>generalized Pearson chi-square</strong> statistic is</p>
                        \\[
                            X^2 = \\sum_{i=1}^n \\frac{(y_i - \\hat{\\mu}_i)^2}{\\text{Var}(\\hat{\\mu}_i)} = \\sum_{i=1}^n \\frac{(y_i - \\hat{\\mu}_i)^2}{b''(\\hat{\\theta}_i) \\, a(\\phi)}.
                        \\]
                        <p>This generalizes the classical Pearson \\(\\chi^2\\) test statistic. Both \\(D\\) and \\(X^2\\) are asymptotically \\(\\chi^2_{n-p}\\) under the true model (when the model is correct), but they may behave differently in finite samples.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 5.5 (Deviance vs. Pearson for Goodness of Fit)</div>
                    <div name="env-body">
                        <p>For grouped data (binomial or Poisson with sufficient replication), both \\(D\\) and \\(X^2\\) are well-calibrated as \\(\\chi^2_{n-p}\\) statistics. For ungrouped binary data (each observation a single 0/1), neither statistic follows a chi-square distribution, and goodness-of-fit must be assessed using the Hosmer-Lemeshow test or similar approaches. The deviance is preferred for model comparison (via likelihood ratio tests), while the Pearson statistic is sometimes preferred for estimating the dispersion parameter.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 5.5 (Deviance for Poisson Regression)</div>
                    <div class="env-body">
                        <p>Suppose we fit a Poisson regression to insect count data and obtain fitted values \\(\\hat{\\mu} = (4.2, 7.1, 3.8, 5.5)\\) for observed counts \\(y = (3, 9, 4, 6)\\). The Poisson deviance is:</p>
                        \\[
                            D = 2\\sum_{i=1}^4 \\left[y_i \\log\\frac{y_i}{\\hat{\\mu}_i} - (y_i - \\hat{\\mu}_i)\\right].
                        \\]
                        <p>Computing each term: \\(2[3\\log(3/4.2) - (3-4.2)] + 2[9\\log(9/7.1) - (9-7.1)] + \\cdots\\) This gives a numerical assessment of how well the model reproduces the observed counts.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch05-deviance-decomposition',
                    title: 'Deviance Decomposition Bar Chart',
                    description: 'Compare how each observation contributes to the total deviance. Adjust the model fit to see how deviance changes. The bar chart shows individual deviance contributions, and the total deviance is displayed.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 1, originX: 60, originY: 350 });

                        // Poisson regression example data
                        var n = 8;
                        var xData = [1, 2, 3, 4, 5, 6, 7, 8];
                        var yData = [2, 5, 3, 8, 7, 12, 9, 15];

                        var beta0 = 0.5;
                        var beta1 = 0.2;

                        function computeDeviance(b0, b1) {
                            var devContrib = [];
                            var total = 0;
                            for (var i = 0; i < n; i++) {
                                var muHat = Math.exp(b0 + b1 * xData[i]);
                                var yi = yData[i];
                                var di;
                                if (yi === 0) {
                                    di = 2 * muHat;
                                } else {
                                    di = 2 * (yi * Math.log(yi / muHat) - (yi - muHat));
                                }
                                devContrib.push(di);
                                total += di;
                            }
                            return { contrib: devContrib, total: total };
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var w = viz.width, h = viz.height;
                            var padL = 60, padR = 30, padT = 40, padB = 70;
                            var pw = w - padL - padR;
                            var ph = h - padT - padB;

                            var dev = computeDeviance(beta0, beta1);
                            var maxDev = 0;
                            for (var i = 0; i < n; i++) {
                                if (dev.contrib[i] > maxDev) maxDev = dev.contrib[i];
                            }
                            maxDev = Math.max(maxDev, 1) * 1.2;

                            var barW = pw / n * 0.7;
                            var gap = pw / n * 0.3;

                            // Draw bars
                            var barColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green, viz.colors.purple, viz.colors.red, viz.colors.yellow, viz.colors.pink];

                            for (var i = 0; i < n; i++) {
                                var barH = (dev.contrib[i] / maxDev) * ph;
                                var bx = padL + i * (barW + gap) + gap / 2;
                                var by = padT + ph - barH;

                                ctx.fillStyle = barColors[i % barColors.length] + 'cc';
                                ctx.fillRect(bx, by, barW, barH);
                                ctx.strokeStyle = barColors[i % barColors.length];
                                ctx.lineWidth = 1.5;
                                ctx.strokeRect(bx, by, barW, barH);

                                // Value label
                                ctx.fillStyle = '#c9d1d9';
                                ctx.font = '10px -apple-system, sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'bottom';
                                ctx.fillText(dev.contrib[i].toFixed(2), bx + barW / 2, by - 3);

                                // X label: observation info
                                ctx.textBaseline = 'top';
                                ctx.fillText('y=' + yData[i], bx + barW / 2, padT + ph + 4);
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText('\u03BC=' + Math.exp(beta0 + beta1 * xData[i]).toFixed(1), bx + barW / 2, padT + ph + 16);
                            }

                            // Y-axis
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(padL, padT);
                            ctx.lineTo(padL, padT + ph);
                            ctx.lineTo(padL + pw, padT + ph);
                            ctx.stroke();

                            // Y-axis ticks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system, sans-serif';
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            var nTicks = 5;
                            for (var t = 0; t <= nTicks; t++) {
                                var val = t * maxDev / nTicks;
                                var ty = padT + ph - (val / maxDev) * ph;
                                ctx.fillText(val.toFixed(1), padL - 6, ty);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.beginPath();
                                ctx.moveTo(padL, ty);
                                ctx.lineTo(padL + pw, ty);
                                ctx.stroke();
                            }

                            // Labels
                            ctx.fillStyle = '#c9d1d9';
                            ctx.font = '13px -apple-system, sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Observation', padL + pw / 2, h - 8);
                            ctx.save();
                            ctx.translate(14, padT + ph / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('Deviance contribution', 0, 0);
                            ctx.restore();

                            // Total deviance display
                            ctx.fillStyle = 'rgba(12,12,32,0.9)';
                            ctx.fillRect(padL + pw - 220, padT + 2, 218, 52);
                            ctx.fillStyle = '#c9d1d9';
                            ctx.font = '12px -apple-system, sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';
                            ctx.fillText('Total Deviance D = ' + dev.total.toFixed(3), padL + pw - 214, padT + 8);
                            ctx.fillText('df = n - p = ' + n + ' - 2 = ' + (n - 2), padL + pw - 214, padT + 24);
                            ctx.fillText('D/df = ' + (dev.total / (n - 2)).toFixed(3), padL + pw - 214, padT + 40);
                        }

                        VizEngine.createSlider(controls, '\u03B20 (intercept)', -1, 3, beta0, 0.1, function(v) {
                            beta0 = v;
                            draw();
                        });

                        VizEngine.createSlider(controls, '\u03B21 (slope)', -0.5, 0.8, beta1, 0.05, function(v) {
                            beta1 = v;
                            draw();
                        });

                        // Add a "Fit MLE" button
                        VizEngine.createButton(controls, 'Fit MLE', function() {
                            // Simple Newton-Raphson for Poisson regression
                            var b0 = beta0, b1 = beta1;
                            for (var iter = 0; iter < 50; iter++) {
                                var s0 = 0, s1 = 0;
                                var i00 = 0, i01 = 0, i11 = 0;
                                for (var i = 0; i < n; i++) {
                                    var mu = Math.exp(b0 + b1 * xData[i]);
                                    s0 += yData[i] - mu;
                                    s1 += (yData[i] - mu) * xData[i];
                                    i00 += mu;
                                    i01 += mu * xData[i];
                                    i11 += mu * xData[i] * xData[i];
                                }
                                var det = i00 * i11 - i01 * i01;
                                if (Math.abs(det) < 1e-15) break;
                                var db0 = (i11 * s0 - i01 * s1) / det;
                                var db1 = (-i01 * s0 + i00 * s1) / det;
                                b0 += db0;
                                b1 += db1;
                                if (Math.abs(db0) + Math.abs(db1) < 1e-10) break;
                            }
                            beta0 = b0;
                            beta1 = b1;
                            // Update sliders
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For a Poisson model with fitted values \\(\\hat{\\mu} = (3.5, 6.2, 4.8)\\) and observed values \\(y = (2, 8, 5)\\), compute both the deviance \\(D\\) and the Pearson \\(X^2\\) statistic. Compare the two.',
                    hint: 'Poisson deviance: \\(D = 2\\sum[y_i\\log(y_i/\\hat{\\mu}_i) - (y_i - \\hat{\\mu}_i)]\\). Pearson: \\(X^2 = \\sum(y_i - \\hat{\\mu}_i)^2/\\hat{\\mu}_i\\).',
                    solution: 'Deviance: \\(D = 2[2\\log(2/3.5) - (2-3.5) + 8\\log(8/6.2) - (8-6.2) + 5\\log(5/4.8) - (5-4.8)]\\) \\(= 2[2(-0.5596) + 1.5 + 8(0.2546) - 1.8 + 5(0.0408) - 0.2]\\) \\(= 2[-1.1192 + 1.5 + 2.0369 - 1.8 + 0.2041 - 0.2]\\) \\(= 2 \\times 0.6218 = 1.244.\\) Pearson: \\(X^2 = (2-3.5)^2/3.5 + (8-6.2)^2/6.2 + (5-4.8)^2/4.8 = 2.25/3.5 + 3.24/6.2 + 0.04/4.8 = 0.643 + 0.523 + 0.008 = 1.174.\\) Both statistics are similar in magnitude. The deviance gives more weight to observations where \\(y_i / \\hat{\\mu}_i\\) departs from 1 in a multiplicative sense, while Pearson uses additive squared deviations. For large samples they converge.'
                },
                {
                    question: 'Show that for the Gaussian family with identity link and known variance \\(\\sigma^2\\), the deviance reduces to \\(D = \\text{RSS}/\\sigma^2\\) where RSS is the residual sum of squares.',
                    hint: 'Write out the saturated and fitted log-likelihoods for the Gaussian case.',
                    solution: 'For the Gaussian, the log-likelihood for observation \\(i\\) is \\(\\ell_i = -\\frac{1}{2\\sigma^2}(y_i - \\mu_i)^2 - \\frac{1}{2}\\log(2\\pi\\sigma^2)\\). The saturated model has \\(\\hat{\\mu}_i^{\\text{sat}} = y_i\\), giving \\(\\ell_i^{\\text{sat}} = -\\frac{1}{2}\\log(2\\pi\\sigma^2)\\). The deviance is \\[D = 2\\sum_i (\\ell_i^{\\text{sat}} - \\ell_i) = 2\\sum_i \\frac{(y_i - \\hat{\\mu}_i)^2}{2\\sigma^2} = \\frac{1}{\\sigma^2}\\sum_i (y_i - \\hat{\\mu}_i)^2 = \\frac{\\text{RSS}}{\\sigma^2}.\\] Thus the deviance is the RSS scaled by the known variance. This shows that in the Gaussian case, minimizing deviance is equivalent to minimizing RSS, recovering OLS.'
                },
                {
                    question: 'Why is \\(D / (n-p)\\) sometimes used as an estimate of the dispersion parameter \\(\\phi\\)? Under what conditions is this estimator consistent?',
                    hint: 'Think about the asymptotic distribution of the deviance and compare with \\(X^2 / (n-p)\\).',
                    solution: 'Under the true model, the scaled deviance \\(D/\\phi\\) is asymptotically \\(\\chi^2_{n-p}\\), so \\(E[D/\\phi] \\approx n-p\\), giving \\(\\hat{\\phi} = D/(n-p)\\) as a moment-based estimator. Similarly, \\(X^2/(n-p)\\) is also used. Both are consistent as \\(n \\to \\infty\\) with \\(p\\) fixed, provided the model is correctly specified. In practice, \\(X^2/(n-p)\\) is sometimes preferred because the Pearson statistic converges faster to chi-squared than the deviance for certain families (particularly the gamma). For Poisson and binomial models where \\(\\phi = 1\\) by definition, \\(D/(n-p) \\gg 1\\) signals overdispersion, not an estimate of \\(\\phi\\). In quasi-likelihood settings, one explicitly estimates \\(\\phi\\) using \\(X^2/(n-p)\\) to account for overdispersion.'
                }
            ]
        },

        // ============================================================
        // Section 6: The Trinity of Tests: Wald, LR, Score
        // ============================================================
        {
            id: 'ch05-sec06',
            title: 'The Trinity of Tests: Wald, LR, Score',
            content: `
                <h2>The Trinity of Tests: Wald, LR, Score</h2>

                <div class="env-block intuition">
                    <div class="env-title">Three Ways to Test a Hypothesis</div>
                    <div class="env-body">
                        <p>In classical statistics, there are three asymptotically equivalent approaches to testing \\(H_0: \\boldsymbol{\\beta}_2 = \\mathbf{0}\\) (that a subset of coefficients equals zero). Each views the problem from a different vantage point:</p>
                        <ul>
                            <li><strong>Wald test:</strong> Fit the full model and ask "Is the estimate far from zero?"</li>
                            <li><strong>Likelihood ratio (LR) test:</strong> Fit both models and compare their log-likelihoods.</li>
                            <li><strong>Score (Lagrange multiplier) test:</strong> Fit only the restricted model and ask "Does the score still want to move?"</li>
                        </ul>
                        <p>All three are asymptotically \\(\\chi^2\\) under \\(H_0\\), but they can give different answers in finite samples.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 5.10 (Wald Test)</div>
                    <div class="env-body">
                        <p>For testing \\(H_0: \\boldsymbol{\\beta}_2 = \\mathbf{0}\\) (a \\(q\\)-dimensional constraint), the <strong>Wald statistic</strong> is</p>
                        \\[
                            W = \\hat{\\boldsymbol{\\beta}}_2^\\top \\bigl[\\widehat{\\text{Cov}}(\\hat{\\boldsymbol{\\beta}}_2)\\bigr]^{-1} \\hat{\\boldsymbol{\\beta}}_2,
                        \\]
                        <p>where \\(\\widehat{\\text{Cov}}(\\hat{\\boldsymbol{\\beta}}_2)\\) is the relevant sub-block of \\((\\mathbf{X}^\\top \\hat{\\mathbf{W}} \\mathbf{X})^{-1}\\). Under \\(H_0\\), \\(W \\xrightarrow{d} \\chi^2_q\\). For a single coefficient, this reduces to \\(W = \\hat{\\beta}_j^2 / \\widehat{\\text{Var}}(\\hat{\\beta}_j)\\), the square of the familiar z-statistic.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 5.11 (Likelihood Ratio Test)</div>
                    <div class="env-body">
                        <p>The <strong>likelihood ratio statistic</strong> is</p>
                        \\[
                            \\Lambda = 2\\bigl[\\ell(\\hat{\\boldsymbol{\\beta}}_\\text{full}) - \\ell(\\hat{\\boldsymbol{\\beta}}_\\text{reduced})\\bigr] = D_\\text{reduced} - D_\\text{full}.
                        \\]
                        <p>Under \\(H_0\\), \\(\\Lambda \\xrightarrow{d} \\chi^2_q\\) where \\(q\\) is the difference in the number of parameters. The LR test is the difference in deviances between nested models.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 5.12 (Score (Rao) Test)</div>
                    <div class="env-body">
                        <p>The <strong>score test statistic</strong> is</p>
                        \\[
                            S = \\mathbf{U}_0^\\top \\mathcal{I}_0^{-1} \\mathbf{U}_0,
                        \\]
                        <p>where \\(\\mathbf{U}_0\\) and \\(\\mathcal{I}_0\\) are the score and information evaluated under the restricted (null) model. Under \\(H_0\\), \\(S \\xrightarrow{d} \\chi^2_q\\). The score test only requires fitting the null model, making it computationally attractive for testing many potential predictors.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 5.5 (Asymptotic Equivalence)</div>
                    <div class="env-body">
                        <p>Under regularity conditions and \\(H_0\\), all three test statistics converge in distribution to \\(\\chi^2_q\\). Moreover, for local alternatives \\(\\boldsymbol{\\beta}_2 = \\boldsymbol{\\delta}/\\sqrt{n}\\), all three have the same asymptotic power (non-central \\(\\chi^2_q\\) with the same noncentrality parameter). In finite samples, the following ordering typically (but not always) holds:</p>
                        \\[
                            W \\geq \\Lambda \\geq S.
                        \\]
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 5.6 (Practical Considerations)</div>
                    <div class="env-body">
                        <p><strong>Wald test:</strong> Simplest to compute (only one model fit), but can be misleading when the MLE is on or near the boundary of the parameter space, or when the log-likelihood is highly curved. Suffers from the Hauck-Donner effect in logistic regression with separation.</p>
                        <p><strong>LR test:</strong> Generally regarded as the most reliable of the three. Invariant to parameterization. Requires fitting both models. The <code>anova()</code> function in R uses LR tests for GLM comparison by default.</p>
                        <p><strong>Score test:</strong> Only requires fitting the null model. Useful as a screening tool in forward variable selection, or when the full model is expensive to fit. Equivalent to the Lagrange multiplier test in econometrics.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 5.6 (Comparing Tests in Logistic Regression)</div>
                    <div class="env-body">
                        <p>Testing whether a treatment indicator \\(x_2\\) improves a logistic model for disease incidence. Let \\(\\ell_0\\) be the log-likelihood of the model without \\(x_2\\), and \\(\\ell_1\\) with \\(x_2\\). Suppose:</p>
                        <ul>
                            <li>\\(\\hat{\\beta}_2 = 1.2\\), \\(\\text{SE}(\\hat{\\beta}_2) = 0.45\\). Wald: \\(W = (1.2/0.45)^2 = 7.11\\).</li>
                            <li>\\(\\ell_1 - \\ell_0 = 3.82\\). LR: \\(\\Lambda = 2 \\times 3.82 = 7.64\\).</li>
                            <li>Score at null: \\(S = 6.58\\).</li>
                        </ul>
                        <p>All three exceed \\(\\chi^2_1(0.05) = 3.84\\), so we reject \\(H_0\\) at the 5% level. Note the typical ordering \\(\\Lambda > W > S\\) (the exact ordering can vary).</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'In a Poisson regression for traffic accident counts, adding a "speed limit" variable changes the deviance from 42.3 (null model with 30 df) to 31.7 (with 29 df). Perform a likelihood ratio test at the 5% level. State the null hypothesis, test statistic, reference distribution, and conclusion.',
                    hint: 'The LR statistic is the change in deviance. Compare to \\(\\chi^2_1\\).',
                    solution: 'Null hypothesis: \\(H_0: \\beta_{\\text{speed}} = 0\\) (speed limit has no effect on accident counts). Test statistic: \\(\\Lambda = D_{\\text{reduced}} - D_{\\text{full}} = 42.3 - 31.7 = 10.6\\). Under \\(H_0\\), \\(\\Lambda \\sim \\chi^2_1\\). The critical value is \\(\\chi^2_1(0.05) = 3.84\\). Since \\(10.6 > 3.84\\), we reject \\(H_0\\). The p-value is \\(P(\\chi^2_1 > 10.6) \\approx 0.001\\). There is strong evidence that the speed limit variable is associated with accident counts.'
                },
                {
                    question: 'Explain why the Wald test can be unreliable for testing \\(H_0: \\beta = 0\\) in logistic regression when the data exhibit (near-)complete separation. What is the Hauck-Donner effect?',
                    hint: 'Consider what happens to \\(\\hat{\\beta}\\) and \\(\\text{SE}(\\hat{\\beta})\\) as separation increases.',
                    solution: 'Under complete separation, the MLE \\(\\hat{\\beta} \\to \\pm \\infty\\). However, the standard error \\(\\text{SE}(\\hat{\\beta})\\) also grows to infinity (because the information matrix becomes singular). The Wald statistic \\(W = \\hat{\\beta}^2 / \\text{SE}^2\\) can actually decrease as \\(|\\hat{\\beta}|\\) increases, because the SE grows faster. This is the Hauck-Donner effect: the Wald test becomes conservative (fails to reject) precisely when the evidence against \\(H_0\\) is strongest. In contrast, the LR test statistic \\(\\Lambda = 2(\\ell_1 - \\ell_0)\\) continues to grow as separation increases, correctly reflecting the strong evidence. The score test is also more reliable than Wald in this setting because it is evaluated under the null, where separation issues do not arise. This is a major reason why LR tests (via anova/drop1) are preferred over Wald z-tests for inference in logistic regression.'
                }
            ]
        },

        // ============================================================
        // Section 7: Handling Overdispersion
        // ============================================================
        {
            id: 'ch05-sec07',
            title: 'Handling Overdispersion',
            content: `
                <h2>Handling Overdispersion</h2>

                <div class="env-block intuition">
                    <div class="env-title">When the Variance Is Too Large</div>
                    <div class="env-body">
                        <p>Standard GLMs (Poisson, binomial) impose a specific mean-variance relationship: for Poisson, \\(\\text{Var}(Y) = \\mu\\); for binomial, \\(\\text{Var}(Y) = m\\mu(1-\\mu)/m\\). In practice, the observed variance often exceeds this theoretical value, a phenomenon called <strong>overdispersion</strong>. Ignoring overdispersion leads to underestimated standard errors and inflated test statistics, potentially causing spurious significance.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 5.13 (Overdispersion)</div>
                    <div class="env-body">
                        <p>A model exhibits <strong>overdispersion</strong> when</p>
                        \\[
                            \\text{Var}(Y_i) > V(\\mu_i),
                        \\]
                        <p>where \\(V(\\mu_i) = b''(\\theta_i)\\) is the variance function specified by the assumed exponential family. The ratio \\(\\phi = \\text{Var}(Y_i) / V(\\mu_i)\\) is the <strong>dispersion parameter</strong>, with \\(\\phi > 1\\) indicating overdispersion and \\(\\phi < 1\\) indicating underdispersion (rare in practice).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 5.7 (Common Causes of Overdispersion)</div>
                    <div class="env-body">
                        <ul>
                            <li><strong>Unobserved heterogeneity:</strong> Omitted covariates create extra variability.</li>
                            <li><strong>Clustering:</strong> Positive correlation within groups inflates variance.</li>
                            <li><strong>Model misspecification:</strong> Wrong link function or missing interactions.</li>
                            <li><strong>Excess zeros:</strong> More zeros than predicted by Poisson or binomial.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 5.14 (Detecting Overdispersion)</div>
                    <div class="env-body">
                        <p>Two practical diagnostics:</p>
                        <ol>
                            <li><strong>Dispersion ratio:</strong> Compute \\(\\hat{\\phi} = X^2 / (n - p)\\) or \\(\\hat{\\phi} = D / (n - p)\\). Values substantially above 1 suggest overdispersion.</li>
                            <li><strong>Residual plot:</strong> Plot \\(|r_i|\\) (absolute Pearson residuals) against \\(\\hat{\\mu}_i\\). A systematic increase suggests the variance grows faster than \\(V(\\mu_i)\\).</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 5.15 (Quasi-Likelihood Adjustment)</div>
                    <div class="env-body">
                        <p>The simplest fix for overdispersion is the <strong>quasi-likelihood</strong> (or quasi-Poisson/quasi-binomial) approach. We keep the same mean model \\(g(\\mu_i) = \\mathbf{x}_i^\\top \\boldsymbol{\\beta}\\) and variance function \\(V(\\mu_i)\\), but allow \\(\\text{Var}(Y_i) = \\phi \\, V(\\mu_i)\\) with \\(\\phi\\) estimated from the data. The coefficient estimates \\(\\hat{\\boldsymbol{\\beta}}\\) remain unchanged, but standard errors are multiplied by \\(\\sqrt{\\hat{\\phi}}\\):</p>
                        \\[
                            \\widehat{\\text{Cov}}_{\\text{quasi}}(\\hat{\\boldsymbol{\\beta}}) = \\hat{\\phi} \\cdot (\\mathbf{X}^\\top \\hat{\\mathbf{W}} \\mathbf{X})^{-1}.
                        \\]
                        <p>Test statistics are divided by \\(\\hat{\\phi}\\), and we use \\(F\\)-tests instead of \\(\\chi^2\\) tests:</p>
                        \\[
                            F = \\frac{(D_0 - D_1) / q}{\\hat{\\phi}} \\sim F_{q, n-p} \\quad \\text{(approximately).}
                        \\]
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 5.7 (Quasi-Poisson for Overdispersed Counts)</div>
                    <div class="env-body">
                        <p>A study of species richness in forest plots yields Poisson regression with residual deviance 87.4 on 28 df (dispersion ratio \\(87.4/28 = 3.12\\)). The standard Poisson SE for the elevation coefficient is 0.023. After quasi-Poisson adjustment:</p>
                        <ul>
                            <li>\\(\\hat{\\phi} = 3.12\\)</li>
                            <li>Adjusted SE \\(= 0.023 \\times \\sqrt{3.12} = 0.041\\)</li>
                            <li>The z-statistic drops from \\(2.8\\) to \\(2.8 / \\sqrt{3.12} = 1.58\\), making the effect non-significant at the 5% level.</li>
                        </ul>
                        <p>This illustrates how ignoring overdispersion can lead to false positives.</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning 5.1 (Quasi-Likelihood Is Not a Full Fix)</div>
                    <div class="env-body">
                        <p>Quasi-likelihood adjusts standard errors but does not change point estimates or provide a genuine likelihood for AIC-based model comparison. For more principled approaches, consider:</p>
                        <ul>
                            <li><strong>Negative binomial regression:</strong> For count data, models \\(Y_i \\sim \\text{NB}(\\mu_i, k)\\), introducing an explicit overdispersion parameter \\(k\\).</li>
                            <li><strong>Beta-binomial:</strong> For overdispersed binomial data.</li>
                            <li><strong>Mixed models (GLMMs):</strong> Add observation-level random effects to absorb extra variation. This approach is particularly natural when overdispersion arises from clustering.</li>
                            <li><strong>Robust (sandwich) standard errors:</strong> A model-agnostic correction that provides consistent SEs even under misspecification of the variance function.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 5.6 (Sandwich Estimator)</div>
                    <div class="env-body">
                        <p>The <strong>robust (Huber-White) sandwich estimator</strong> of the covariance matrix is</p>
                        \\[
                            \\widehat{\\text{Cov}}_{\\text{robust}}(\\hat{\\boldsymbol{\\beta}}) = (\\mathbf{X}^\\top \\hat{\\mathbf{W}} \\mathbf{X})^{-1} \\left(\\sum_{i=1}^n \\hat{e}_i^2 w_i^2 \\mathbf{x}_i \\mathbf{x}_i^\\top \\right) (\\mathbf{X}^\\top \\hat{\\mathbf{W}} \\mathbf{X})^{-1},
                        \\]
                        <p>where \\(\\hat{e}_i = (y_i - \\hat{\\mu}_i) \\, d\\eta_i/d\\mu_i\\) are the working residuals. This estimator is consistent for the true covariance regardless of whether the variance function \\(V(\\mu)\\) is correctly specified.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'A binomial GLM for mortality rates in 20 experimental groups yields a residual deviance of 52.3 on 17 degrees of freedom. (a) Estimate the dispersion parameter. (b) If the standard SE for the treatment effect is 0.15, what is the adjusted SE? (c) How does this affect a 95% confidence interval for the treatment effect?',
                    hint: 'Use \\(\\hat{\\phi} = D/(n-p)\\) and multiply the SE by \\(\\sqrt{\\hat{\\phi}}\\).',
                    solution: '(a) \\(\\hat{\\phi} = 52.3 / 17 = 3.076\\). This is well above 1, indicating substantial overdispersion. (b) Adjusted SE \\(= 0.15 \\times \\sqrt{3.076} = 0.15 \\times 1.754 = 0.263\\). (c) The 95% CI width roughly doubles. If the point estimate is, say, 0.40, then the standard CI is \\(0.40 \\pm 1.96 \\times 0.15 = (0.106, 0.694)\\), while the adjusted CI is \\(0.40 \\pm 1.96 \\times 0.263 = (-0.115, 0.915)\\). The adjusted interval is much wider and now includes zero, suggesting the treatment effect may not be significant after properly accounting for overdispersion.'
                },
                {
                    question: 'Explain the difference between quasi-Poisson and negative binomial regression as approaches to overdispersion. When might you prefer one over the other?',
                    hint: 'Think about the variance functions implied by each approach and whether a full likelihood is available.',
                    solution: 'Quasi-Poisson assumes \\(\\text{Var}(Y_i) = \\phi \\mu_i\\) (variance proportional to the mean), where \\(\\phi > 1\\). It is not based on a full probability distribution; rather, it uses quasi-likelihood, specifying only the first two moments. This means AIC and other likelihood-based model selection tools are not available. Negative binomial regression assumes \\(Y_i \\sim \\text{NB}(\\mu_i, k)\\) with \\(\\text{Var}(Y_i) = \\mu_i + \\mu_i^2/k\\) (variance is quadratic in the mean). It is a genuine probability model with a full likelihood, so AIC, LR tests, and predictive distributions are all well-defined. Prefer quasi-Poisson when: (1) overdispersion is mild, (2) you want a quick correction without committing to a distributional assumption, (3) the variance appears proportional to the mean. Prefer negative binomial when: (1) you need a proper likelihood for model comparison, (2) the variance appears to grow quadratically with the mean, (3) you want to generate predictions from a well-defined distribution, (4) you are interested in estimating the overdispersion parameter explicitly.'
                }
            ]
        }
    ]
});
