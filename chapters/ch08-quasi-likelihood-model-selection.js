window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch08',
    number: 8,
    title: 'Quasi-Likelihood & Model Selection',
    subtitle: 'When the Full Likelihood Is Unknown',
    sections: [
        // ===== Section 1: Motivation: Misspecified Variance =====
        {
            id: 'ch08-sec01',
            title: 'Motivation: Misspecified Variance',
            content: `
                <h2>Motivation: Misspecified Variance</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Chapter Overview</div>
                    <div class="env-body">
                        <p>In previous chapters we built generalized linear models under the assumption that the response
                        distribution belongs to the exponential family. But what happens when the variance structure does not
                        match any known exponential family member? Overdispersed counts, correlated binary responses, and
                        clustered data all violate the neat variance-mean relationships we relied upon.</p>
                        <p>This chapter develops <strong>quasi-likelihood</strong>, a framework that requires only the first
                        two moments (mean and variance function) rather than a full distributional specification. We then
                        turn to the practical challenge of <strong>model selection</strong>: information criteria, cross-validation,
                        and the pitfalls of automated procedures.</p>
                    </div>
                </div>

                <h3>The Overdispersion Problem</h3>
                <p>Recall that for a Poisson GLM, the variance equals the mean: \\(\\text{Var}(Y_i) = \\mu_i\\).
                For a binomial GLM with \\(n_i\\) trials, \\(\\text{Var}(Y_i) = n_i \\mu_i(1 - \\mu_i)\\).
                In practice, real data often exhibit <strong>overdispersion</strong>, where the observed variability
                exceeds what the model predicts.</p>

                <div class="env-block example">
                    <div class="env-title">Example 8.1 (Overdispersed Counts)</div>
                    <div class="env-body">
                        <p>Consider counts of epileptic seizures across patients. Even after conditioning on covariates,
                        the sample variance is roughly 3 times the sample mean, far exceeding what a Poisson model allows.
                        Fitting a Poisson GLM gives:</p>
                        <ul>
                            <li>Residual deviance: 780.5 on 56 degrees of freedom</li>
                            <li>Ratio: \\(780.5 / 56 \\approx 13.9\\)</li>
                        </ul>
                        <p>A ratio of residual deviance to degrees of freedom far exceeding 1 is a hallmark of overdispersion.</p>
                    </div>
                </div>

                <h3>Consequences of Ignoring Overdispersion</h3>
                <p>When the variance is underestimated, the consequences are serious:</p>
                <ul>
                    <li><strong>Standard errors are too small</strong>: The model-based standard errors
                    rely on \\(\\text{Var}(Y_i) = \\phi \\, V(\\mu_i)\\) with \\(\\phi = 1\\). If the true
                    dispersion parameter \\(\\phi > 1\\), all standard errors are deflated by a factor of
                    \\(1/\\sqrt{\\phi}\\).</li>
                    <li><strong>Confidence intervals are too narrow</strong>: Coverage falls well below the nominal level.</li>
                    <li><strong>Test statistics are inflated</strong>: Wald tests and likelihood ratio tests reject
                    far too often, leading to spurious "significance."</li>
                    <li><strong>Point estimates remain consistent</strong>: Importantly, the regression coefficients
                    \\(\\hat{\\beta}\\) from IRLS are still consistent for \\(\\beta\\), since the estimating equations
                    depend only on the mean structure. The problem is entirely with inference.</li>
                </ul>

                <div class="env-block definition">
                    <div class="env-title">Definition 8.1 (Dispersion Parameter)</div>
                    <div class="env-body">
                        <p>In the exponential family formulation, the variance of \\(Y_i\\) is
                        \\[
                            \\text{Var}(Y_i) = \\phi \\, V(\\mu_i),
                        \\]
                        where \\(V(\\mu_i)\\) is the <strong>variance function</strong> determined by the exponential family
                        member, and \\(\\phi > 0\\) is the <strong>dispersion parameter</strong>. For the Poisson and binomial
                        families, \\(\\phi = 1\\) by construction. When \\(\\phi \\neq 1\\), we say the data exhibit
                        <strong>overdispersion</strong> (\\(\\phi > 1\\)) or <strong>underdispersion</strong> (\\(\\phi < 1\\)).</p>
                    </div>
                </div>

                <h3>Estimating the Dispersion Parameter</h3>
                <p>A simple moment-based estimator uses the Pearson residuals:</p>
                \\[
                    \\hat{\\phi} = \\frac{1}{n - p} \\sum_{i=1}^{n} \\frac{(y_i - \\hat{\\mu}_i)^2}{V(\\hat{\\mu}_i)},
                \\]
                <p>where \\(p\\) is the number of estimated parameters. This is the <strong>Pearson chi-squared statistic</strong>
                divided by its degrees of freedom. The corrected standard errors become
                \\(\\widehat{\\text{SE}}_{\\text{adj}}(\\hat{\\beta}_j) = \\sqrt{\\hat{\\phi}} \\cdot \\widehat{\\text{SE}}(\\hat{\\beta}_j)\\).</p>

                <div class="env-block remark">
                    <div class="env-title">Remark</div>
                    <div class="env-body">
                        <p>Adjusting by \\(\\hat{\\phi}\\) is a quick fix, but it implicitly assumes the variance is proportional
                        to the nominal variance function \\(V(\\mu)\\). Quasi-likelihood, which we develop next, generalizes this
                        idea by allowing an arbitrary variance function.</p>
                    </div>
                </div>
            `,
            exercises: [
                {
                    question: 'A Poisson GLM is fitted to count data with \\(n = 200\\) observations and \\(p = 5\\) parameters. The Pearson chi-squared statistic is \\(X^2 = 585\\). Estimate the dispersion parameter \\(\\hat{\\phi}\\) and explain its implication for the standard errors.',
                    hint: 'Use \\(\\hat{\\phi} = X^2 / (n - p)\\). Consider what happens to standard errors when \\(\\phi > 1\\).',
                    solution: 'We compute \\(\\hat{\\phi} = 585 / (200 - 5) = 585 / 195 = 3.0\\). Since \\(\\hat{\\phi} = 3\\) is substantially greater than 1, the data are overdispersed. The model-based standard errors (which assume \\(\\phi = 1\\)) underestimate the true variability by a factor of \\(\\sqrt{3} \\approx 1.73\\). To correct, multiply each standard error by \\(\\sqrt{3}\\). Equivalently, the corrected variance-covariance matrix is \\(3 \\cdot (\\mathbf{X}^T \\hat{\\mathbf{W}} \\mathbf{X})^{-1}\\). Confidence intervals widen and some previously "significant" coefficients may no longer be significant at the same level.'
                },
                {
                    question: 'Explain why point estimates \\(\\hat{\\beta}\\) from a Poisson GLM remain consistent even when the data are overdispersed, but the inference (standard errors, tests) is invalid.',
                    hint: 'Consider what the IRLS score equations depend on: the mean function or the full distribution?',
                    solution: 'The IRLS algorithm solves the score equations \\(\\sum_{i=1}^n \\frac{(y_i - \\mu_i)}{V(\\mu_i)} \\frac{\\partial \\mu_i}{\\partial \\beta_j} = 0\\). These equations depend only on the mean model \\(\\mu_i = g^{-1}(\\mathbf{x}_i^T \\beta)\\) and the variance function \\(V(\\mu_i)\\). As long as the mean model \\(E[Y_i] = \\mu_i\\) is correctly specified, these are unbiased estimating equations, so \\(\\hat{\\beta}\\) is consistent regardless of the true variance. However, the model-based covariance matrix \\(\\text{Cov}(\\hat{\\beta}) = \\phi (\\mathbf{X}^T \\mathbf{W} \\mathbf{X})^{-1}\\) requires knowing the true \\(\\phi\\). If we use \\(\\phi = 1\\) when the true value is larger, we underestimate \\(\\text{Cov}(\\hat{\\beta})\\), leading to anti-conservative tests and confidence intervals.'
                }
            ]
        },

        // ===== Section 2: Quasi-Likelihood Theory =====
        {
            id: 'ch08-sec02',
            title: 'Quasi-Likelihood Theory',
            content: `
                <h2>Quasi-Likelihood Theory</h2>

                <p>The key insight of quasi-likelihood is that maximum likelihood estimation for GLMs
                depends on the distribution only through the first two moments. We can therefore construct
                a "likelihood-like" objective function from any mean-variance specification.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 8.2 (Quasi-Score Function)</div>
                    <div class="env-body">
                        <p>Given a response \\(Y\\) with mean \\(\\mu = E[Y]\\) and a specified variance function
                        \\(V(\\mu)\\), the <strong>quasi-score function</strong> is defined as</p>
                        \\[
                            U(\\mu; y) = \\frac{y - \\mu}{V(\\mu)}.
                        \\]
                        <p>This has the same form as the score function from an exponential family with variance function
                        \\(V(\\mu)\\), but no full distributional assumption is made.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 8.1 (Properties of the Quasi-Score)</div>
                    <div class="env-body">
                        <p>If \\(E[Y] = \\mu\\), then the quasi-score \\(U(\\mu; Y) = (Y - \\mu)/V(\\mu)\\) satisfies:</p>
                        <ol>
                            <li>\\(E[U(\\mu; Y)] = 0\\) (unbiasedness)</li>
                            <li>\\(E\\left[\\frac{\\partial U}{\\partial \\mu}\\right] + E[U^2] = 0\\) (information identity, provided \\(\\text{Var}(Y) = \\phi V(\\mu)\\))</li>
                        </ol>
                        <p>These are precisely the properties needed to derive consistent, asymptotically normal estimators.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>For property 1: \\(E[U] = E[(Y - \\mu)/V(\\mu)] = (E[Y] - \\mu)/V(\\mu) = 0\\).</p>
                        <p>For property 2: We have \\(\\partial U / \\partial \\mu = -1/V(\\mu) + (y - \\mu) V'(\\mu)/V(\\mu)^2\\).
                        Taking expectations, \\(E[\\partial U / \\partial \\mu] = -1/V(\\mu)\\) since \\(E[Y - \\mu] = 0\\).
                        Also, \\(E[U^2] = E[(Y - \\mu)^2] / V(\\mu)^2 = \\phi V(\\mu) / V(\\mu)^2 = \\phi / V(\\mu)\\).
                        When \\(\\phi = 1\\), this gives \\(E[\\partial U/\\partial \\mu] + E[U^2] = -1/V(\\mu) + 1/V(\\mu) = 0\\).
                        For general \\(\\phi\\), the identity becomes \\(E[\\partial U/\\partial \\mu] = -E[U^2]/\\phi\\).</p>
                        <div class="qed">∎</div>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 8.3 (Quasi-Likelihood Function)</div>
                    <div class="env-body">
                        <p>The <strong>quasi-log-likelihood</strong> for a single observation is defined by integrating the quasi-score:</p>
                        \\[
                            Q(\\mu; y) = \\int_{y}^{\\mu} \\frac{y - t}{V(t)} \\, dt.
                        \\]
                        <p>For \\(n\\) independent observations, the total quasi-log-likelihood is
                        \\(Q(\\boldsymbol{\\mu}; \\mathbf{y}) = \\sum_{i=1}^{n} Q(\\mu_i; y_i)\\).</p>
                    </div>
                </div>

                <h3>Common Variance Functions and Their Quasi-Likelihoods</h3>

                <table style="width:100%; border-collapse:collapse; margin:1em 0;">
                    <thead>
                        <tr style="border-bottom:2px solid #30363d;">
                            <th style="text-align:left; padding:6px;">Variance Function \\(V(\\mu)\\)</th>
                            <th style="text-align:left; padding:6px;">Corresponding Distribution</th>
                            <th style="text-align:left; padding:6px;">Quasi-Likelihood \\(Q(\\mu; y)\\)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom:1px solid #21262d;">
                            <td style="padding:6px;">\\(1\\)</td>
                            <td style="padding:6px;">Normal</td>
                            <td style="padding:6px;">\\(-\\frac{1}{2}(y - \\mu)^2\\)</td>
                        </tr>
                        <tr style="border-bottom:1px solid #21262d;">
                            <td style="padding:6px;">\\(\\mu\\)</td>
                            <td style="padding:6px;">Poisson</td>
                            <td style="padding:6px;">\\(y \\log \\mu - \\mu\\)</td>
                        </tr>
                        <tr style="border-bottom:1px solid #21262d;">
                            <td style="padding:6px;">\\(\\mu(1 - \\mu)\\)</td>
                            <td style="padding:6px;">Binomial</td>
                            <td style="padding:6px;">\\(y \\log \\frac{\\mu}{1-\\mu} + \\log(1-\\mu)\\)</td>
                        </tr>
                        <tr style="border-bottom:1px solid #21262d;">
                            <td style="padding:6px;">\\(\\mu^2\\)</td>
                            <td style="padding:6px;">Gamma</td>
                            <td style="padding:6px;">\\(-y/\\mu - \\log \\mu\\)</td>
                        </tr>
                        <tr>
                            <td style="padding:6px;">\\(\\mu^3\\)</td>
                            <td style="padding:6px;">Inverse Gaussian</td>
                            <td style="padding:6px;">\\(-y/(2\\mu^2) + 1/\\mu\\)</td>
                        </tr>
                    </tbody>
                </table>

                <div class="env-block remark">
                    <div class="env-title">Remark (Wedderburn, 1974)</div>
                    <div class="env-body">
                        <p>Wedderburn introduced quasi-likelihood precisely for situations where we are confident in
                        the mean-variance relationship but unwilling to specify a full distribution. A classic example
                        is \\(V(\\mu) = \\mu^p\\) for some power \\(p\\). When \\(p = 1\\), we recover Poisson; \\(p = 2\\), Gamma;
                        \\(p = 3\\), inverse Gaussian. But \\(p = 1.5\\) corresponds to no known exponential family member,
                        yet the quasi-likelihood framework handles it seamlessly.</p>
                    </div>
                </div>

                <h3>Quasi-Likelihood Estimation in GLMs</h3>
                <p>For a GLM with link function \\(g(\\mu_i) = \\mathbf{x}_i^T \\beta\\), the quasi-score equations for
                \\(\\beta\\) are:</p>
                \\[
                    \\sum_{i=1}^{n} \\frac{(y_i - \\mu_i)}{\\phi \\, V(\\mu_i)} \\frac{\\partial \\mu_i}{\\partial \\beta_j} = 0, \\quad j = 1, \\ldots, p.
                \\]
                <p>These are identical in form to the score equations from a full likelihood, so IRLS works
                without modification. The resulting estimator \\(\\hat{\\beta}\\) is called the
                <strong>quasi-likelihood estimator</strong> (QLE).</p>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 8.2 (Asymptotic Distribution of QLE)</div>
                    <div class="env-body">
                        <p>Under regularity conditions and correct specification of the first two moments,</p>
                        \\[
                            \\sqrt{n}(\\hat{\\beta} - \\beta_0) \\xrightarrow{d} N\\bigl(0, \\, \\phi \\, (\\mathbf{X}^T \\mathbf{W} \\mathbf{X})^{-1}\\bigr),
                        \\]
                        <p>where \\(\\mathbf{W} = \\text{diag}\\bigl(\\frac{1}{V(\\mu_i)} \\bigl(\\frac{d\\mu_i}{d\\eta_i}\\bigr)^2\\bigr)\\)
                        and \\(\\phi\\) is estimated by \\(\\hat{\\phi}\\) as before.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch08-quasi-score',
                    title: 'Quasi-Score Function for Different Variance Assumptions',
                    description: 'Visualizes the quasi-score U(mu; y) = (y - mu)/V(mu) for fixed y and different variance functions V(mu). Adjust y and the variance power p to see how the score landscape changes.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 50, originX: 80, originY: 200
                        });

                        var yObs = 3.0;
                        var power = 1.0;

                        function varianceFunc(mu, p) {
                            if (mu <= 0.01) return Math.pow(0.01, p);
                            return Math.pow(mu, p);
                        }

                        function quasiScore(mu, y, p) {
                            return (y - mu) / varianceFunc(mu, p);
                        }

                        function draw() {
                            viz.clear();

                            var xMin = 0.2;
                            var xMax = 8;
                            var yMin = -6;
                            var yMax = 6;

                            // Draw grid and axes
                            viz.ctx.strokeStyle = viz.colors.grid;
                            viz.ctx.lineWidth = 0.5;
                            for (var gx = 0; gx <= 8; gx++) {
                                var sx = viz.toScreen(gx, 0)[0];
                                viz.ctx.beginPath();
                                viz.ctx.moveTo(sx, 0);
                                viz.ctx.lineTo(sx, viz.height);
                                viz.ctx.stroke();
                            }
                            for (var gy = -6; gy <= 6; gy += 2) {
                                var sy = viz.toScreen(0, gy)[1];
                                viz.ctx.beginPath();
                                viz.ctx.moveTo(0, sy);
                                viz.ctx.lineTo(viz.width, sy);
                                viz.ctx.stroke();
                            }

                            // Axes
                            viz.ctx.strokeStyle = viz.colors.axis;
                            viz.ctx.lineWidth = 1.5;
                            viz.ctx.beginPath();
                            viz.ctx.moveTo(viz.toScreen(0, 0)[0], 0);
                            viz.ctx.lineTo(viz.toScreen(0, 0)[0], viz.height);
                            viz.ctx.stroke();
                            viz.ctx.beginPath();
                            viz.ctx.moveTo(0, viz.toScreen(0, 0)[1]);
                            viz.ctx.lineTo(viz.width, viz.toScreen(0, 0)[1]);
                            viz.ctx.stroke();

                            // Tick labels on x-axis
                            viz.ctx.fillStyle = viz.colors.text;
                            viz.ctx.font = '11px -apple-system,sans-serif';
                            viz.ctx.textAlign = 'center';
                            viz.ctx.textBaseline = 'top';
                            for (var tx = 1; tx <= 8; tx++) {
                                viz.ctx.fillText(tx.toString(), viz.toScreen(tx, 0)[0], viz.toScreen(tx, 0)[1] + 4);
                            }
                            viz.ctx.textAlign = 'right';
                            viz.ctx.textBaseline = 'middle';
                            for (var ty = -6; ty <= 6; ty += 2) {
                                if (ty === 0) continue;
                                viz.ctx.fillText(ty.toString(), viz.toScreen(0, ty)[0] - 6, viz.toScreen(0, ty)[1]);
                            }

                            // Draw quasi-score for different powers
                            var powers = [
                                { p: 0, label: 'V(mu)=1 (Normal)', color: viz.colors.blue },
                                { p: 1, label: 'V(mu)=mu (Poisson)', color: viz.colors.green },
                                { p: 2, label: 'V(mu)=mu^2 (Gamma)', color: viz.colors.orange }
                            ];

                            for (var k = 0; k < powers.length; k++) {
                                var pw = powers[k];
                                viz.drawFunction(
                                    function(mu) { return quasiScore(mu, yObs, pw.p); },
                                    xMin, xMax, pw.color, 2, 300
                                );
                            }

                            // Draw the user-selected power
                            if (power !== 0 && power !== 1 && power !== 2) {
                                viz.drawFunction(
                                    function(mu) { return quasiScore(mu, yObs, power); },
                                    xMin, xMax, viz.colors.purple, 2.5, 300
                                );
                            }

                            // Mark the zero crossing at mu = y
                            viz.drawPoint(yObs, 0, viz.colors.red, 'mu=y', 6);

                            // Vertical line at y
                            viz.drawSegment(yObs, yMin, yObs, yMax, viz.colors.red, 1, true);

                            // Legend
                            var legendY = 20;
                            for (var j = 0; j < powers.length; j++) {
                                viz.ctx.fillStyle = powers[j].color;
                                viz.ctx.fillRect(viz.width - 200, legendY + j * 18, 12, 12);
                                viz.ctx.fillStyle = viz.colors.text;
                                viz.ctx.font = '11px -apple-system,sans-serif';
                                viz.ctx.textAlign = 'left';
                                viz.ctx.textBaseline = 'top';
                                viz.ctx.fillText(powers[j].label, viz.width - 184, legendY + j * 18);
                            }
                            if (power !== 0 && power !== 1 && power !== 2) {
                                viz.ctx.fillStyle = viz.colors.purple;
                                viz.ctx.fillRect(viz.width - 200, legendY + 3 * 18, 12, 12);
                                viz.ctx.fillStyle = viz.colors.text;
                                viz.ctx.textAlign = 'left';
                                viz.ctx.textBaseline = 'top';
                                viz.ctx.fillText('V(mu)=mu^' + power.toFixed(1) + ' (custom)', viz.width - 184, legendY + 3 * 18);
                            }

                            // Labels
                            viz.screenText('Quasi-Score: U(mu; y) = (y - mu) / V(mu)', viz.width / 2, 14, viz.colors.white, 13, 'center', 'top');
                            viz.screenText('mu', viz.width - 15, viz.toScreen(0, 0)[1] - 10, viz.colors.text, 12, 'right', 'bottom');
                            viz.screenText('U(mu)', viz.toScreen(0, 0)[0] + 10, 14, viz.colors.text, 12, 'left', 'top');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Observed y', 0.5, 7, yObs, 0.1, function(val) {
                            yObs = val;
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Variance power p', 0, 3, power, 0.1, function(val) {
                            power = val;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Derive the quasi-likelihood function \\(Q(\\mu; y)\\) for the variance function \\(V(\\mu) = \\mu^{1.5}\\). This variance does not correspond to any standard exponential family member.',
                    hint: 'Integrate the quasi-score \\(U(\\mu; y) = (y - \\mu)/\\mu^{1.5}\\) from \\(y\\) to \\(\\mu\\).',
                    solution: 'We compute \\(Q(\\mu; y) = \\int_y^\\mu \\frac{y - t}{t^{1.5}} \\, dt = \\int_y^\\mu \\bigl(y t^{-1.5} - t^{-0.5}\\bigr) dt\\). Evaluating: \\(\\int y t^{-1.5} dt = y \\cdot \\frac{t^{-0.5}}{-0.5} = -2y t^{-0.5}\\) and \\(\\int t^{-0.5} dt = 2t^{0.5}\\). Therefore \\(Q(\\mu; y) = \\bigl[-2y t^{-0.5} - 2t^{0.5}\\bigr]_y^\\mu = -2y \\mu^{-0.5} - 2\\mu^{0.5} + 2y \\cdot y^{-0.5} + 2y^{0.5} = -2y/\\sqrt{\\mu} - 2\\sqrt{\\mu} + 2\\sqrt{y} + 2\\sqrt{y}\\). Simplifying: \\(Q(\\mu; y) = -2(y/\\sqrt{\\mu} + \\sqrt{\\mu}) + 4\\sqrt{y}\\). This is maximized at \\(\\mu = y\\), as required.'
                },
                {
                    question: 'Show that when \\(V(\\mu) = \\mu\\), the quasi-likelihood \\(Q(\\mu; y) = y \\log \\mu - \\mu\\) coincides (up to a function of \\(y\\) alone) with the Poisson log-likelihood.',
                    hint: 'Write the Poisson log-likelihood \\(\\ell(\\mu; y) = y \\log \\mu - \\mu - \\log(y!)\\) and compare.',
                    solution: 'The Poisson PMF is \\(P(Y = y) = e^{-\\mu} \\mu^y / y!\\), so \\(\\ell(\\mu; y) = y \\log \\mu - \\mu - \\log(y!)\\). The quasi-likelihood for \\(V(\\mu) = \\mu\\) is \\(Q(\\mu; y) = \\int_y^\\mu \\frac{y - t}{t} dt = \\int_y^\\mu (y/t - 1) dt = [y \\log t - t]_y^\\mu = y \\log \\mu - \\mu - y \\log y + y\\). Thus \\(Q(\\mu; y) = (y \\log \\mu - \\mu) + (y - y \\log y)\\). Since \\(y - y \\log y\\) depends only on \\(y\\) (not \\(\\mu\\)), maximizing \\(Q\\) over \\(\\mu\\) is equivalent to maximizing the Poisson log-likelihood. The quasi-likelihood and the true likelihood give identical estimators.'
                }
            ]
        },

        // ===== Section 3: Robust Standard Errors: The Sandwich =====
        {
            id: 'ch08-sec03',
            title: 'Robust Standard Errors: The Sandwich',
            content: `
                <h2>Robust Standard Errors: The Sandwich</h2>

                <p>Even if we are unsure about the variance function, we can still obtain valid standard errors
                using the <strong>sandwich estimator</strong>. This is one of the most practically important
                results in applied statistics.</p>

                <h3>The General Principle</h3>
                <p>Consider estimating equations of the form \\(\\sum_{i=1}^n \\psi(Y_i, \\beta) = 0\\).
                Under regularity conditions, the solution \\(\\hat{\\beta}\\) satisfies</p>
                \\[
                    \\sqrt{n}(\\hat{\\beta} - \\beta_0) \\xrightarrow{d} N(0, \\mathbf{A}^{-1} \\mathbf{B} \\mathbf{A}^{-T}),
                \\]
                <p>where</p>
                \\[
                    \\mathbf{A} = E\\left[\\frac{\\partial \\psi}{\\partial \\beta}\\right], \\quad
                    \\mathbf{B} = E[\\psi \\psi^T].
                \\]
                <p>The matrix \\(\\mathbf{A}^{-1} \\mathbf{B} \\mathbf{A}^{-T}\\) is called the <strong>sandwich</strong>
                because the "meat" \\(\\mathbf{B}\\) is sandwiched between two slices of "bread" \\(\\mathbf{A}^{-1}\\).</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 8.4 (Sandwich Variance Estimator)</div>
                    <div class="env-body">
                        <p>For a GLM with working variance \\(V(\\mu_i)\\), the <strong>sandwich</strong> (or
                        <strong>Huber-White</strong> or <strong>robust</strong>) variance estimator is</p>
                        \\[
                            \\widehat{\\text{Cov}}_{\\text{sand}}(\\hat{\\beta}) = \\hat{\\mathbf{A}}^{-1} \\hat{\\mathbf{B}} \\hat{\\mathbf{A}}^{-T},
                        \\]
                        <p>where</p>
                        \\[
                            \\hat{\\mathbf{A}} = \\sum_{i=1}^n \\frac{1}{V(\\hat{\\mu}_i)} \\left(\\frac{d\\mu_i}{d\\eta_i}\\right)^2 \\mathbf{x}_i \\mathbf{x}_i^T = \\mathbf{X}^T \\hat{\\mathbf{W}} \\mathbf{X},
                        \\]
                        \\[
                            \\hat{\\mathbf{B}} = \\sum_{i=1}^n \\frac{(y_i - \\hat{\\mu}_i)^2}{V(\\hat{\\mu}_i)^2} \\left(\\frac{d\\mu_i}{d\\eta_i}\\right)^2 \\mathbf{x}_i \\mathbf{x}_i^T.
                        \\]
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 8.3 (Consistency of the Sandwich Estimator)</div>
                    <div class="env-body">
                        <p>The sandwich estimator \\(\\hat{\\mathbf{A}}^{-1} \\hat{\\mathbf{B}} \\hat{\\mathbf{A}}^{-T}\\)
                        is a consistent estimator of \\(\\text{Cov}(\\hat{\\beta})\\) provided:</p>
                        <ol>
                            <li>The mean model \\(E[Y_i] = \\mu_i = g^{-1}(\\mathbf{x}_i^T \\beta)\\) is correctly specified.</li>
                            <li>The observations are independent (or independence within clusters, for clustered data).</li>
                        </ol>
                        <p>Crucially, no assumption about the variance function \\(V(\\mu)\\) is needed. The estimator
                        is consistent even if the variance is completely misspecified.</p>
                    </div>
                </div>

                <h3>When Do Model-Based and Sandwich Agree?</h3>
                <p>If the variance model is correct (\\(\\text{Var}(Y_i) = \\phi V(\\mu_i)\\) for all \\(i\\)), then
                \\(\\mathbf{B} = \\phi \\, \\mathbf{A}\\), and the sandwich simplifies to
                \\(\\mathbf{A}^{-1} (\\phi \\mathbf{A}) \\mathbf{A}^{-T} = \\phi \\mathbf{A}^{-1}\\), which is exactly
                the model-based variance. Thus:</p>
                <ul>
                    <li>If model-based and sandwich standard errors <strong>agree</strong>, the variance model is adequate.</li>
                    <li>If they <strong>disagree</strong>, the variance model is likely misspecified. Trust the sandwich.</li>
                </ul>

                <div class="env-block warning">
                    <div class="env-title">Warning: The Sandwich Is Not Free</div>
                    <div class="env-body">
                        <p>The sandwich estimator protects against variance misspecification, but it comes at a cost:</p>
                        <ul>
                            <li>It requires a <strong>large sample</strong>. In small samples, the sandwich can be liberal
                            (anti-conservative). Bias corrections (HC1, HC2, HC3) help but do not fully solve this.</li>
                            <li>It does <strong>not protect against mean misspecification</strong>. If \\(E[Y_i] \\neq g^{-1}(\\mathbf{x}_i^T \\beta)\\),
                            both \\(\\hat{\\beta}\\) and its sandwich variance are meaningless.</li>
                            <li>It is <strong>less efficient</strong> than the model-based estimator when the model is correct,
                            since it estimates more parameters (each \\((y_i - \\hat{\\mu}_i)^2\\) contributes individually
                            rather than being pooled into a single \\(\\hat{\\phi}\\)).</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 8.2 (Comparing Standard Errors)</div>
                    <div class="env-body">
                        <p>Suppose we fit a logistic regression for the probability of disease given age.
                        The model-based SE for the age coefficient is 0.012, while the sandwich SE is 0.019.
                        The ratio 0.019/0.012 = 1.58 suggests substantial departure from the binomial variance.
                        This could arise from unmodeled clustering (e.g., patients within hospitals) or
                        heterogeneity in risk beyond what age captures.</p>
                    </div>
                </div>

                <h3>HC Variants</h3>
                <p>Several finite-sample corrections have been proposed:</p>
                <ul>
                    <li><strong>HC0</strong> (White, 1980): The basic sandwich as defined above.</li>
                    <li><strong>HC1</strong>: Multiply by \\(n/(n-p)\\), analogous to using \\(n-p\\) in the denominator of \\(\\hat{\\sigma}^2\\) in OLS.</li>
                    <li><strong>HC2</strong>: Replace \\((y_i - \\hat{\\mu}_i)^2\\) with \\((y_i - \\hat{\\mu}_i)^2 / (1 - h_{ii})\\), where \\(h_{ii}\\) is the leverage.</li>
                    <li><strong>HC3</strong>: Use \\((y_i - \\hat{\\mu}_i)^2 / (1 - h_{ii})^2\\); tends to be most conservative.</li>
                </ul>
            `,
            exercises: [
                {
                    question: 'In a GLM with correctly specified variance \\(\\text{Var}(Y_i) = \\phi V(\\mu_i)\\), show that the sandwich estimator reduces to the model-based variance \\(\\phi (\\mathbf{X}^T \\mathbf{W} \\mathbf{X})^{-1}\\).',
                    hint: 'Compute \\(\\mathbf{B}\\) under the assumption that \\(E[(Y_i - \\mu_i)^2] = \\phi V(\\mu_i)\\) and simplify.',
                    solution: 'Under the correct variance model, \\(E[(Y_i - \\mu_i)^2] = \\phi V(\\mu_i)\\). The meat matrix becomes \\(\\mathbf{B} = \\sum_i \\frac{\\phi V(\\mu_i)}{V(\\mu_i)^2} (d\\mu_i/d\\eta_i)^2 \\mathbf{x}_i \\mathbf{x}_i^T = \\phi \\sum_i \\frac{1}{V(\\mu_i)} (d\\mu_i/d\\eta_i)^2 \\mathbf{x}_i \\mathbf{x}_i^T = \\phi \\mathbf{A}\\). Substituting into the sandwich: \\(\\mathbf{A}^{-1} \\mathbf{B} \\mathbf{A}^{-T} = \\mathbf{A}^{-1} (\\phi \\mathbf{A}) \\mathbf{A}^{-T} = \\phi \\mathbf{A}^{-1} \\mathbf{A} \\mathbf{A}^{-T} = \\phi \\mathbf{A}^{-T}\\). Since \\(\\mathbf{A} = \\mathbf{X}^T \\mathbf{W} \\mathbf{X}\\) is symmetric, \\(\\mathbf{A}^{-T} = \\mathbf{A}^{-1}\\), giving \\(\\phi (\\mathbf{X}^T \\mathbf{W} \\mathbf{X})^{-1}\\), the model-based variance.'
                },
                {
                    question: 'A researcher fits a Poisson GLM and reports both model-based and sandwich standard errors. For one coefficient, the model-based SE is 0.05 and the sandwich SE is 0.11. What does this discrepancy suggest? What should the researcher do?',
                    hint: 'Consider what causes the sandwich to be larger than the model-based SE. Think about the ratio.',
                    solution: 'The sandwich SE is 2.2 times the model-based SE, suggesting the Poisson variance assumption \\(\\text{Var}(Y) = \\mu\\) substantially underestimates the actual variability. The ratio of variances is \\((0.11/0.05)^2 \\approx 4.84\\), suggesting an effective dispersion parameter around 4.84. Possible causes include: (1) overdispersion from unmodeled heterogeneity, (2) clustering in the data, (3) excess zeros. The researcher should: (a) use the sandwich SEs for inference as they are valid regardless of variance misspecification; (b) investigate the source of overdispersion; (c) consider alternative models such as negative binomial regression (which directly models overdispersion), quasi-Poisson regression with estimated \\(\\phi\\), or zero-inflated models if there are excess zeros; (d) if clustering is present, use GEE with an exchangeable correlation structure.'
                }
            ]
        },

        // ===== Section 4: Introduction to GEE =====
        {
            id: 'ch08-sec04',
            title: 'Introduction to GEE',
            content: `
                <h2>Introduction to GEE</h2>

                <p>Generalized Estimating Equations (GEE), introduced by Liang and Zeger (1986), extend
                the quasi-likelihood idea to handle <strong>correlated data</strong>. When observations are
                clustered (patients within hospitals, repeated measurements on the same subject), the
                independence assumption underlying standard GLMs breaks down.</p>

                <h3>Setting</h3>
                <p>Suppose we have \\(K\\) clusters, with cluster \\(k\\) containing \\(n_k\\) observations.
                Let \\(\\mathbf{Y}_k = (Y_{k1}, \\ldots, Y_{kn_k})^T\\) be the response vector for cluster \\(k\\),
                with</p>
                \\[
                    E[Y_{ki}] = \\mu_{ki} = g^{-1}(\\mathbf{x}_{ki}^T \\beta), \\quad \\text{Var}(Y_{ki}) = \\phi V(\\mu_{ki}).
                \\]

                <div class="env-block definition">
                    <div class="env-title">Definition 8.5 (Working Correlation Matrix)</div>
                    <div class="env-body">
                        <p>The <strong>working correlation matrix</strong> \\(\\mathbf{R}(\\alpha)\\) is an \\(n_k \\times n_k\\)
                        matrix that specifies the assumed correlation structure within cluster \\(k\\). Common choices:</p>
                        <ul>
                            <li><strong>Independence</strong>: \\(\\mathbf{R} = \\mathbf{I}\\) (no within-cluster correlation)</li>
                            <li><strong>Exchangeable</strong>: \\(R_{ij} = \\alpha\\) for \\(i \\neq j\\) (constant pairwise correlation)</li>
                            <li><strong>AR(1)</strong>: \\(R_{ij} = \\alpha^{|i-j|}\\) (exponentially decaying correlation for ordered observations)</li>
                            <li><strong>Unstructured</strong>: \\(R_{ij} = \\alpha_{ij}\\) (separate parameter for each pair)</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 8.6 (GEE Estimating Equations)</div>
                    <div class="env-body">
                        <p>The GEE estimating equations for \\(\\beta\\) are</p>
                        \\[
                            \\sum_{k=1}^{K} \\mathbf{D}_k^T \\mathbf{V}_k^{-1} (\\mathbf{Y}_k - \\boldsymbol{\\mu}_k) = \\mathbf{0},
                        \\]
                        <p>where \\(\\mathbf{D}_k = \\partial \\boldsymbol{\\mu}_k / \\partial \\beta\\) is the \\(n_k \\times p\\)
                        matrix of derivatives, and \\(\\mathbf{V}_k = \\phi \\, \\mathbf{A}_k^{1/2} \\mathbf{R}(\\alpha) \\mathbf{A}_k^{1/2}\\)
                        is the working covariance matrix of \\(\\mathbf{Y}_k\\), with
                        \\(\\mathbf{A}_k = \\text{diag}(V(\\mu_{k1}), \\ldots, V(\\mu_{kn_k}))\\).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 8.4 (GEE Consistency and Robustness)</div>
                    <div class="env-body">
                        <p>Under regularity conditions:</p>
                        <ol>
                            <li>The GEE estimator \\(\\hat{\\beta}_{\\text{GEE}}\\) is <strong>consistent</strong> for
                            \\(\\beta\\) as \\(K \\to \\infty\\), provided the mean model is correctly specified,
                            <em>regardless</em> of whether \\(\\mathbf{R}(\\alpha)\\) is correct.</li>
                            <li>The <strong>robust (sandwich) variance</strong> is
                            \\[
                                \\widehat{\\text{Cov}}(\\hat{\\beta}) = \\hat{\\mathbf{M}}_0^{-1} \\hat{\\mathbf{M}}_1 \\hat{\\mathbf{M}}_0^{-1},
                            \\]
                            where \\(\\hat{\\mathbf{M}}_0 = \\sum_k \\mathbf{D}_k^T \\mathbf{V}_k^{-1} \\mathbf{D}_k\\) and
                            \\(\\hat{\\mathbf{M}}_1 = \\sum_k \\mathbf{D}_k^T \\mathbf{V}_k^{-1} \\hat{\\mathbf{e}}_k \\hat{\\mathbf{e}}_k^T \\mathbf{V}_k^{-1} \\mathbf{D}_k\\),
                            with \\(\\hat{\\mathbf{e}}_k = \\mathbf{Y}_k - \\hat{\\boldsymbol{\\mu}}_k\\).</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition: Why Does the Working Correlation Matter?</div>
                    <div class="env-body">
                        <p>If GEE is consistent regardless of the working correlation, why bother choosing it carefully?
                        The answer is <strong>efficiency</strong>. The closer \\(\\mathbf{R}(\\alpha)\\) is to the true
                        correlation, the more efficient \\(\\hat{\\beta}\\) will be (smaller variance). Think of it as
                        using the right weights in a weighted least squares problem: wrong weights still give unbiased
                        estimates, but right weights minimize variance.</p>
                    </div>
                </div>

                <h3>GEE Algorithm</h3>
                <p>GEE is solved iteratively:</p>
                <ol>
                    <li>Initialize \\(\\hat{\\beta}^{(0)}\\) (e.g., from an independence GLM).</li>
                    <li>Compute residuals \\(e_{ki} = y_{ki} - \\hat{\\mu}_{ki}\\) and estimate \\(\\alpha\\) and \\(\\phi\\)
                    from the standardized residuals.</li>
                    <li>Update \\(\\hat{\\beta}\\) by solving the GEE with current \\(\\hat{\\alpha}\\) and \\(\\hat{\\phi}\\).</li>
                    <li>Repeat steps 2-3 until convergence.</li>
                </ol>

                <div class="env-block remark">
                    <div class="env-title">Remark (GEE vs. Mixed Models)</div>
                    <div class="env-body">
                        <p>GEE and mixed models both handle correlated data, but they answer different questions.
                        GEE estimates <strong>population-averaged</strong> (marginal) effects: "How does the average
                        response change with a covariate, averaging over the random effects?" Mixed models estimate
                        <strong>subject-specific</strong> (conditional) effects: "How does the response change for a
                        given subject?" For linear models with identity link these coincide, but for nonlinear links
                        (logistic, log) they generally differ.</p>
                    </div>
                </div>
            `,
            exercises: [
                {
                    question: 'Explain why GEE requires the number of clusters \\(K \\to \\infty\\) for consistency, rather than the total number of observations \\(N = \\sum_k n_k \\to \\infty\\).',
                    hint: 'Consider what serves as the independent unit in the sandwich variance calculation.',
                    solution: 'In GEE, observations within a cluster are correlated, so each cluster contributes essentially one independent "piece" of information to the sandwich estimator. The sandwich variance is \\(\\hat{\\mathbf{M}}_0^{-1} \\hat{\\mathbf{M}}_1 \\hat{\\mathbf{M}}_0^{-1}\\), where \\(\\hat{\\mathbf{M}}_1\\) sums over clusters (not individual observations). The law of large numbers and CLT apply to the sum over \\(K\\) independent cluster contributions. If \\(K\\) is small (e.g., 10 hospitals each with 1000 patients), the sandwich estimator is based on only 10 independent terms, regardless of the 10,000 total observations. This leads to poor finite-sample performance of the sandwich SE. A common rule of thumb is that GEE with robust SE requires at least 30-50 clusters for reliable inference.'
                },
                {
                    question: 'For a longitudinal study with 5 time points per subject, compare the exchangeable and AR(1) working correlation structures. When would you prefer each?',
                    hint: 'Think about the nature of the correlation: is it constant across all pairs of time points, or does it decay with temporal distance?',
                    solution: 'The exchangeable structure assumes \\(\\text{Corr}(Y_{ki}, Y_{kj}) = \\alpha\\) for all \\(i \\neq j\\). This is appropriate when time ordering does not matter, for instance when the "time points" are actually unordered repeated measurements (e.g., multiple organs in the same patient). The AR(1) structure assumes \\(\\text{Corr}(Y_{ki}, Y_{kj}) = \\alpha^{|i-j|}\\), so correlation decays exponentially with temporal distance. This is more natural for longitudinal data where measurements closer in time are more similar. For example, with \\(\\alpha = 0.8\\): adjacent time points have correlation 0.8, two apart have 0.64, three apart have 0.512, and four apart have 0.41. If the true correlation is approximately constant (e.g., a stable patient trait), exchangeable is more efficient. If it decays with time (e.g., a fluctuating biomarker), AR(1) is more efficient. In either case, the sandwich SE protects against misspecification.'
                }
            ]
        },

        // ===== Section 5: Information Criteria: AIC, BIC, QIC =====
        {
            id: 'ch08-sec05',
            title: 'Information Criteria: AIC, BIC, QIC',
            content: `
                <h2>Information Criteria: AIC, BIC, QIC</h2>

                <p>Having developed tools for estimation and inference under misspecification, we now
                turn to the challenge of <strong>model selection</strong>: choosing among competing models
                that differ in their covariates, link functions, or variance structures.</p>

                <h3>Akaike Information Criterion (AIC)</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 8.7 (AIC)</div>
                    <div class="env-body">
                        <p>The <strong>Akaike Information Criterion</strong> (Akaike, 1973) is defined as</p>
                        \\[
                            \\text{AIC} = -2 \\ell(\\hat{\\beta}) + 2p,
                        \\]
                        <p>where \\(\\ell(\\hat{\\beta})\\) is the maximized log-likelihood and \\(p\\) is the number of
                        estimated parameters. Smaller AIC indicates a better model.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 8.5 (AIC as KL Divergence Estimator)</div>
                    <div class="env-body">
                        <p>AIC estimates (up to a constant) the expected Kullback-Leibler divergence from the true
                        data-generating distribution \\(f\\) to the fitted model \\(g(\\cdot; \\hat{\\beta})\\):</p>
                        \\[
                            E\\bigl[\\text{KL}(f \\| g(\\cdot; \\hat{\\beta}))\\bigr] \\approx -\\ell(\\hat{\\beta}) + p.
                        \\]
                        <p>The \\(2p\\) penalty corrects for the optimism of using the same data for fitting and evaluation.
                        AIC is asymptotically equivalent to leave-one-out cross-validation for regular parametric models.</p>
                    </div>
                </div>

                <h3>Bayesian Information Criterion (BIC)</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 8.8 (BIC)</div>
                    <div class="env-body">
                        <p>The <strong>Bayesian Information Criterion</strong> (Schwarz, 1978) is</p>
                        \\[
                            \\text{BIC} = -2 \\ell(\\hat{\\beta}) + p \\log n.
                        \\]
                        <p>The penalty \\(p \\log n\\) is larger than \\(2p\\) for \\(n \\geq 8\\), so BIC penalizes
                        complexity more heavily and tends to select simpler models.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition: AIC vs. BIC</div>
                    <div class="env-body">
                        <p>AIC and BIC answer <strong>different questions</strong>:</p>
                        <ul>
                            <li><strong>AIC</strong>: "Which model predicts future data best?" (prediction-optimal; asymptotically
                            equivalent to LOO-CV)</li>
                            <li><strong>BIC</strong>: "Which model is most likely to be the true model?" (consistent model selection;
                            converges to the true model as \\(n \\to \\infty\\) if it is in the candidate set)</li>
                        </ul>
                        <p>In practice: AIC tends to overfit (selects models that are too complex), while BIC tends to
                        underfit (selects models that are too simple). There is no universally "better" criterion;
                        the choice depends on whether your goal is prediction or identification of a parsimonious truth.</p>
                    </div>
                </div>

                <h3>QIC for Quasi-Likelihood and GEE</h3>

                <p>When we use quasi-likelihood or GEE, there is no true log-likelihood \\(\\ell\\). Pan (2001)
                proposed the <strong>Quasi-likelihood under the Independence model Criterion</strong>.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 8.9 (QIC)</div>
                    <div class="env-body">
                        <p>For GEE with working correlation \\(\\mathbf{R}\\), the QIC is</p>
                        \\[
                            \\text{QIC} = -2 Q(\\hat{\\beta}_{\\mathbf{R}}; \\mathbf{I}) + 2 \\, \\text{trace}(\\hat{\\Omega}_I \\hat{\\Sigma}_{\\mathbf{R}}),
                        \\]
                        <p>where \\(Q(\\hat{\\beta}_{\\mathbf{R}}; \\mathbf{I})\\) is the quasi-likelihood evaluated under
                        independence, \\(\\hat{\\Omega}_I\\) is the naive (model-based) variance from the independence model,
                        and \\(\\hat{\\Sigma}_{\\mathbf{R}}\\) is the robust (sandwich) variance from the GEE with working
                        correlation \\(\\mathbf{R}\\).</p>
                        <p>For choosing among covariate subsets (with fixed \\(\\mathbf{R}\\)), a simpler version is used:</p>
                        \\[
                            \\text{QIC}_u = -2 Q(\\hat{\\beta}_{\\mathbf{R}}; \\mathbf{I}) + 2p.
                        \\]
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark</div>
                    <div class="env-body">
                        <p>QIC serves two purposes: (1) select the best working correlation structure (use full QIC),
                        and (2) select covariates within a given correlation structure (use QIC_u). The full QIC accounts
                        for the fact that different working correlations lead to different effective degrees of freedom
                        via the trace penalty.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch08-info-criteria',
                    title: 'Model Selection Criteria vs. Model Size',
                    description: 'Compares AIC and BIC as functions of model size (number of parameters). Adjust the sample size to see how BIC penalty grows relative to AIC.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 1, originX: 60, originY: 360
                        });

                        var nObs = 100;
                        var trueP = 5;

                        function draw() {
                            viz.clear();

                            var maxP = 20;
                            var xScale = (viz.width - 100) / maxP;
                            var yOffset = 360;

                            // Simulate log-likelihood improvement with model size
                            // True model has trueP parameters
                            // Log-likelihood improves quickly up to trueP, then slowly (noise fitting)
                            function logLik(p) {
                                var ll = 0;
                                for (var j = 1; j <= p; j++) {
                                    if (j <= trueP) {
                                        ll += 15 * Math.exp(-0.3 * (j - 1));
                                    } else {
                                        ll += 0.5 * Math.exp(-0.1 * (j - trueP));
                                    }
                                }
                                return ll;
                            }

                            // Compute AIC and BIC
                            var aicVals = [];
                            var bicVals = [];
                            for (var p = 1; p <= maxP; p++) {
                                var ll = logLik(p);
                                aicVals.push(-2 * ll + 2 * p);
                                bicVals.push(-2 * ll + p * Math.log(nObs));
                            }

                            // Find ranges for scaling
                            var allVals = aicVals.concat(bicVals);
                            var minVal = Math.min.apply(null, allVals);
                            var maxVal = Math.max.apply(null, allVals);
                            var range = maxVal - minVal;
                            if (range < 1) range = 1;
                            var yScale = 300 / range;

                            function toPixelX(p) { return 60 + p * xScale; }
                            function toPixelY(val) { return yOffset - (val - minVal) * yScale; }

                            // Grid
                            viz.ctx.strokeStyle = viz.colors.grid;
                            viz.ctx.lineWidth = 0.5;
                            for (var gp = 0; gp <= maxP; gp += 5) {
                                var gx = toPixelX(gp);
                                viz.ctx.beginPath();
                                viz.ctx.moveTo(gx, 20);
                                viz.ctx.lineTo(gx, yOffset);
                                viz.ctx.stroke();
                            }

                            // Axes
                            viz.ctx.strokeStyle = viz.colors.axis;
                            viz.ctx.lineWidth = 1.5;
                            viz.ctx.beginPath();
                            viz.ctx.moveTo(60, yOffset);
                            viz.ctx.lineTo(viz.width - 20, yOffset);
                            viz.ctx.stroke();
                            viz.ctx.beginPath();
                            viz.ctx.moveTo(60, 20);
                            viz.ctx.lineTo(60, yOffset);
                            viz.ctx.stroke();

                            // X-axis labels
                            viz.ctx.fillStyle = viz.colors.text;
                            viz.ctx.font = '11px -apple-system,sans-serif';
                            viz.ctx.textAlign = 'center';
                            viz.ctx.textBaseline = 'top';
                            for (var lp = 0; lp <= maxP; lp += 5) {
                                viz.ctx.fillText(lp.toString(), toPixelX(lp), yOffset + 4);
                            }

                            // Draw AIC curve
                            viz.ctx.strokeStyle = viz.colors.blue;
                            viz.ctx.lineWidth = 2;
                            viz.ctx.beginPath();
                            for (var i = 0; i < aicVals.length; i++) {
                                var px = toPixelX(i + 1);
                                var py = toPixelY(aicVals[i]);
                                if (i === 0) viz.ctx.moveTo(px, py);
                                else viz.ctx.lineTo(px, py);
                            }
                            viz.ctx.stroke();

                            // Draw AIC points
                            for (var ia = 0; ia < aicVals.length; ia++) {
                                viz.ctx.fillStyle = viz.colors.blue;
                                viz.ctx.beginPath();
                                viz.ctx.arc(toPixelX(ia + 1), toPixelY(aicVals[ia]), 4, 0, Math.PI * 2);
                                viz.ctx.fill();
                            }

                            // Draw BIC curve
                            viz.ctx.strokeStyle = viz.colors.orange;
                            viz.ctx.lineWidth = 2;
                            viz.ctx.beginPath();
                            for (var ib = 0; ib < bicVals.length; ib++) {
                                var pbx = toPixelX(ib + 1);
                                var pby = toPixelY(bicVals[ib]);
                                if (ib === 0) viz.ctx.moveTo(pbx, pby);
                                else viz.ctx.lineTo(pbx, pby);
                            }
                            viz.ctx.stroke();

                            // Draw BIC points
                            for (var ibb = 0; ibb < bicVals.length; ibb++) {
                                viz.ctx.fillStyle = viz.colors.orange;
                                viz.ctx.beginPath();
                                viz.ctx.arc(toPixelX(ibb + 1), toPixelY(bicVals[ibb]), 4, 0, Math.PI * 2);
                                viz.ctx.fill();
                            }

                            // Find minima
                            var aicMinIdx = 0;
                            var bicMinIdx = 0;
                            for (var ja = 1; ja < aicVals.length; ja++) {
                                if (aicVals[ja] < aicVals[aicMinIdx]) aicMinIdx = ja;
                            }
                            for (var jb = 1; jb < bicVals.length; jb++) {
                                if (bicVals[jb] < bicVals[bicMinIdx]) bicMinIdx = jb;
                            }

                            // Highlight minima
                            viz.ctx.strokeStyle = viz.colors.blue;
                            viz.ctx.lineWidth = 1;
                            viz.ctx.setLineDash([4, 3]);
                            viz.ctx.beginPath();
                            viz.ctx.moveTo(toPixelX(aicMinIdx + 1), yOffset);
                            viz.ctx.lineTo(toPixelX(aicMinIdx + 1), toPixelY(aicVals[aicMinIdx]));
                            viz.ctx.stroke();
                            viz.ctx.setLineDash([]);

                            viz.ctx.strokeStyle = viz.colors.orange;
                            viz.ctx.lineWidth = 1;
                            viz.ctx.setLineDash([4, 3]);
                            viz.ctx.beginPath();
                            viz.ctx.moveTo(toPixelX(bicMinIdx + 1), yOffset);
                            viz.ctx.lineTo(toPixelX(bicMinIdx + 1), toPixelY(bicVals[bicMinIdx]));
                            viz.ctx.stroke();
                            viz.ctx.setLineDash([]);

                            // Mark true model size
                            viz.ctx.strokeStyle = viz.colors.red;
                            viz.ctx.lineWidth = 1.5;
                            viz.ctx.setLineDash([6, 3]);
                            viz.ctx.beginPath();
                            viz.ctx.moveTo(toPixelX(trueP), 20);
                            viz.ctx.lineTo(toPixelX(trueP), yOffset);
                            viz.ctx.stroke();
                            viz.ctx.setLineDash([]);

                            // Legend
                            var legX = viz.width - 210;
                            var legY = 30;
                            viz.ctx.fillStyle = viz.colors.blue;
                            viz.ctx.fillRect(legX, legY, 14, 14);
                            viz.ctx.fillStyle = viz.colors.text;
                            viz.ctx.font = '12px -apple-system,sans-serif';
                            viz.ctx.textAlign = 'left';
                            viz.ctx.textBaseline = 'top';
                            viz.ctx.fillText('AIC (min at p=' + (aicMinIdx + 1) + ')', legX + 20, legY);

                            viz.ctx.fillStyle = viz.colors.orange;
                            viz.ctx.fillRect(legX, legY + 20, 14, 14);
                            viz.ctx.fillStyle = viz.colors.text;
                            viz.ctx.fillText('BIC (min at p=' + (bicMinIdx + 1) + ')', legX + 20, legY + 20);

                            viz.ctx.fillStyle = viz.colors.red;
                            viz.ctx.fillRect(legX, legY + 40, 14, 14);
                            viz.ctx.fillStyle = viz.colors.text;
                            viz.ctx.fillText('True model (p=' + trueP + ')', legX + 20, legY + 40);

                            // Axis labels
                            viz.screenText('Number of Parameters (p)', viz.width / 2, viz.height - 5, viz.colors.text, 12, 'center', 'bottom');
                            viz.ctx.save();
                            viz.ctx.translate(14, viz.height / 2);
                            viz.ctx.rotate(-Math.PI / 2);
                            viz.ctx.fillStyle = viz.colors.text;
                            viz.ctx.font = '12px -apple-system,sans-serif';
                            viz.ctx.textAlign = 'center';
                            viz.ctx.fillText('Criterion Value (lower is better)', 0, 0);
                            viz.ctx.restore();

                            viz.screenText('AIC vs BIC: n = ' + nObs, viz.width / 2, 14, viz.colors.white, 13, 'center', 'top');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Sample size n', 10, 500, nObs, 10, function(val) {
                            nObs = val;
                            draw();
                        });

                        VizEngine.createSlider(controls, 'True model size', 2, 10, trueP, 1, function(val) {
                            trueP = Math.round(val);
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(n = 50\\) and a model with 3 parameters vs. a model with 5 parameters where the log-likelihood increases by 4 (from -120 to -116), which model does AIC prefer? Which does BIC prefer?',
                    hint: 'Compute AIC and BIC for both models. Use \\(\\log(50) \\approx 3.91\\).',
                    solution: 'For the 3-parameter model: \\(\\text{AIC}_1 = -2(-120) + 2(3) = 246\\), \\(\\text{BIC}_1 = 240 + 3 \\cdot 3.91 = 251.73\\). For the 5-parameter model: \\(\\text{AIC}_2 = -2(-116) + 2(5) = 242\\), \\(\\text{BIC}_2 = 232 + 5 \\cdot 3.91 = 251.55\\). AIC prefers the 5-parameter model (242 < 246, difference of 4). BIC also very slightly prefers the 5-parameter model (251.55 < 251.73, difference of 0.18), but the difference is negligible. If the log-likelihood improvement were only 3 instead of 4, AIC would give 244 vs 246 (still prefers larger model), while BIC would give 253.55 vs 251.73 (prefers smaller model). This illustrates how BIC is more conservative.'
                },
                {
                    question: 'Explain why AIC is asymptotically equivalent to leave-one-out cross-validation (LOO-CV) for regular parametric models, and why this equivalence breaks down for quasi-likelihood models.',
                    hint: 'Consider what AIC estimates and what LOO-CV estimates. What assumptions does the AIC derivation require?',
                    solution: 'AIC estimates \\(E[-2 \\ell_{\\text{new}}(\\hat{\\beta})]\\), the expected negative log-likelihood on new data from the same distribution, by correcting for the optimism of in-sample fit. Stone (1977) showed that for regular parametric models, this optimism correction (the \\(2p\\) penalty) equals the LOO-CV estimate asymptotically. Both target predictive accuracy measured by KL divergence. However, this equivalence requires a true log-likelihood. For quasi-likelihood models, there is no actual log-likelihood, only a quasi-log-likelihood \\(Q\\) that may not equal the log of any probability density. The KL divergence interpretation breaks down because \\(Q\\) does not integrate to a proper density. This is precisely why Pan (2001) developed QIC as an alternative: QIC replaces the likelihood-based optimism correction with a trace penalty that accounts for the difference between the model-based and sandwich covariance matrices. QIC_u, which uses the simpler \\(2p\\) penalty, only applies when comparing covariate subsets within a fixed working correlation structure.'
                }
            ]
        },

        // ===== Section 6: Cross-Validation Strategies =====
        {
            id: 'ch08-sec06',
            title: 'Cross-Validation Strategies',
            content: `
                <h2>Cross-Validation Strategies</h2>

                <p>Cross-validation provides a direct, nonparametric estimate of prediction error without
                relying on distributional assumptions. It is particularly valuable when no likelihood is
                available or when the goal is purely predictive.</p>

                <h3>The Bias-Variance Tradeoff in Model Selection</h3>
                <p>The expected prediction error for a new observation \\((X_{\\text{new}}, Y_{\\text{new}})\\) can
                be decomposed as:</p>
                \\[
                    \\text{EPE} = E\\bigl[(Y_{\\text{new}} - \\hat{f}(X_{\\text{new}}))^2\\bigr]
                    = \\underbrace{\\text{Var}(\\epsilon)}_{\\text{irreducible}} + \\underbrace{[\\text{Bias}(\\hat{f})]^2}_{\\text{underfitting}} + \\underbrace{\\text{Var}(\\hat{f})}_{\\text{overfitting}}.
                \\]
                <p>Model selection aims to find the complexity level that minimizes the total, navigating the
                tension between bias (too simple) and variance (too complex).</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 8.10 (Leave-One-Out Cross-Validation)</div>
                    <div class="env-body">
                        <p><strong>LOO-CV</strong> estimates the prediction error by fitting the model \\(n\\) times,
                        each time leaving out one observation:</p>
                        \\[
                            \\text{CV}_{\\text{LOO}} = \\frac{1}{n} \\sum_{i=1}^{n} L\\bigl(y_i, \\hat{f}^{(-i)}(\\mathbf{x}_i)\\bigr),
                        \\]
                        <p>where \\(\\hat{f}^{(-i)}\\) is the model fitted without observation \\(i\\), and \\(L\\) is a loss
                        function (e.g., squared error, deviance).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 8.6 (LOO-CV Shortcut for Linear Models)</div>
                    <div class="env-body">
                        <p>For ordinary least squares, the LOO-CV estimate can be computed from a single fit:</p>
                        \\[
                            \\text{CV}_{\\text{LOO}} = \\frac{1}{n} \\sum_{i=1}^{n} \\left(\\frac{y_i - \\hat{y}_i}{1 - h_{ii}}\\right)^2,
                        \\]
                        <p>where \\(h_{ii}\\) is the \\(i\\)-th diagonal element of the hat matrix
                        \\(\\mathbf{H} = \\mathbf{X}(\\mathbf{X}^T \\mathbf{X})^{-1} \\mathbf{X}^T\\).
                        No re-fitting is needed.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 8.11 (K-Fold Cross-Validation)</div>
                    <div class="env-body">
                        <p>In <strong>\\(K\\)-fold CV</strong>, the data are randomly partitioned into \\(K\\) roughly
                        equal-sized folds \\(\\{\\mathcal{F}_1, \\ldots, \\mathcal{F}_K\\}\\). For each fold \\(k\\):</p>
                        <ol>
                            <li>Fit the model on all data <em>except</em> fold \\(k\\).</li>
                            <li>Predict the observations in fold \\(k\\).</li>
                            <li>Compute the fold-specific prediction error.</li>
                        </ol>
                        <p>The CV estimate is \\(\\text{CV}_K = \\frac{1}{n} \\sum_{k=1}^K \\sum_{i \\in \\mathcal{F}_k} L(y_i, \\hat{f}^{(-k)}(\\mathbf{x}_i))\\).</p>
                    </div>
                </div>

                <h3>LOO-CV vs. K-Fold CV</h3>
                <table style="width:100%; border-collapse:collapse; margin:1em 0;">
                    <thead>
                        <tr style="border-bottom:2px solid #30363d;">
                            <th style="text-align:left; padding:6px;">Property</th>
                            <th style="text-align:left; padding:6px;">LOO-CV</th>
                            <th style="text-align:left; padding:6px;">K-Fold CV (K=5 or 10)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom:1px solid #21262d;">
                            <td style="padding:6px;">Bias</td>
                            <td style="padding:6px;">Low (trains on \\(n-1\\) points)</td>
                            <td style="padding:6px;">Slightly higher (trains on \\(n(1-1/K)\\) points)</td>
                        </tr>
                        <tr style="border-bottom:1px solid #21262d;">
                            <td style="padding:6px;">Variance</td>
                            <td style="padding:6px;">High (folds are highly correlated)</td>
                            <td style="padding:6px;">Lower (folds share less data)</td>
                        </tr>
                        <tr style="border-bottom:1px solid #21262d;">
                            <td style="padding:6px;">Computation</td>
                            <td style="padding:6px;">\\(n\\) fits (expensive for GLMs)</td>
                            <td style="padding:6px;">\\(K\\) fits (manageable)</td>
                        </tr>
                        <tr>
                            <td style="padding:6px;">Recommendation</td>
                            <td style="padding:6px;">When \\(n\\) is small or shortcut exists</td>
                            <td style="padding:6px;">Default choice; \\(K=10\\) is standard</td>
                        </tr>
                    </tbody>
                </table>

                <div class="env-block warning">
                    <div class="env-title">Warning: Cross-Validation with Correlated Data</div>
                    <div class="env-body">
                        <p>Standard CV assumes observations are exchangeable. With clustered or longitudinal data,
                        folds must be defined at the <strong>cluster level</strong>, not the observation level.
                        Otherwise, information leaks from training to test sets via within-cluster correlation,
                        producing overly optimistic CV estimates.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch08-cv-comparison',
                    title: 'LOO vs. K-Fold Prediction Error',
                    description: 'Simulates data from a polynomial model and compares LOO-CV and K-fold CV prediction error across model complexities. Adjust the true polynomial degree and noise level.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 1, originX: 60, originY: 360
                        });

                        var trueDeg = 3;
                        var noise = 1.0;
                        var nPts = 40;
                        var kFolds = 5;

                        function generateData() {
                            var data = [];
                            for (var i = 0; i < nPts; i++) {
                                var x = -2 + 4 * i / (nPts - 1);
                                var y = 0;
                                // True polynomial coefficients
                                var coeffs = [0, 1, -0.5, 0.3, -0.1, 0.05, -0.02];
                                for (var d = 0; d <= trueDeg && d < coeffs.length; d++) {
                                    y += coeffs[d] * Math.pow(x, d);
                                }
                                y += VizEngine.randomNormal(0, noise);
                                data.push({ x: x, y: y });
                            }
                            return data;
                        }

                        function polyFit(data, deg) {
                            // Simple polynomial fit using normal equations
                            var n = data.length;
                            var p = deg + 1;
                            // Build X matrix (as flat array, row major)
                            var X = [];
                            for (var i = 0; i < n; i++) {
                                var row = [];
                                for (var j = 0; j < p; j++) {
                                    row.push(Math.pow(data[i].x, j));
                                }
                                X.push(row);
                            }
                            // X^T X
                            var XtX = [];
                            for (var r = 0; r < p; r++) {
                                XtX.push([]);
                                for (var c = 0; c < p; c++) {
                                    var s = 0;
                                    for (var k = 0; k < n; k++) s += X[k][r] * X[k][c];
                                    XtX[r].push(s);
                                }
                            }
                            // X^T y
                            var Xty = [];
                            for (var r2 = 0; r2 < p; r2++) {
                                var s2 = 0;
                                for (var k2 = 0; k2 < n; k2++) s2 += X[k2][r2] * data[k2].y;
                                Xty.push(s2);
                            }
                            // Solve via Gaussian elimination
                            var aug = [];
                            for (var i2 = 0; i2 < p; i2++) {
                                aug.push(XtX[i2].concat([Xty[i2]]));
                            }
                            for (var col = 0; col < p; col++) {
                                var maxRow = col;
                                for (var row2 = col + 1; row2 < p; row2++) {
                                    if (Math.abs(aug[row2][col]) > Math.abs(aug[maxRow][col])) maxRow = row2;
                                }
                                var tmp = aug[col]; aug[col] = aug[maxRow]; aug[maxRow] = tmp;
                                if (Math.abs(aug[col][col]) < 1e-12) return null;
                                for (var row3 = col + 1; row3 < p; row3++) {
                                    var f = aug[row3][col] / aug[col][col];
                                    for (var j2 = col; j2 <= p; j2++) aug[row3][j2] -= f * aug[col][j2];
                                }
                            }
                            var beta = new Array(p);
                            for (var i3 = p - 1; i3 >= 0; i3--) {
                                beta[i3] = aug[i3][p];
                                for (var j3 = i3 + 1; j3 < p; j3++) beta[i3] -= aug[i3][j3] * beta[j3];
                                beta[i3] /= aug[i3][i3];
                            }
                            return beta;
                        }

                        function polyPredict(beta, x) {
                            var y = 0;
                            for (var j = 0; j < beta.length; j++) y += beta[j] * Math.pow(x, j);
                            return y;
                        }

                        function computeLOOCV(data, deg) {
                            var totalErr = 0;
                            for (var i = 0; i < data.length; i++) {
                                var trainData = data.filter(function(_, idx) { return idx !== i; });
                                var beta = polyFit(trainData, deg);
                                if (!beta) return Infinity;
                                var pred = polyPredict(beta, data[i].x);
                                totalErr += (data[i].y - pred) * (data[i].y - pred);
                            }
                            return totalErr / data.length;
                        }

                        function computeKFoldCV(data, deg, K) {
                            // Shuffle indices
                            var indices = [];
                            for (var i = 0; i < data.length; i++) indices.push(i);
                            // Simple shuffle (deterministic for reproducibility based on data)
                            for (var i2 = indices.length - 1; i2 > 0; i2--) {
                                var j = Math.floor((i2 * 7 + 3) % (i2 + 1));
                                var tmp = indices[i2]; indices[i2] = indices[j]; indices[j] = tmp;
                            }
                            var foldSize = Math.ceil(data.length / K);
                            var totalErr = 0;
                            var count = 0;
                            for (var k = 0; k < K; k++) {
                                var testIdxs = {};
                                for (var fi = k * foldSize; fi < Math.min((k + 1) * foldSize, data.length); fi++) {
                                    testIdxs[indices[fi]] = true;
                                }
                                var trainData = [];
                                var testData = [];
                                for (var di = 0; di < data.length; di++) {
                                    if (testIdxs[di]) testData.push(data[di]);
                                    else trainData.push(data[di]);
                                }
                                if (trainData.length <= deg) continue;
                                var beta = polyFit(trainData, deg);
                                if (!beta) return Infinity;
                                for (var ti = 0; ti < testData.length; ti++) {
                                    var pred = polyPredict(beta, testData[ti].x);
                                    totalErr += (testData[ti].y - pred) * (testData[ti].y - pred);
                                    count++;
                                }
                            }
                            return count > 0 ? totalErr / count : Infinity;
                        }

                        var currentData = generateData();

                        function draw() {
                            viz.clear();

                            var maxDeg = 12;
                            var looCVs = [];
                            var kfoldCVs = [];

                            for (var d = 1; d <= maxDeg; d++) {
                                looCVs.push(computeLOOCV(currentData, d));
                                kfoldCVs.push(computeKFoldCV(currentData, d, kFolds));
                            }

                            // Scale
                            var allErrs = looCVs.concat(kfoldCVs).filter(function(v) { return isFinite(v); });
                            if (allErrs.length === 0) return;
                            var maxErr = Math.min(Math.max.apply(null, allErrs) * 1.1, 50);
                            var minErr = 0;
                            var xScale = (viz.width - 100) / maxDeg;
                            var yScale = 300 / (maxErr - minErr);
                            var yOffset = 360;

                            function toPixelX(d) { return 60 + d * xScale; }
                            function toPixelY(v) {
                                var val = Math.min(v, maxErr);
                                return yOffset - (val - minErr) * yScale;
                            }

                            // Grid
                            viz.ctx.strokeStyle = viz.colors.grid;
                            viz.ctx.lineWidth = 0.5;
                            for (var gd = 0; gd <= maxDeg; gd += 2) {
                                viz.ctx.beginPath();
                                viz.ctx.moveTo(toPixelX(gd), 20);
                                viz.ctx.lineTo(toPixelX(gd), yOffset);
                                viz.ctx.stroke();
                            }

                            // Axes
                            viz.ctx.strokeStyle = viz.colors.axis;
                            viz.ctx.lineWidth = 1.5;
                            viz.ctx.beginPath();
                            viz.ctx.moveTo(60, yOffset);
                            viz.ctx.lineTo(viz.width - 20, yOffset);
                            viz.ctx.stroke();
                            viz.ctx.beginPath();
                            viz.ctx.moveTo(60, 20);
                            viz.ctx.lineTo(60, yOffset);
                            viz.ctx.stroke();

                            // X labels
                            viz.ctx.fillStyle = viz.colors.text;
                            viz.ctx.font = '11px -apple-system,sans-serif';
                            viz.ctx.textAlign = 'center';
                            viz.ctx.textBaseline = 'top';
                            for (var ld = 1; ld <= maxDeg; ld++) {
                                viz.ctx.fillText(ld.toString(), toPixelX(ld), yOffset + 4);
                            }

                            // Draw LOO-CV
                            viz.ctx.strokeStyle = viz.colors.blue;
                            viz.ctx.lineWidth = 2;
                            viz.ctx.beginPath();
                            for (var il = 0; il < looCVs.length; il++) {
                                if (!isFinite(looCVs[il])) continue;
                                var plx = toPixelX(il + 1);
                                var ply = toPixelY(looCVs[il]);
                                if (il === 0) viz.ctx.moveTo(plx, ply);
                                else viz.ctx.lineTo(plx, ply);
                            }
                            viz.ctx.stroke();
                            for (var il2 = 0; il2 < looCVs.length; il2++) {
                                if (!isFinite(looCVs[il2])) continue;
                                viz.ctx.fillStyle = viz.colors.blue;
                                viz.ctx.beginPath();
                                viz.ctx.arc(toPixelX(il2 + 1), toPixelY(looCVs[il2]), 4, 0, Math.PI * 2);
                                viz.ctx.fill();
                            }

                            // Draw K-fold CV
                            viz.ctx.strokeStyle = viz.colors.green;
                            viz.ctx.lineWidth = 2;
                            viz.ctx.beginPath();
                            for (var ik = 0; ik < kfoldCVs.length; ik++) {
                                if (!isFinite(kfoldCVs[ik])) continue;
                                var pkx = toPixelX(ik + 1);
                                var pky = toPixelY(kfoldCVs[ik]);
                                if (ik === 0) viz.ctx.moveTo(pkx, pky);
                                else viz.ctx.lineTo(pkx, pky);
                            }
                            viz.ctx.stroke();
                            for (var ik2 = 0; ik2 < kfoldCVs.length; ik2++) {
                                if (!isFinite(kfoldCVs[ik2])) continue;
                                viz.ctx.fillStyle = viz.colors.green;
                                viz.ctx.beginPath();
                                viz.ctx.arc(toPixelX(ik2 + 1), toPixelY(kfoldCVs[ik2]), 4, 0, Math.PI * 2);
                                viz.ctx.fill();
                            }

                            // True degree line
                            viz.ctx.strokeStyle = viz.colors.red;
                            viz.ctx.lineWidth = 1.5;
                            viz.ctx.setLineDash([6, 3]);
                            viz.ctx.beginPath();
                            viz.ctx.moveTo(toPixelX(trueDeg), 20);
                            viz.ctx.lineTo(toPixelX(trueDeg), yOffset);
                            viz.ctx.stroke();
                            viz.ctx.setLineDash([]);

                            // Legend
                            var legX = viz.width - 220;
                            var legY = 30;
                            viz.ctx.fillStyle = viz.colors.blue;
                            viz.ctx.fillRect(legX, legY, 14, 14);
                            viz.ctx.fillStyle = viz.colors.text;
                            viz.ctx.font = '12px -apple-system,sans-serif';
                            viz.ctx.textAlign = 'left';
                            viz.ctx.textBaseline = 'top';
                            viz.ctx.fillText('LOO-CV', legX + 20, legY);

                            viz.ctx.fillStyle = viz.colors.green;
                            viz.ctx.fillRect(legX, legY + 20, 14, 14);
                            viz.ctx.fillStyle = viz.colors.text;
                            viz.ctx.fillText(kFolds + '-Fold CV', legX + 20, legY + 20);

                            viz.ctx.fillStyle = viz.colors.red;
                            viz.ctx.fillRect(legX, legY + 40, 14, 14);
                            viz.ctx.fillStyle = viz.colors.text;
                            viz.ctx.fillText('True degree = ' + trueDeg, legX + 20, legY + 40);

                            // Axis labels
                            viz.screenText('Polynomial Degree', viz.width / 2, viz.height - 5, viz.colors.text, 12, 'center', 'bottom');
                            viz.ctx.save();
                            viz.ctx.translate(14, viz.height / 2);
                            viz.ctx.rotate(-Math.PI / 2);
                            viz.ctx.fillStyle = viz.colors.text;
                            viz.ctx.font = '12px -apple-system,sans-serif';
                            viz.ctx.textAlign = 'center';
                            viz.ctx.fillText('Mean Squared Prediction Error', 0, 0);
                            viz.ctx.restore();

                            viz.screenText('Cross-Validation: LOO vs. K-Fold', viz.width / 2, 14, viz.colors.white, 13, 'center', 'top');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'True degree', 1, 6, trueDeg, 1, function(val) {
                            trueDeg = Math.round(val);
                            currentData = generateData();
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Noise level', 0.2, 3.0, noise, 0.1, function(val) {
                            noise = val;
                            currentData = generateData();
                            draw();
                        });

                        VizEngine.createSlider(controls, 'K (folds)', 2, 20, kFolds, 1, function(val) {
                            kFolds = Math.round(val);
                            draw();
                        });

                        VizEngine.createButton(controls, 'Resample Data', function() {
                            currentData = generateData();
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove the LOO-CV shortcut for OLS: \\(\\text{CV}_{\\text{LOO}} = \\frac{1}{n}\\sum_{i=1}^n \\bigl(\\frac{e_i}{1-h_{ii}}\\bigr)^2\\), where \\(e_i = y_i - \\hat{y}_i\\) and \\(h_{ii}\\) is the leverage.',
                    hint: 'Use the Sherman-Morrison-Woodbury formula to express \\(\\hat{\\beta}^{(-i)}\\) in terms of \\(\\hat{\\beta}\\). Show that the prediction error for the left-out point simplifies.',
                    solution: 'The OLS fit on all data gives \\(\\hat{\\beta} = (\\mathbf{X}^T \\mathbf{X})^{-1} \\mathbf{X}^T \\mathbf{y}\\) and \\(\\hat{\\mathbf{y}} = \\mathbf{H} \\mathbf{y}\\) where \\(\\mathbf{H} = \\mathbf{X}(\\mathbf{X}^T \\mathbf{X})^{-1}\\mathbf{X}^T\\). Removing observation \\(i\\), the Sherman-Morrison formula gives \\((\\mathbf{X}_{(-i)}^T \\mathbf{X}_{(-i)})^{-1} = (\\mathbf{X}^T \\mathbf{X})^{-1} + \\frac{(\\mathbf{X}^T \\mathbf{X})^{-1} \\mathbf{x}_i \\mathbf{x}_i^T (\\mathbf{X}^T \\mathbf{X})^{-1}}{1 - h_{ii}}\\). The leave-one-out prediction is \\(\\hat{y}_i^{(-i)} = \\mathbf{x}_i^T \\hat{\\beta}^{(-i)}\\). After algebraic manipulation, \\(y_i - \\hat{y}_i^{(-i)} = \\frac{y_i - \\hat{y}_i}{1 - h_{ii}} = \\frac{e_i}{1 - h_{ii}}\\). This is because removing a high-leverage point (large \\(h_{ii}\\)) changes the fit substantially, amplifying the residual. Squaring and averaging gives \\(\\text{CV}_{\\text{LOO}} = \\frac{1}{n}\\sum_i (e_i/(1 - h_{ii}))^2\\).'
                },
                {
                    question: 'A data set has 200 observations from 20 hospitals (10 patients each). A researcher performs 10-fold CV by randomly assigning individual observations to folds. Explain why this is problematic and suggest a correct approach.',
                    hint: 'Think about what happens when patients from the same hospital appear in both training and test folds.',
                    solution: 'When observations within a hospital are correlated, randomly assigning patients to folds means that for any given fold, the test set contains patients from hospitals that are also represented in the training set. The model can exploit hospital-level patterns learned from training patients to predict test patients from the same hospital, leading to optimistically biased CV error estimates. This is information leakage: the model appears to generalize well, but it has implicitly "seen" the hospital effect for test patients through their co-patients in training. The correct approach is <strong>cluster-level CV</strong>: assign entire hospitals to folds. With 20 hospitals and 10 folds, put 2 hospitals per fold. Each fold then tests on hospitals entirely absent from training, providing an honest estimate of prediction error for new hospitals. This is sometimes called "leave-one-cluster-out" CV. The same principle applies to longitudinal data (leave out entire subjects), spatial data (leave out spatial blocks), and time series (leave out contiguous time blocks).'
                }
            ]
        },

        // ===== Section 7: Automated Selection and Its Pitfalls =====
        {
            id: 'ch08-sec07',
            title: 'Automated Selection and Its Pitfalls',
            content: `
                <h2>Automated Selection and Its Pitfalls</h2>

                <p>With information criteria and cross-validation in hand, it is tempting to automate model
                selection by searching exhaustively or greedily over the space of possible models. This section
                examines common automated procedures and their well-documented pitfalls.</p>

                <h3>Stepwise Selection</h3>
                <p>Stepwise methods build a model incrementally by adding or removing one predictor at a time:</p>
                <ul>
                    <li><strong>Forward selection</strong>: Start with the null model. At each step, add the variable
                    that most improves the criterion (lowest p-value, largest drop in AIC, etc.). Stop when no
                    improvement exceeds the threshold.</li>
                    <li><strong>Backward elimination</strong>: Start with the full model. At each step, remove the
                    variable whose removal least worsens the criterion. Stop when all remaining variables are
                    "significant."</li>
                    <li><strong>Stepwise (bidirectional)</strong>: Alternate between forward and backward steps.</li>
                </ul>

                <div class="env-block warning">
                    <div class="env-title">Warning: The Problems with Stepwise Selection</div>
                    <div class="env-body">
                        <p>Stepwise procedures have been severely criticized (Harrell, 2015; Heinze et al., 2018):</p>
                        <ol>
                            <li><strong>Multiple testing inflation</strong>: Each step involves an implicit hypothesis test.
                            With \\(p\\) candidate predictors, hundreds of tests may be performed across all steps, inflating
                            the family-wise Type I error rate far beyond nominal levels.</li>
                            <li><strong>Biased coefficient estimates</strong>: Coefficients selected for being large are
                            systematically overestimated (selection bias, winner's curse). The final model coefficients
                            are biased away from zero.</li>
                            <li><strong>Underestimated standard errors</strong>: The model uncertainty from the selection
                            process is ignored. Standard errors and p-values are computed <em>as if</em> the final model
                            were specified in advance, ignoring the search.</li>
                            <li><strong>Unstable results</strong>: Small perturbations of the data can lead to entirely
                            different selected models, especially when predictors are correlated.</li>
                            <li><strong>Greedy, not optimal</strong>: Stepwise methods explore a tiny fraction of the
                            \\(2^p\\) model space and can easily miss the globally best model.</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 8.3 (Stepwise Instability)</div>
                    <div class="env-body">
                        <p>Suppose we have 20 predictors, all independent of the response (pure noise).
                        Under standard significance levels (\\(\\alpha = 0.05\\)), forward selection will include
                        at least one predictor with probability \\(1 - (1 - 0.05)^{20} = 1 - 0.95^{20} \\approx 0.64\\).
                        The "best" of 20 noise predictors can easily achieve a p-value below 0.05 just by chance,
                        and the procedure will confidently report it as significant.</p>
                    </div>
                </div>

                <h3>Best Subsets Selection</h3>
                <p>An alternative is to evaluate all \\(2^p\\) possible models and pick the one with the best
                criterion. This avoids the greediness of stepwise, but:</p>
                <ul>
                    <li>Computationally infeasible for large \\(p\\) (\\(2^{30} > 10^9\\) models)</li>
                    <li>Still suffers from selection bias and multiple testing issues</li>
                    <li>The best in-sample model is not necessarily the best out-of-sample model</li>
                </ul>

                <h3>Recommended Alternatives</h3>

                <div class="env-block intuition">
                    <div class="env-title">Better Approaches to Model Building</div>
                    <div class="env-body">
                        <p>Instead of automated variable selection, consider these strategies:</p>
                        <ol>
                            <li><strong>Subject-matter knowledge</strong>: Choose variables based on scientific theory
                            and prior evidence. The best model is one you can defend scientifically, not statistically.</li>
                            <li><strong>Regularization</strong> (Chapter 20): Ridge, LASSO, and elastic net shrink
                            coefficients toward zero continuously, avoiding the discrete instability of selection.
                            LASSO performs selection implicitly by shrinking some coefficients exactly to zero.</li>
                            <li><strong>Pre-specification</strong>: Decide on the model <em>before</em> looking at the data.
                            If you must explore, use a separate "training" portion for exploration and a held-out
                            "test" portion for validation.</li>
                            <li><strong>Stability selection</strong> (Meinshausen & Buhlmann, 2010): Run the selection
                            procedure on many bootstrap subsamples and keep variables that are selected in a high
                            proportion (e.g., > 60%) of subsamples.</li>
                        </ol>
                    </div>
                </div>

                <h3>Post-Selection Inference</h3>
                <p>If automated selection is unavoidable, the field of <strong>post-selection inference</strong>
                (also called selective inference) provides tools to compute valid p-values and confidence intervals
                that account for the selection process. Key ideas include:</p>
                <ul>
                    <li><strong>Conditional inference</strong>: Condition on the event that the selection procedure
                    chose the current model, then compute p-values under this conditioning (Lee et al., 2016).</li>
                    <li><strong>Sample splitting</strong>: Use half the data for selection and the other half for
                    inference. Simple but wasteful of sample size.</li>
                    <li><strong>The polyhedral lemma</strong>: For LASSO, the selected model corresponds to a polyhedral
                    region in the outcome space, enabling exact conditional inference.</li>
                </ul>

                <div class="env-block remark">
                    <div class="env-title">Remark (A Practical Workflow)</div>
                    <div class="env-body">
                        <p>A sensible workflow for applied research:</p>
                        <ol>
                            <li>Specify a "primary model" based on theory before looking at results.</li>
                            <li>Fit the primary model and report its results regardless of significance.</li>
                            <li>Consider alternative specifications as <strong>sensitivity analyses</strong>, not as a search
                            for the "best" model.</li>
                            <li>If prediction is the goal, use cross-validation or information criteria, and report the
                            full set of models considered.</li>
                            <li>Be transparent about any exploratory analysis that informed the final model.</li>
                        </ol>
                    </div>
                </div>
            `,
            exercises: [
                {
                    question: 'A researcher fits 100 different models (varying covariate subsets) to the same dataset and reports only the one with the lowest AIC. The selected model has 8 predictors, all with p-values below 0.05. Why should we be skeptical of these p-values?',
                    hint: 'Think about the multiple comparisons problem and the difference between pre-specified and data-driven models.',
                    solution: 'The p-values are invalid because they do not account for the selection process. The reported p-values are computed under the assumption that the 8-predictor model was specified in advance, but in reality it was chosen as the "winner" among 100 candidates. This is a severe multiple testing problem: even if all predictors were pure noise, some model among 100 would appear significant by chance. The phenomenon is analogous to the "garden of forking paths" (Gelman & Loken, 2013) or "p-hacking." To obtain valid inference, the researcher should: (1) adjust for multiple comparisons (e.g., Bonferroni, though this is conservative for correlated model comparisons); (2) use sample splitting or cross-validation to validate the selected model on independent data; (3) apply post-selection inference methods that condition on the selection event; or (4) pre-register the analysis plan. Simply reporting the best model without acknowledging the search is a form of selective reporting that inflates false positive rates.'
                },
                {
                    question: 'Describe how stability selection works and explain why it provides better control of false discoveries than standard stepwise selection.',
                    hint: 'Consider what happens when you repeatedly subsample the data and run the selection procedure. Which variables are consistently selected?',
                    solution: 'Stability selection (Meinshausen and Buhlmann, 2010) works as follows: (1) Draw \\(B\\) bootstrap subsamples of size \\(\\lfloor n/2 \\rfloor\\). (2) For each subsample, run the selection procedure (e.g., LASSO at a grid of penalty values). (3) For each variable, compute its <strong>selection frequency</strong> \\(\\hat{\\Pi}_j\\), the fraction of subsamples in which variable \\(j\\) was selected. (4) Include variable \\(j\\) in the final model if \\(\\hat{\\Pi}_j > \\pi_{\\text{thr}}\\) (typically \\(\\pi_{\\text{thr}} = 0.6\\) or \\(0.9\\)). Stability selection controls false discoveries because noise variables, being uncorrelated with the response, are selected sporadically (low \\(\\hat{\\Pi}_j\\)), while true signals are selected consistently (high \\(\\hat{\\Pi}_j\\)). Meinshausen and Buhlmann proved that the expected number of falsely selected variables is bounded by \\(E[V] \\leq q^2 / ((2\\pi_{\\text{thr}} - 1) p)\\), where \\(q\\) is the average number of selected variables per subsample. This provides finite-sample control without requiring assumptions about the correlation structure among predictors, making it far more reliable than stepwise procedures which have no such guarantees.'
                }
            ]
        }
    ]
});
