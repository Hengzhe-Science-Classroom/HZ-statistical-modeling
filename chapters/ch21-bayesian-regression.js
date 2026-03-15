window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch21',
    number: 21,
    title: 'Introduction to Bayesian Regression',
    subtitle: 'Prior Knowledge Meets Data',
    sections: [
        // ============================================================
        // Section 1: Bayesian Thinking: Prior, Likelihood, Posterior
        // ============================================================
        {
            id: 'ch21-sec01',
            title: 'Bayesian Thinking: Prior, Likelihood, Posterior',
            content: `
                <h2>Bayesian Thinking: Prior, Likelihood, Posterior</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Chapter Roadmap</div>
                    <div class="env-body">
                        <p>This chapter introduces the Bayesian paradigm for statistical modeling and regression. Rather than treating parameters as fixed, unknown quantities (as in frequentist inference), the Bayesian approach treats parameters as random variables with probability distributions reflecting our uncertainty. We begin with the fundamental mechanics of Bayesian updating, then develop conjugate priors for linear regression, posterior inference, Markov chain Monte Carlo methods, model comparison, and hierarchical models.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Core Intuition</div>
                    <div class="env-body">
                        <p>In frequentist statistics, we ask: "Given that the parameter has some fixed (unknown) value, how likely are the data?" In Bayesian statistics, we flip this around and ask: "Given the data we observed, what do we believe about the parameter?" This inversion is made precise by Bayes' theorem. The Bayesian approach provides a natural, coherent framework for incorporating prior knowledge, quantifying uncertainty through full posterior distributions, and updating beliefs as new data arrive.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 21.1 (Bayes' Theorem for Parameters)</div>
                    <div class="env-body">
                        <p>Let \\(\\theta\\) denote a parameter (or vector of parameters) and \\(\\mathbf{y} = (y_1, \\ldots, y_n)\\) denote the observed data. Bayes' theorem states:</p>
                        \\[
                        p(\\theta \\mid \\mathbf{y}) = \\frac{p(\\mathbf{y} \\mid \\theta) \\, p(\\theta)}{p(\\mathbf{y})}
                        \\]
                        <p>where:</p>
                        <ul>
                            <li>\\(p(\\theta)\\) is the <strong>prior distribution</strong>, encoding beliefs about \\(\\theta\\) before observing data.</li>
                            <li>\\(p(\\mathbf{y} \\mid \\theta)\\) is the <strong>likelihood</strong>, the probability of the data given the parameter value.</li>
                            <li>\\(p(\\theta \\mid \\mathbf{y})\\) is the <strong>posterior distribution</strong>, our updated belief about \\(\\theta\\) after observing data.</li>
                            <li>\\(p(\\mathbf{y}) = \\int p(\\mathbf{y} \\mid \\theta) \\, p(\\theta) \\, d\\theta\\) is the <strong>marginal likelihood</strong> (or evidence), serving as a normalizing constant.</li>
                        </ul>
                    </div>
                </div>

                <p>Since the marginal likelihood \\(p(\\mathbf{y})\\) does not depend on \\(\\theta\\), we often write the unnormalized version:</p>
                \\[
                p(\\theta \\mid \\mathbf{y}) \\propto p(\\mathbf{y} \\mid \\theta) \\, p(\\theta)
                \\]
                <p>That is, the <em>posterior is proportional to likelihood times prior</em>. This simple identity is the engine of all Bayesian inference.</p>

                <div class="env-block example">
                    <div class="env-title">Example 21.1 (Normal Mean with Known Variance)</div>
                    <div class="env-body">
                        <p>Suppose \\(y_1, \\ldots, y_n \\overset{\\text{iid}}{\\sim} N(\\mu, \\sigma^2)\\) where \\(\\sigma^2\\) is known. Place a normal prior \\(\\mu \\sim N(\\mu_0, \\tau_0^2)\\). Then the posterior is:</p>
                        \\[
                        \\mu \\mid \\mathbf{y} \\sim N(\\mu_n, \\tau_n^2)
                        \\]
                        <p>where</p>
                        \\[
                        \\tau_n^2 = \\left(\\frac{1}{\\tau_0^2} + \\frac{n}{\\sigma^2}\\right)^{-1}, \\qquad \\mu_n = \\tau_n^2 \\left(\\frac{\\mu_0}{\\tau_0^2} + \\frac{n \\bar{y}}{\\sigma^2}\\right).
                        \\]
                        <p>The posterior mean \\(\\mu_n\\) is a <strong>precision-weighted average</strong> of the prior mean \\(\\mu_0\\) and the sample mean \\(\\bar{y}\\). As \\(n \\to \\infty\\), the posterior concentrates around \\(\\bar{y}\\), and the prior becomes irrelevant. This illustrates how Bayesian inference naturally balances prior information with data evidence.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 21.1 (Posterior Consistency)</div>
                    <div class="env-body">
                        <p>Under mild regularity conditions (e.g., the true parameter value lies in the support of the prior, and the model is identifiable), the posterior distribution concentrates around the true parameter value \\(\\theta_0\\) as \\(n \\to \\infty\\). Specifically, for any \\(\\epsilon > 0\\),</p>
                        \\[
                        P\\bigl(\\theta : \\|\\theta - \\theta_0\\| > \\epsilon \\mid \\mathbf{y}\\bigr) \\to 0
                        \\]
                        <p>in probability as \\(n \\to \\infty\\).</p>
                    </div>
                </div>

                <p>This result reassures us that with enough data, the posterior will converge to the truth regardless of the prior, provided the prior places nonzero mass near the truth. For finite samples, however, the choice of prior matters and should be made thoughtfully.</p>

                <div class="env-block remark">
                    <div class="env-title">Remark (Precision Formulation)</div>
                    <div class="env-body">
                        <p>In Bayesian analysis, it is often convenient to work with <strong>precisions</strong> (inverse variances) rather than variances. If \\(\\lambda_0 = 1/\\tau_0^2\\) is the prior precision and \\(\\lambda = 1/\\sigma^2\\) is the data precision, then the posterior precision is additive: \\(\\lambda_n = \\lambda_0 + n\\lambda\\). This additivity makes the precision formulation particularly elegant and is the reason many Bayesian computations are expressed in terms of precisions.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch21-prior-posterior-update',
                    title: 'Prior-to-Posterior Updating for Normal Mean',
                    description: 'Watch how the posterior distribution shifts from the prior toward the data as sample size increases. Adjust the prior mean, prior precision, and data mean to see the interplay between prior beliefs and observed evidence.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 600, height: 380, scale: 60, originX: 60, originY: 340 });

                        var priorMu = 0;
                        var priorTau = 1.0;
                        var dataMean = 3.0;
                        var sigma = 2.0;
                        var nObs = 5;

                        function draw() {
                            viz.clear();
                            // Axes
                            var ctx = viz.ctx;
                            // Manual axes for this custom coordinate system
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(60, 340); ctx.lineTo(580, 340); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(60, 340); ctx.lineTo(60, 20); ctx.stroke();

                            // x-axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tick = -3; tick <= 8; tick++) {
                                var sx = 60 + (tick + 3) * 60;
                                if (sx > 60 && sx < 580) {
                                    ctx.fillText(tick.toString(), sx, 344);
                                    ctx.strokeStyle = viz.colors.grid;
                                    ctx.lineWidth = 0.5;
                                    ctx.beginPath(); ctx.moveTo(sx, 20); ctx.lineTo(sx, 340); ctx.stroke();
                                }
                            }

                            // Compute posterior parameters
                            var priorPrec = 1 / (priorTau * priorTau);
                            var dataPrec = nObs / (sigma * sigma);
                            var postPrec = priorPrec + dataPrec;
                            var postVar = 1 / postPrec;
                            var postMu = postVar * (priorMu * priorPrec + dataMean * dataPrec);
                            var postSigma = Math.sqrt(postVar);

                            // Helper to convert to screen
                            function toSx(x) { return 60 + (x + 3) * 60; }
                            function toSy(y) { return 340 - y * 400; }

                            // Draw prior (yellow)
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var x = -3 + i * 11 / 300;
                                var y = VizEngine.normalPDF(x, priorMu, priorTau);
                                var px = toSx(x);
                                var py = toSy(y);
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Draw likelihood (scaled to look like a density, centered at dataMean)
                            var likeSigma = sigma / Math.sqrt(Math.max(nObs, 1));
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var x = -3 + i * 11 / 300;
                                var y = VizEngine.normalPDF(x, dataMean, likeSigma);
                                var px = toSx(x);
                                var py = toSy(y);
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw posterior (blue, filled)
                            ctx.fillStyle = viz.colors.blue + '30';
                            ctx.beginPath();
                            ctx.moveTo(toSx(-3), toSy(0));
                            for (var i = 0; i <= 300; i++) {
                                var x = -3 + i * 11 / 300;
                                var y = VizEngine.normalPDF(x, postMu, postSigma);
                                ctx.lineTo(toSx(x), toSy(y));
                            }
                            ctx.lineTo(toSx(8), toSy(0));
                            ctx.closePath();
                            ctx.fill();

                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var x = -3 + i * 11 / 300;
                                var y = VizEngine.normalPDF(x, postMu, postSigma);
                                var px = toSx(x);
                                var py = toSy(y);
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Legend
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'middle';

                            ctx.strokeStyle = viz.colors.yellow; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(400, 30); ctx.lineTo(430, 30); ctx.stroke();
                            ctx.fillStyle = viz.colors.yellow; ctx.fillText('Prior', 435, 30);

                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(400, 50); ctx.lineTo(430, 50); ctx.stroke(); ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.orange; ctx.fillText('Likelihood', 435, 50);

                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath(); ctx.moveTo(400, 70); ctx.lineTo(430, 70); ctx.stroke();
                            ctx.fillStyle = viz.colors.blue; ctx.fillText('Posterior', 435, 70);

                            // Info
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Post. mean = ' + postMu.toFixed(2) + ',  Post. SD = ' + postSigma.toFixed(3), 60, 15);

                            // x-axis label
                            ctx.fillStyle = viz.colors.text;
                            ctx.textAlign = 'center';
                            ctx.fillText('\u03BC', 320, 360);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Prior mean \u03BC\u2080', -3, 6, priorMu, 0.1, function(v) { priorMu = v; draw(); });
                        VizEngine.createSlider(controls, 'Prior SD \u03C4\u2080', 0.3, 4, priorTau, 0.1, function(v) { priorTau = v; draw(); });
                        VizEngine.createSlider(controls, 'Data mean y\u0304', -2, 7, dataMean, 0.1, function(v) { dataMean = v; draw(); });
                        VizEngine.createSlider(controls, 'Sample size n', 1, 100, nObs, 1, function(v) { nObs = v; draw(); });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Suppose \\(y_1, \\ldots, y_n \\overset{\\text{iid}}{\\sim} N(\\mu, 4)\\) and we place the prior \\(\\mu \\sim N(2, 9)\\). After observing \\(n = 9\\) data points with \\(\\bar{y} = 5\\), find the posterior distribution of \\(\\mu\\). What are the posterior mean and variance?',
                    hint: 'Use the conjugate normal-normal formulas. The prior precision is \\(1/9\\) and the data precision per observation is \\(1/4\\), so the total data precision is \\(9/4\\).',
                    solution: 'We have \\(\\sigma^2 = 4\\), \\(\\mu_0 = 2\\), \\(\\tau_0^2 = 9\\), \\(n = 9\\), \\(\\bar{y} = 5\\). The posterior variance is \\(\\tau_n^2 = (1/9 + 9/4)^{-1} = (1/9 + 9/4)^{-1} = (4/36 + 81/36)^{-1} = (85/36)^{-1} = 36/85 \\approx 0.4235\\). The posterior mean is \\(\\mu_n = \\tau_n^2 (\\mu_0 / \\tau_0^2 + n\\bar{y}/\\sigma^2) = (36/85)(2/9 + 45/4) = (36/85)(8/36 + 405/36) = (36/85)(413/36) = 413/85 \\approx 4.859\\). So \\(\\mu \\mid \\mathbf{y} \\sim N(413/85, 36/85)\\). The posterior mean (4.86) is close to the sample mean (5) because the data precision (9/4 = 2.25) greatly exceeds the prior precision (1/9 = 0.11).'
                },
                {
                    question: 'Explain in your own words why the posterior mean in a normal-normal conjugate model is a precision-weighted average of the prior mean and the sample mean. What happens to the posterior as (a) \\(n \\to \\infty\\) and (b) \\(\\tau_0^2 \\to \\infty\\)?',
                    hint: 'Think about what "precision" means: higher precision = more certainty. As \\(n \\to \\infty\\), the data precision dominates. As \\(\\tau_0^2 \\to \\infty\\), the prior becomes vague.',
                    solution: 'The posterior mean \\(\\mu_n = \\tau_n^2(\\mu_0/\\tau_0^2 + n\\bar{y}/\\sigma^2)\\) can be rewritten as \\(\\mu_n = w_0 \\mu_0 + w_1 \\bar{y}\\) where \\(w_0 = (1/\\tau_0^2)/(1/\\tau_0^2 + n/\\sigma^2)\\) and \\(w_1 = (n/\\sigma^2)/(1/\\tau_0^2 + n/\\sigma^2)\\) with \\(w_0 + w_1 = 1\\). Each weight is proportional to the corresponding precision, so the source with more certainty (higher precision) gets more weight. (a) As \\(n \\to \\infty\\), the data precision \\(n/\\sigma^2 \\to \\infty\\), so \\(w_1 \\to 1\\) and \\(\\mu_n \\to \\bar{y}\\); the posterior concentrates at the MLE. (b) As \\(\\tau_0^2 \\to \\infty\\) (a flat/vague prior), \\(1/\\tau_0^2 \\to 0\\), so again \\(w_1 \\to 1\\) and \\(\\mu_n \\to \\bar{y}\\); with no prior information, the posterior is driven entirely by data. In both cases, \\(\\tau_n^2 \\to \\sigma^2/n\\), matching the frequentist sampling variance of the mean.'
                }
            ]
        },

        // ============================================================
        // Section 2: Conjugate Priors for Linear Regression
        // ============================================================
        {
            id: 'ch21-sec02',
            title: 'Conjugate Priors for Linear Regression',
            content: `
                <h2>Conjugate Priors for Linear Regression</h2>

                <p>We now extend Bayesian inference to the linear regression model. Consider the standard model:</p>
                \\[
                \\mathbf{y} = \\mathbf{X}\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}, \\qquad \\boldsymbol{\\varepsilon} \\sim N(\\mathbf{0}, \\sigma^2 \\mathbf{I}_n)
                \\]
                <p>where \\(\\mathbf{X}\\) is an \\(n \\times p\\) design matrix and \\(\\boldsymbol{\\beta}\\) is a \\(p \\times 1\\) vector of regression coefficients. In the Bayesian approach, we place prior distributions on both \\(\\boldsymbol{\\beta}\\) and \\(\\sigma^2\\).</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 21.2 (Conjugate Prior)</div>
                    <div class="env-body">
                        <p>A family of prior distributions is said to be <strong>conjugate</strong> for a given likelihood if the posterior distribution belongs to the same parametric family as the prior. Conjugacy simplifies computation enormously because the posterior has a known, closed-form expression.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 21.2 (Normal-Inverse-Gamma Conjugate Prior for Regression)</div>
                    <div class="env-body">
                        <p>For the normal linear regression model \\(\\mathbf{y} \\mid \\boldsymbol{\\beta}, \\sigma^2 \\sim N(\\mathbf{X}\\boldsymbol{\\beta}, \\sigma^2 \\mathbf{I}_n)\\), the conjugate prior is:</p>
                        \\[
                        \\boldsymbol{\\beta} \\mid \\sigma^2 \\sim N(\\boldsymbol{\\beta}_0, \\sigma^2 \\mathbf{V}_0), \\qquad \\sigma^2 \\sim \\text{Inv-Gamma}(a_0, b_0)
                        \\]
                        <p>The posterior is then:</p>
                        \\[
                        \\boldsymbol{\\beta} \\mid \\sigma^2, \\mathbf{y} \\sim N(\\boldsymbol{\\beta}_n, \\sigma^2 \\mathbf{V}_n), \\qquad \\sigma^2 \\mid \\mathbf{y} \\sim \\text{Inv-Gamma}(a_n, b_n)
                        \\]
                        <p>where</p>
                        \\[
                        \\mathbf{V}_n = (\\mathbf{V}_0^{-1} + \\mathbf{X}^\\top \\mathbf{X})^{-1}
                        \\]
                        \\[
                        \\boldsymbol{\\beta}_n = \\mathbf{V}_n(\\mathbf{V}_0^{-1}\\boldsymbol{\\beta}_0 + \\mathbf{X}^\\top \\mathbf{y})
                        \\]
                        \\[
                        a_n = a_0 + \\frac{n}{2}
                        \\]
                        \\[
                        b_n = b_0 + \\frac{1}{2}\\bigl(\\mathbf{y}^\\top \\mathbf{y} + \\boldsymbol{\\beta}_0^\\top \\mathbf{V}_0^{-1} \\boldsymbol{\\beta}_0 - \\boldsymbol{\\beta}_n^\\top \\mathbf{V}_n^{-1} \\boldsymbol{\\beta}_n\\bigr)
                        \\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof Sketch</div>
                    <div class="env-body">
                        <p>The likelihood is \\(p(\\mathbf{y} \\mid \\boldsymbol{\\beta}, \\sigma^2) \\propto (\\sigma^2)^{-n/2} \\exp\\bigl(-\\frac{1}{2\\sigma^2}(\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta})^\\top(\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta})\\bigr)\\). The prior for \\(\\boldsymbol{\\beta} \\mid \\sigma^2\\) is \\(p(\\boldsymbol{\\beta} \\mid \\sigma^2) \\propto (\\sigma^2)^{-p/2} \\exp\\bigl(-\\frac{1}{2\\sigma^2}(\\boldsymbol{\\beta} - \\boldsymbol{\\beta}_0)^\\top \\mathbf{V}_0^{-1}(\\boldsymbol{\\beta} - \\boldsymbol{\\beta}_0)\\bigr)\\). Multiplying and completing the square in \\(\\boldsymbol{\\beta}\\) yields the normal posterior for \\(\\boldsymbol{\\beta}\\). Integrating out \\(\\boldsymbol{\\beta}\\) and collecting the \\(\\sigma^2\\) terms gives the inverse-gamma posterior for \\(\\sigma^2\\).</p>
                    </div>
                    <div class="qed">&marker;</div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Connection to Ridge Regression)</div>
                    <div class="env-body">
                        <p>When we set \\(\\boldsymbol{\\beta}_0 = \\mathbf{0}\\) and \\(\\mathbf{V}_0 = \\tau^2 \\mathbf{I}\\), the posterior mean for \\(\\boldsymbol{\\beta}\\) becomes \\(\\boldsymbol{\\beta}_n = (\\mathbf{X}^\\top\\mathbf{X} + \\tau^{-2}\\mathbf{I})^{-1}\\mathbf{X}^\\top\\mathbf{y}\\), which is exactly the ridge regression estimator with penalty parameter \\(\\lambda = 1/\\tau^2\\). Thus, ridge regression has a direct Bayesian interpretation: it is the posterior mean under a spherical normal prior on the coefficients.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 21.2 (Simple Regression with Conjugate Prior)</div>
                    <div class="env-body">
                        <p>For simple linear regression \\(y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i\\), suppose we use the vague prior \\(\\boldsymbol{\\beta}_0 = (0, 0)^\\top\\), \\(\\mathbf{V}_0 = 100 \\mathbf{I}_2\\), \\(a_0 = 1\\), \\(b_0 = 1\\). With data \\(n = 20\\), the prior precision \\(\\mathbf{V}_0^{-1} = 0.01 \\mathbf{I}_2\\) is negligible compared to \\(\\mathbf{X}^\\top\\mathbf{X}\\), so the posterior mean \\(\\boldsymbol{\\beta}_n \\approx (\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{y} = \\hat{\\boldsymbol{\\beta}}_{\\text{OLS}}\\). The posterior essentially recovers the frequentist OLS solution. This demonstrates that with vague priors, Bayesian and frequentist answers often agree.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 21.3 (Inverse-Gamma Distribution)</div>
                    <div class="env-body">
                        <p>A random variable \\(X\\) follows an inverse-gamma distribution, \\(X \\sim \\text{Inv-Gamma}(a, b)\\), if its density is:</p>
                        \\[
                        p(x) = \\frac{b^a}{\\Gamma(a)} x^{-(a+1)} \\exp\\left(-\\frac{b}{x}\\right), \\quad x > 0
                        \\]
                        <p>with mean \\(b/(a-1)\\) for \\(a > 1\\) and mode \\(b/(a+1)\\). If \\(X \\sim \\text{Gamma}(a, b)\\), then \\(1/X \\sim \\text{Inv-Gamma}(a, b)\\). This is the natural conjugate prior for the variance parameter of a normal distribution.</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning (Non-Informative Priors)</div>
                    <div class="env-body">
                        <p>While flat or highly diffuse priors (e.g., \\(\\sigma^2 \\sim \\text{Inv-Gamma}(0.001, 0.001)\\)) are sometimes used as "non-informative" priors, they can be surprisingly informative in certain situations. For small datasets or hierarchical models, such priors can distort posterior inference. Principled approaches include Jeffreys' priors, reference priors, or weakly informative priors (e.g., half-Cauchy for scale parameters, as recommended by Gelman).</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Consider simple linear regression \\(y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i\\) with \\(\\varepsilon_i \\sim N(0, \\sigma^2)\\). Suppose \\(\\sigma^2\\) is known and we use independent priors \\(\\beta_0 \\sim N(0, 100)\\) and \\(\\beta_1 \\sim N(0, 100)\\). Write down the posterior distribution for \\(\\boldsymbol{\\beta} = (\\beta_0, \\beta_1)^\\top\\) in terms of \\(\\mathbf{X}^\\top\\mathbf{X}\\), \\(\\mathbf{X}^\\top\\mathbf{y}\\), and \\(\\sigma^2\\).',
                    hint: 'With \\(\\sigma^2\\) known and \\(\\mathbf{V}_0 = 100\\mathbf{I}_2\\), use the conjugate normal posterior formulas directly.',
                    solution: 'With \\(\\boldsymbol{\\beta}_0 = \\mathbf{0}\\), \\(\\mathbf{V}_0 = 100\\mathbf{I}_2\\), and \\(\\sigma^2\\) known, the posterior is \\(\\boldsymbol{\\beta} \\mid \\mathbf{y} \\sim N(\\boldsymbol{\\beta}_n, \\sigma^2 \\mathbf{V}_n)\\) where \\(\\mathbf{V}_n = (\\frac{1}{100}\\mathbf{I}_2 + \\frac{1}{\\sigma^2}\\mathbf{X}^\\top\\mathbf{X})^{-1} \\cdot \\frac{1}{\\sigma^2}\\). More precisely, \\(\\mathbf{V}_n = (\\mathbf{V}_0^{-1} + \\frac{1}{\\sigma^2}\\mathbf{X}^\\top\\mathbf{X})^{-1} \\cdot \\frac{1}{\\sigma^2}\\). Simplifying: the posterior precision matrix is \\(\\boldsymbol{\\Sigma}_n^{-1} = \\frac{1}{100}\\mathbf{I}_2 + \\frac{1}{\\sigma^2}\\mathbf{X}^\\top\\mathbf{X}\\), and the posterior mean is \\(\\boldsymbol{\\beta}_n = \\boldsymbol{\\Sigma}_n \\cdot \\frac{1}{\\sigma^2}\\mathbf{X}^\\top\\mathbf{y}\\). Since 1/100 is small relative to typical \\(\\mathbf{X}^\\top\\mathbf{X}/\\sigma^2\\) entries, this is approximately \\((\\mathbf{X}^\\top\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{y} = \\hat{\\boldsymbol{\\beta}}_{\\text{OLS}}\\).'
                },
                {
                    question: 'Explain the Bayesian interpretation of ridge regression. If the ridge penalty parameter is \\(\\lambda = 2\\), what is the implied prior variance \\(\\tau^2\\) on each coefficient? What does increasing \\(\\lambda\\) correspond to in Bayesian terms?',
                    hint: 'Ridge regression adds \\(\\lambda \\|\\boldsymbol{\\beta}\\|^2\\) to the loss. The Bayesian analog uses \\(\\boldsymbol{\\beta} \\sim N(\\mathbf{0}, \\tau^2\\mathbf{I})\\) with \\(\\lambda = \\sigma^2/\\tau^2\\).',
                    solution: 'Ridge regression minimizes \\(\\|\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}\\|^2 + \\lambda\\|\\boldsymbol{\\beta}\\|^2\\), yielding \\(\\hat{\\boldsymbol{\\beta}}_{\\text{ridge}} = (\\mathbf{X}^\\top\\mathbf{X} + \\lambda\\mathbf{I})^{-1}\\mathbf{X}^\\top\\mathbf{y}\\). This matches the posterior mean under the prior \\(\\boldsymbol{\\beta} \\sim N(\\mathbf{0}, \\sigma^2 \\tau^2 \\mathbf{I})\\) with \\(\\lambda = 1/\\tau^2\\). If \\(\\lambda = 2\\), then \\(\\tau^2 = 1/2 = 0.5\\). Increasing \\(\\lambda\\) corresponds to decreasing \\(\\tau^2\\), meaning the prior becomes more concentrated around zero, expressing stronger prior belief that the coefficients are small. In the extreme, \\(\\lambda \\to \\infty\\) forces \\(\\hat{\\boldsymbol{\\beta}} \\to \\mathbf{0}\\), reflecting a degenerate prior that places all mass at zero.'
                }
            ]
        },

        // ============================================================
        // Section 3: Posterior Inference and Credible Intervals
        // ============================================================
        {
            id: 'ch21-sec03',
            title: 'Posterior Inference and Credible Intervals',
            content: `
                <h2>Posterior Inference and Credible Intervals</h2>

                <p>Once we have the posterior distribution \\(p(\\theta \\mid \\mathbf{y})\\), we can perform inference by summarizing this distribution. Unlike frequentist confidence intervals, which are statements about the long-run behavior of a procedure, Bayesian <strong>credible intervals</strong> make direct probability statements about the parameter.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 21.4 (Credible Interval)</div>
                    <div class="env-body">
                        <p>A \\(100(1-\\alpha)\\%\\) <strong>credible interval</strong> for a parameter \\(\\theta\\) is any interval \\([a, b]\\) such that:</p>
                        \\[
                        P(a \\le \\theta \\le b \\mid \\mathbf{y}) = 1 - \\alpha
                        \\]
                        <p>This is a direct probability statement: given the observed data, there is a \\((1-\\alpha)\\) probability that \\(\\theta\\) lies in \\([a, b]\\). This contrasts with a frequentist confidence interval, which states that the procedure would cover the true parameter in \\((1-\\alpha)\\) proportion of repeated samples.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 21.5 (Highest Posterior Density Interval)</div>
                    <div class="env-body">
                        <p>The <strong>Highest Posterior Density (HPD)</strong> interval is the credible interval of minimum width. For a unimodal posterior, the \\(100(1-\\alpha)\\%\\) HPD interval \\([a, b]\\) satisfies:</p>
                        <ul>
                            <li>\\(P(a \\le \\theta \\le b \\mid \\mathbf{y}) = 1 - \\alpha\\)</li>
                            <li>\\(p(a \\mid \\mathbf{y}) = p(b \\mid \\mathbf{y})\\) (equal density at both endpoints)</li>
                        </ul>
                        <p>For symmetric unimodal posteriors (such as normal), the HPD interval coincides with the equal-tailed interval. For skewed posteriors, the HPD interval is shorter and provides a more efficient summary.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 21.3 (Marginal Posterior for Regression Coefficients)</div>
                    <div class="env-body">
                        <p>Under the normal-inverse-gamma conjugate prior (Theorem 21.2), the marginal posterior of \\(\\boldsymbol{\\beta}\\) (integrating out \\(\\sigma^2\\)) is a multivariate \\(t\\)-distribution:</p>
                        \\[
                        \\boldsymbol{\\beta} \\mid \\mathbf{y} \\sim t_{2a_n}\\bigl(\\boldsymbol{\\beta}_n, \\tfrac{b_n}{a_n} \\mathbf{V}_n\\bigr)
                        \\]
                        <p>For a single coefficient \\(\\beta_j\\), the marginal posterior is:</p>
                        \\[
                        \\beta_j \\mid \\mathbf{y} \\sim t_{2a_n}\\bigl((\\boldsymbol{\\beta}_n)_j, \\tfrac{b_n}{a_n} (\\mathbf{V}_n)_{jj}\\bigr)
                        \\]
                        <p>As \\(2a_n\\) grows (more data), this converges to a normal distribution, and the Bayesian credible interval converges to the frequentist confidence interval.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 21.3 (Posterior Summaries)</div>
                    <div class="env-body">
                        <p>Common posterior summaries include:</p>
                        <ul>
                            <li><strong>Posterior mean</strong> \\(E[\\theta \\mid \\mathbf{y}]\\): optimal under squared error loss.</li>
                            <li><strong>Posterior median</strong>: optimal under absolute error loss.</li>
                            <li><strong>Posterior mode</strong> (MAP estimate): the most probable value; corresponds to penalized maximum likelihood.</li>
                            <li><strong>Credible intervals</strong>: quantify uncertainty directly.</li>
                            <li><strong>Posterior predictive distribution</strong>: for predicting new observations, \\(p(\\tilde{y} \\mid \\mathbf{y}) = \\int p(\\tilde{y} \\mid \\theta) p(\\theta \\mid \\mathbf{y}) d\\theta\\).</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Bayesian vs. Frequentist Intervals)</div>
                    <div class="env-body">
                        <p>A 95% Bayesian credible interval says: "Given the data and our prior, there is a 95% probability that \\(\\theta\\) lies in this interval." A 95% frequentist confidence interval says: "If we repeated the experiment many times, 95% of the intervals constructed this way would contain the true \\(\\theta\\)." The Bayesian interpretation is often more natural for scientific communication. However, the Bayesian interval depends on the prior. Under non-informative priors, the two often numerically coincide for regular problems.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch21-hpd-vs-ci',
                    title: 'Posterior Density: HPD Interval vs. Frequentist CI',
                    description: 'Compare the HPD credible interval (which concentrates on the region of highest posterior density) with the frequentist confidence interval. Use the skewness slider to see how they differ for asymmetric posteriors.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 600, height: 380, scale: 60, originX: 80, originY: 340 });

                        var postMean = 3.0;
                        var postSD = 1.0;
                        var skewParam = 0.0;
                        var alpha = 0.05;

                        // Skewed normal-like density using a simple transformation
                        function skewNormalPDF(x, mu, sigma, skew) {
                            var z = (x - mu) / sigma;
                            var basePdf = VizEngine.normalPDF(x, mu, sigma);
                            var skewFactor = 1 + VizEngine.erf(skew * z / Math.SQRT2);
                            return basePdf * skewFactor;
                        }

                        // Numerical integration for normalization and quantiles
                        function integrate(f, a, b, steps) {
                            var h = (b - a) / steps;
                            var sum = 0;
                            for (var i = 0; i <= steps; i++) {
                                var x = a + i * h;
                                var w = (i === 0 || i === steps) ? 0.5 : 1;
                                sum += w * f(x);
                            }
                            return sum * h;
                        }

                        function findQuantile(f, norm, a, b, p, steps) {
                            // binary search for quantile
                            var lo = a, hi = b;
                            for (var iter = 0; iter < 60; iter++) {
                                var mid = (lo + hi) / 2;
                                var cdf = integrate(f, a, mid, steps) / norm;
                                if (cdf < p) lo = mid; else hi = mid;
                            }
                            return (lo + hi) / 2;
                        }

                        function findHPD(f, norm, a, b, credLevel, steps) {
                            // Grid search for shortest interval with given coverage
                            var best = { lo: a, hi: b, width: b - a };
                            var nGrid = 300;
                            for (var i = 0; i < nGrid; i++) {
                                var lo = a + (b - a) * i / nGrid;
                                // find hi such that integral from lo to hi = credLevel * norm
                                var hiLo = lo, hiHi = b;
                                for (var iter = 0; iter < 40; iter++) {
                                    var mid = (hiLo + hiHi) / 2;
                                    var area = integrate(f, lo, mid, 200) / norm;
                                    if (area < credLevel) hiLo = mid; else hiHi = mid;
                                }
                                var hi = (hiLo + hiHi) / 2;
                                if (hi <= b && (hi - lo) < best.width) {
                                    best = { lo: lo, hi: hi, width: hi - lo };
                                }
                            }
                            return best;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Manual axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(80, 340); ctx.lineTo(580, 340); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(80, 340); ctx.lineTo(80, 20); ctx.stroke();

                            var xMin = -1, xMax = 8;
                            function toSx(x) { return 80 + (x - xMin) / (xMax - xMin) * 500; }
                            function toSy(y) { return 340 - y * 500; }

                            // x-axis labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var tick = 0; tick <= 7; tick++) {
                                var sx = toSx(tick);
                                ctx.fillText(tick.toString(), sx, 344);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(sx, 20); ctx.lineTo(sx, 340); ctx.stroke();
                            }

                            // Density function
                            var pdf = function(x) { return skewNormalPDF(x, postMean, postSD, skewParam); };
                            var norm = integrate(pdf, xMin, xMax, 500);

                            // Draw density curve
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 400; i++) {
                                var x = xMin + (xMax - xMin) * i / 400;
                                var y = pdf(x) / norm;
                                var px = toSx(x), py = toSy(y);
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Frequentist CI (equal-tailed)
                            var ciLo = findQuantile(pdf, norm, xMin, xMax, alpha / 2, 500);
                            var ciHi = findQuantile(pdf, norm, xMin, xMax, 1 - alpha / 2, 500);

                            // HPD interval
                            var hpd = findHPD(pdf, norm, xMin, xMax, 1 - alpha, 500);

                            // Shade HPD
                            ctx.fillStyle = viz.colors.teal + '35';
                            ctx.beginPath();
                            ctx.moveTo(toSx(hpd.lo), toSy(0));
                            for (var i = 0; i <= 200; i++) {
                                var x = hpd.lo + (hpd.hi - hpd.lo) * i / 200;
                                ctx.lineTo(toSx(x), toSy(pdf(x) / norm));
                            }
                            ctx.lineTo(toSx(hpd.hi), toSy(0));
                            ctx.closePath(); ctx.fill();

                            // HPD boundary lines
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(toSx(hpd.lo), toSy(0)); ctx.lineTo(toSx(hpd.lo), toSy(pdf(hpd.lo) / norm)); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(toSx(hpd.hi), toSy(0)); ctx.lineTo(toSx(hpd.hi), toSy(pdf(hpd.hi) / norm)); ctx.stroke();

                            // Frequentist CI lines
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(toSx(ciLo), toSy(0)); ctx.lineTo(toSx(ciLo), toSy(pdf(ciLo) / norm)); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(toSx(ciHi), toSy(0)); ctx.lineTo(toSx(ciHi), toSy(pdf(ciHi) / norm)); ctx.stroke();
                            ctx.setLineDash([]);

                            // CI bar at bottom
                            var barY = 355;
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 3;
                            ctx.beginPath(); ctx.moveTo(toSx(ciLo), barY); ctx.lineTo(toSx(ciHi), barY); ctx.stroke();
                            ctx.fillStyle = viz.colors.orange; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText('Equal-tailed CI', (toSx(ciLo) + toSx(ciHi)) / 2, barY + 12);

                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 3;
                            ctx.beginPath(); ctx.moveTo(toSx(hpd.lo), barY + 24); ctx.lineTo(toSx(hpd.hi), barY + 24); ctx.stroke();
                            ctx.fillStyle = viz.colors.teal; ctx.font = '10px -apple-system,sans-serif';
                            ctx.fillText('HPD interval', (toSx(hpd.lo) + toSx(hpd.hi)) / 2, barY + 36);

                            // Legend
                            ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.teal; ctx.fillText('HPD: [' + hpd.lo.toFixed(2) + ', ' + hpd.hi.toFixed(2) + ']  width=' + hpd.width.toFixed(3), 90, 25);
                            ctx.fillStyle = viz.colors.orange; ctx.fillText('CI:    [' + ciLo.toFixed(2) + ', ' + ciHi.toFixed(2) + ']  width=' + (ciHi - ciLo).toFixed(3), 90, 42);

                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('\u03B8', toSx(3.5), 370);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Posterior mean', 0, 6, postMean, 0.1, function(v) { postMean = v; draw(); });
                        VizEngine.createSlider(controls, 'Posterior SD', 0.3, 2.5, postSD, 0.1, function(v) { postSD = v; draw(); });
                        VizEngine.createSlider(controls, 'Skewness', -3, 3, skewParam, 0.1, function(v) { skewParam = v; draw(); });
                        VizEngine.createSlider(controls, 'Confidence level %', 80, 99, 95, 1, function(v) { alpha = 1 - v / 100; draw(); });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Suppose the posterior for a regression coefficient is \\(\\beta_1 \\mid \\mathbf{y} \\sim t_8(2.5, 0.36)\\) (a Student-\\(t\\) distribution with 8 degrees of freedom, location 2.5, and scale 0.36). Compute the 95% equal-tailed credible interval. Is this a HPD interval?',
                    hint: 'The 2.5% and 97.5% quantiles of \\(t_8\\) are approximately \\(\\pm 2.306\\). Transform using the location-scale relationship.',
                    solution: 'For \\(\\beta_1 \\mid \\mathbf{y} \\sim t_8(2.5, 0.36)\\), we have \\(\\beta_1 = 2.5 + \\sqrt{0.36} \\cdot T\\) where \\(T \\sim t_8\\). The 2.5% and 97.5% quantiles of \\(t_8\\) are approximately \\(\\pm 2.306\\). So the equal-tailed 95% credible interval is \\(2.5 \\pm 2.306 \\times 0.6 = 2.5 \\pm 1.384 = [1.116, 3.884]\\). Since the \\(t\\)-distribution is symmetric and unimodal, the equal-tailed interval is also the HPD interval.'
                },
                {
                    question: 'A researcher reports that the 95% Bayesian credible interval for an effect is \\([0.3, 1.7]\\). Their collaborator, a frequentist, objects: "You cannot say there is a 95% probability that the true effect is in that interval." Explain both perspectives and when the two approaches give similar results.',
                    hint: 'Consider the philosophical difference: fixed parameter vs. random parameter. When do numerical results converge?',
                    solution: 'The frequentist objects because in the frequentist paradigm, \\(\\theta\\) is a fixed (non-random) quantity, so it either is or is not in \\([0.3, 1.7]\\); the 95% refers to the coverage property of the procedure across repeated samples. The Bayesian, treating \\(\\theta\\) as a random variable with a posterior distribution, can make the direct statement \\(P(0.3 \\le \\theta \\le 1.7 \\mid \\mathbf{y}) = 0.95\\). Both statements are correct within their respective frameworks. The two approaches give numerically similar intervals when: (1) non-informative or weakly informative priors are used, (2) the sample size is large (so the prior is overwhelmed by the data), and (3) the model is regular (e.g., the posterior is approximately normal by the Bernstein-von Mises theorem). In such cases, the Bayesian credible interval and frequentist confidence interval are essentially identical, though their interpretations differ.'
                }
            ]
        },

        // ============================================================
        // Section 4: Introduction to MCMC
        // ============================================================
        {
            id: 'ch21-sec04',
            title: 'Introduction to MCMC',
            content: `
                <h2>Introduction to MCMC</h2>

                <p>For most realistic Bayesian models, the posterior distribution does not have a closed form. The normalizing constant \\(p(\\mathbf{y}) = \\int p(\\mathbf{y} \\mid \\theta) p(\\theta) d\\theta\\) involves a high-dimensional integral that is analytically intractable. <strong>Markov chain Monte Carlo (MCMC)</strong> methods provide a general-purpose solution: construct a Markov chain whose stationary distribution is the desired posterior, and use the samples from this chain for inference.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 21.6 (Markov Chain Monte Carlo)</div>
                    <div class="env-body">
                        <p>A <strong>Markov chain Monte Carlo (MCMC)</strong> algorithm generates a sequence \\(\\theta^{(1)}, \\theta^{(2)}, \\ldots, \\theta^{(T)}\\) of dependent draws from a Markov chain whose stationary distribution is the target posterior \\(p(\\theta \\mid \\mathbf{y})\\). After a <strong>burn-in</strong> period (discarding early samples while the chain converges), the remaining samples can be used to approximate posterior expectations:</p>
                        \\[
                        E[g(\\theta) \\mid \\mathbf{y}] \\approx \\frac{1}{T - T_0} \\sum_{t=T_0+1}^{T} g(\\theta^{(t)})
                        \\]
                        <p>where \\(T_0\\) is the burn-in length.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 21.4 (Metropolis-Hastings Algorithm)</div>
                    <div class="env-body">
                        <p>The <strong>Metropolis-Hastings (MH)</strong> algorithm generates samples from a target distribution \\(\\pi(\\theta)\\) (e.g., the posterior) using a proposal distribution \\(q(\\theta' \\mid \\theta)\\). Given current state \\(\\theta^{(t)}\\):</p>
                        <ol>
                            <li>Propose \\(\\theta' \\sim q(\\theta' \\mid \\theta^{(t)})\\).</li>
                            <li>Compute the acceptance ratio \\(\\alpha = \\min\\left(1, \\frac{\\pi(\\theta') q(\\theta^{(t)} \\mid \\theta')}{\\pi(\\theta^{(t)}) q(\\theta' \\mid \\theta^{(t)})}\\right)\\).</li>
                            <li>Set \\(\\theta^{(t+1)} = \\theta'\\) with probability \\(\\alpha\\); otherwise \\(\\theta^{(t+1)} = \\theta^{(t)}\\).</li>
                        </ol>
                        <p>The resulting chain has \\(\\pi(\\theta)\\) as its stationary distribution, regardless of the choice of \\(q\\) (provided certain regularity conditions hold). Note that only the ratio \\(\\pi(\\theta') / \\pi(\\theta^{(t)})\\) is needed, so the normalizing constant of \\(\\pi\\) cancels.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof (Detailed Balance)</div>
                    <div class="env-body">
                        <p>The MH chain satisfies <strong>detailed balance</strong>: for any \\(\\theta, \\theta'\\),</p>
                        \\[
                        \\pi(\\theta) \\, K(\\theta, \\theta') = \\pi(\\theta') \\, K(\\theta', \\theta)
                        \\]
                        <p>where \\(K(\\theta, \\theta')\\) is the transition kernel. Consider the case \\(\\pi(\\theta)q(\\theta' \\mid \\theta) \\ge \\pi(\\theta')q(\\theta \\mid \\theta')\\). Then the acceptance probability from \\(\\theta\\) to \\(\\theta'\\) is \\(\\alpha(\\theta, \\theta') = \\frac{\\pi(\\theta')q(\\theta \\mid \\theta')}{\\pi(\\theta)q(\\theta' \\mid \\theta)}\\), and from \\(\\theta'\\) to \\(\\theta\\) is \\(\\alpha(\\theta', \\theta) = 1\\). So:</p>
                        \\[
                        \\pi(\\theta) q(\\theta' \\mid \\theta) \\alpha(\\theta, \\theta') = \\pi(\\theta') q(\\theta \\mid \\theta') = \\pi(\\theta') q(\\theta \\mid \\theta') \\alpha(\\theta', \\theta)
                        \\]
                        <p>Detailed balance implies \\(\\pi\\) is the stationary distribution of the chain.</p>
                    </div>
                    <div class="qed">&marker;</div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Choosing the Proposal Distribution)</div>
                    <div class="env-body">
                        <p>A common choice is the <strong>random walk proposal</strong>: \\(\\theta' = \\theta^{(t)} + \\epsilon\\) where \\(\\epsilon \\sim N(\\mathbf{0}, \\sigma_q^2 \\mathbf{I})\\). The proposal variance \\(\\sigma_q^2\\) is a tuning parameter:</p>
                        <ul>
                            <li>If \\(\\sigma_q^2\\) is too small, the chain moves slowly (high acceptance rate but poor mixing).</li>
                            <li>If \\(\\sigma_q^2\\) is too large, most proposals are rejected (low acceptance rate).</li>
                            <li>The optimal acceptance rate for random walk MH in high dimensions is approximately 23% (Roberts, Gelman, and Gilks, 1997).</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 21.7 (Convergence Diagnostics)</div>
                    <div class="env-body">
                        <p>Key diagnostics for assessing MCMC convergence include:</p>
                        <ul>
                            <li><strong>Trace plots</strong>: visual inspection of the chain over iterations. A well-mixing chain looks like "white noise" around the stationary mean.</li>
                            <li><strong>Autocorrelation function (ACF)</strong>: measures dependence between successive samples. High autocorrelation indicates slow mixing.</li>
                            <li><strong>Effective sample size (ESS)</strong>: the number of effectively independent samples, accounting for autocorrelation. \\(\\text{ESS} = T / (1 + 2\\sum_{k=1}^{\\infty} \\rho_k)\\) where \\(\\rho_k\\) is the lag-\\(k\\) autocorrelation.</li>
                            <li><strong>Gelman-Rubin statistic</strong> (\\(\\hat{R}\\)): compares between-chain and within-chain variance from multiple independent chains. Values close to 1 suggest convergence.</li>
                        </ul>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Suppose we use the Metropolis-Hastings algorithm with a symmetric random walk proposal \\(q(\\theta\' \\mid \\theta) = q(\\theta \\mid \\theta\')\\) to sample from a posterior \\(\\pi(\\theta) \\propto e^{-\\theta^2/2}\\). Write down the acceptance ratio. If the current state is \\(\\theta^{(t)} = 1\\) and the proposal is \\(\\theta\' = 1.5\\), compute the acceptance probability.',
                    hint: 'With a symmetric proposal, the acceptance ratio simplifies to \\(\\alpha = \\min(1, \\pi(\\theta\') / \\pi(\\theta^{(t)}))\\).',
                    solution: 'With a symmetric proposal, \\(q(\\theta\' \\mid \\theta) = q(\\theta \\mid \\theta\')\\), so the acceptance ratio simplifies to \\(\\alpha = \\min(1, \\pi(\\theta\') / \\pi(\\theta^{(t)})) = \\min(1, e^{-(\\theta\')^2/2} / e^{-(\\theta^{(t)})^2/2}) = \\min(1, e^{-(\\theta\'^2 - \\theta^{(t)2})/2})\\). With \\(\\theta^{(t)} = 1\\) and \\(\\theta\' = 1.5\\): \\(\\alpha = \\min(1, e^{-(1.5^2 - 1^2)/2}) = \\min(1, e^{-(2.25 - 1)/2}) = \\min(1, e^{-0.625}) = \\min(1, 0.535) = 0.535\\). So the proposal is accepted with probability 53.5%. The move to a region of lower density is accepted with positive probability but not certainly, which is how MH explores the target distribution.'
                },
                {
                    question: 'Explain the burn-in concept in MCMC. Why is it necessary? How might you determine an appropriate burn-in length? What are the consequences of using too short or too long a burn-in?',
                    hint: 'Think about what happens when the chain starts far from the high-density region of the posterior.',
                    solution: 'Burn-in refers to the initial portion of the MCMC chain that is discarded before using samples for inference. It is necessary because the chain\'s initial state is typically chosen arbitrarily (or from the prior), which may be far from the high-density region of the posterior. During burn-in, the chain "forgets" its starting point and converges toward stationarity. Appropriate burn-in length can be determined by: (1) running multiple chains from dispersed starting points and checking when they converge (Gelman-Rubin diagnostic), (2) examining trace plots for when the chain appears stationary, (3) using a fraction of the total iterations (e.g., first half). Too short a burn-in contaminates posterior estimates with transient, non-representative samples, biasing means and quantiles. Too long a burn-in wastes computation; samples that could have been used for inference are discarded. In practice, modern advice (e.g., Stan developers) suggests that with good initialization and adaptation, relatively short burn-in suffices (e.g., half the total chain length).'
                }
            ]
        },

        // ============================================================
        // Section 5: Gibbs Sampling for Linear Regression
        // ============================================================
        {
            id: 'ch21-sec05',
            title: 'Gibbs Sampling for Linear Regression',
            content: `
                <h2>Gibbs Sampling for Linear Regression</h2>

                <p>The <strong>Gibbs sampler</strong> is a special case of the Metropolis-Hastings algorithm in which each parameter (or block of parameters) is updated by sampling from its <em>full conditional distribution</em>, i.e., the conditional distribution of that parameter given all other parameters and the data. Since we sample from the exact conditional, the acceptance rate is always 1.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 21.8 (Gibbs Sampler)</div>
                    <div class="env-body">
                        <p>Let \\(\\boldsymbol{\\theta} = (\\theta_1, \\ldots, \\theta_K)\\). The Gibbs sampler iterates:</p>
                        <ol>
                            <li>Draw \\(\\theta_1^{(t+1)} \\sim p(\\theta_1 \\mid \\theta_2^{(t)}, \\ldots, \\theta_K^{(t)}, \\mathbf{y})\\)</li>
                            <li>Draw \\(\\theta_2^{(t+1)} \\sim p(\\theta_2 \\mid \\theta_1^{(t+1)}, \\theta_3^{(t)}, \\ldots, \\theta_K^{(t)}, \\mathbf{y})\\)</li>
                            <li>\\(\\vdots\\)</li>
                            <li>Draw \\(\\theta_K^{(t+1)} \\sim p(\\theta_K \\mid \\theta_1^{(t+1)}, \\ldots, \\theta_{K-1}^{(t+1)}, \\mathbf{y})\\)</li>
                        </ol>
                        <p>Under mild conditions, the sequence \\(\\boldsymbol{\\theta}^{(1)}, \\boldsymbol{\\theta}^{(2)}, \\ldots\\) converges to the joint posterior \\(p(\\boldsymbol{\\theta} \\mid \\mathbf{y})\\).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 21.5 (Gibbs Sampler for Bayesian Linear Regression)</div>
                    <div class="env-body">
                        <p>For the normal linear regression model with conjugate priors (Theorem 21.2), the Gibbs sampler alternates between two full conditionals:</p>
                        <p><strong>Step 1:</strong> Sample \\(\\boldsymbol{\\beta}\\) given \\(\\sigma^2\\):</p>
                        \\[
                        \\boldsymbol{\\beta} \\mid \\sigma^2, \\mathbf{y} \\sim N(\\boldsymbol{\\beta}_n, \\sigma^2 \\mathbf{V}_n)
                        \\]
                        <p><strong>Step 2:</strong> Sample \\(\\sigma^2\\) given \\(\\boldsymbol{\\beta}\\):</p>
                        \\[
                        \\sigma^2 \\mid \\boldsymbol{\\beta}, \\mathbf{y} \\sim \\text{Inv-Gamma}\\left(a_0 + \\frac{n}{2}, \\; b_0 + \\frac{1}{2}(\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta})^\\top(\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta})\\right)
                        \\]
                        <p>where \\(\\mathbf{V}_n = (\\mathbf{V}_0^{-1} + \\mathbf{X}^\\top\\mathbf{X})^{-1}\\) and \\(\\boldsymbol{\\beta}_n = \\mathbf{V}_n(\\mathbf{V}_0^{-1}\\boldsymbol{\\beta}_0 + \\mathbf{X}^\\top\\mathbf{y})\\), recalculated at each iteration using the current \\(\\sigma^2\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 21.4 (Gibbs Sampler Implementation)</div>
                    <div class="env-body">
                        <p>Consider simple regression with \\(n = 50\\) observations. With priors \\(\\boldsymbol{\\beta}_0 = (0, 0)^\\top\\), \\(\\mathbf{V}_0 = 10\\mathbf{I}_2\\), \\(a_0 = 2\\), \\(b_0 = 1\\), a typical Gibbs sampler would:</p>
                        <ol>
                            <li>Initialize: \\(\\sigma^{2(0)} = 1\\).</li>
                            <li>For \\(t = 1, 2, \\ldots, T\\):</li>
                        </ol>
                        <ul>
                            <li>Compute \\(\\mathbf{V}_n = (0.1 \\mathbf{I}_2 + \\mathbf{X}^\\top\\mathbf{X})^{-1}\\) and \\(\\boldsymbol{\\beta}_n = \\mathbf{V}_n(0.1 \\cdot \\mathbf{0} + \\mathbf{X}^\\top\\mathbf{y})\\).</li>
                            <li>Draw \\(\\boldsymbol{\\beta}^{(t)} \\sim N(\\boldsymbol{\\beta}_n, \\sigma^{2(t-1)} \\mathbf{V}_n)\\).</li>
                            <li>Compute \\(\\text{RSS} = (\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}^{(t)})^\\top(\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}^{(t)})\\).</li>
                            <li>Draw \\(\\sigma^{2(t)} \\sim \\text{Inv-Gamma}(2 + 25, 1 + \\text{RSS}/2)\\).</li>
                        </ul>
                        <p>After discarding the first 1000 samples (burn-in), the remaining draws approximate the joint posterior of \\((\\boldsymbol{\\beta}, \\sigma^2)\\).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Gibbs vs. General MCMC)</div>
                    <div class="env-body">
                        <p>The Gibbs sampler is attractive when all full conditional distributions are available in closed form, which is the case for conjugate models. When full conditionals are not standard distributions, we can embed Metropolis-Hastings steps within the Gibbs sampler (so-called "Metropolis-within-Gibbs"). Modern software packages such as JAGS, Stan, and PyMC automatically construct efficient samplers, often using more advanced algorithms such as Hamiltonian Monte Carlo (HMC) and the No-U-Turn Sampler (NUTS).</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch21-mcmc-trace-density',
                    title: 'MCMC Trace Plot and Posterior Density Convergence',
                    description: 'Watch a Metropolis-Hastings chain converge to the target posterior. The trace plot (left) shows the chain trajectory, and the density plot (right) shows the evolving histogram compared to the true posterior. Adjust the proposal standard deviation to see how it affects mixing.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 620, height: 380, scale: 40, originX: 40, originY: 190 });

                        var proposalSD = 1.5;
                        var targetMu = 3.0;
                        var targetSD = 1.0;
                        var chain = [];
                        var maxIter = 2000;
                        var currentIter = 0;
                        var speed = 10;
                        var running = false;

                        function targetLogDensity(x) {
                            var z = (x - targetMu) / targetSD;
                            return -0.5 * z * z;
                        }

                        function initChain() {
                            chain = [0];
                            currentIter = 0;
                        }

                        function stepChain(nSteps) {
                            for (var s = 0; s < nSteps; s++) {
                                if (chain.length >= maxIter) return;
                                var current = chain[chain.length - 1];
                                var proposal = current + VizEngine.randomNormal(0, proposalSD);
                                var logAlpha = targetLogDensity(proposal) - targetLogDensity(current);
                                if (Math.log(Math.random()) < logAlpha) {
                                    chain.push(proposal);
                                } else {
                                    chain.push(current);
                                }
                            }
                            currentIter = chain.length;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // --- Left panel: Trace plot ---
                            var traceW = 300, traceH = 340, traceX = 15, traceY = 20;

                            // Border
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.strokeRect(traceX, traceY, traceW, traceH);

                            // y-axis range for trace
                            var yMin = -2, yMax = 8;
                            function trToSy(y) { return traceY + traceH - (y - yMin) / (yMax - yMin) * traceH; }
                            function trToSx(i) { return traceX + i / maxIter * traceW; }

                            // y-axis ticks
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            for (var y = 0; y <= 7; y += 1) {
                                var sy = trToSy(y);
                                ctx.fillText(y.toString(), traceX - 4, sy);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.3;
                                ctx.beginPath(); ctx.moveTo(traceX, sy); ctx.lineTo(traceX + traceW, sy); ctx.stroke();
                            }

                            // True mean line
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1; ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(traceX, trToSy(targetMu)); ctx.lineTo(traceX + traceW, trToSy(targetMu)); ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw chain
                            if (chain.length > 1) {
                                ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 0.8;
                                ctx.beginPath();
                                ctx.moveTo(trToSx(0), trToSy(chain[0]));
                                var step = Math.max(1, Math.floor(chain.length / 600));
                                for (var i = 1; i < chain.length; i += step) {
                                    ctx.lineTo(trToSx(i), trToSy(chain[i]));
                                }
                                ctx.stroke();
                            }

                            // Label
                            ctx.fillStyle = viz.colors.white; ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText('Trace Plot', traceX + traceW / 2, traceY - 6);

                            // x-axis label
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.fillText('Iteration', traceX + traceW / 2, traceY + traceH + 14);

                            // --- Right panel: Density ---
                            var densX = 340, densW = 260, densH = 340, densY = 20;

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.strokeRect(densX, densY, densW, densH);

                            // Histogram of chain (excluding burn-in)
                            var burnin = Math.min(200, Math.floor(chain.length * 0.25));
                            var postChain = chain.slice(burnin);

                            if (postChain.length > 10) {
                                var nBins = 40;
                                var binMin = yMin, binMax = yMax;
                                var binWidth = (binMax - binMin) / nBins;
                                var bins = new Array(nBins).fill(0);
                                for (var i = 0; i < postChain.length; i++) {
                                    var bi = Math.floor((postChain[i] - binMin) / binWidth);
                                    if (bi >= 0 && bi < nBins) bins[bi]++;
                                }
                                // Normalize to density
                                var maxDens = 0;
                                for (var i = 0; i < nBins; i++) {
                                    bins[i] = bins[i] / (postChain.length * binWidth);
                                    if (bins[i] > maxDens) maxDens = bins[i];
                                }

                                // Scale: use same y range for true density
                                var trueMax = VizEngine.normalPDF(targetMu, targetMu, targetSD);
                                var scaleMax = Math.max(maxDens, trueMax) * 1.1;

                                function denToSx(d) { return densX + d / scaleMax * densW; }
                                function denToSy(y) { return densY + densH - (y - yMin) / (yMax - yMin) * densH; }

                                // Draw histogram (horizontal bars)
                                ctx.fillStyle = viz.colors.blue + '50';
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 0.5;
                                for (var i = 0; i < nBins; i++) {
                                    if (bins[i] > 0) {
                                        var by = binMin + i * binWidth;
                                        var sy1 = denToSy(by + binWidth);
                                        var sy2 = denToSy(by);
                                        var sx2 = denToSx(bins[i]);
                                        ctx.fillRect(densX, sy1, sx2 - densX, sy2 - sy1);
                                        ctx.strokeRect(densX, sy1, sx2 - densX, sy2 - sy1);
                                    }
                                }

                                // Draw true posterior density
                                ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var i = 0; i <= 200; i++) {
                                    var y = yMin + (yMax - yMin) * i / 200;
                                    var d = VizEngine.normalPDF(y, targetMu, targetSD);
                                    var px = denToSx(d);
                                    var py = denToSy(y);
                                    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            }

                            ctx.fillStyle = viz.colors.white; ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText('Posterior Density', densX + densW / 2, densY - 6);

                            // Info
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Iterations: ' + chain.length + ' / ' + maxIter, 15, traceY + traceH + 30);

                            if (postChain.length > 1) {
                                var m = VizEngine.mean(postChain);
                                var sd = Math.sqrt(VizEngine.sampleVariance(postChain));
                                // Compute acceptance rate
                                var accepts = 0;
                                for (var i = 1; i < chain.length; i++) {
                                    if (chain[i] !== chain[i - 1]) accepts++;
                                }
                                var accRate = accepts / (chain.length - 1);
                                ctx.fillText('Mean: ' + m.toFixed(3) + '  SD: ' + sd.toFixed(3) + '  Accept: ' + (accRate * 100).toFixed(1) + '%', 15, traceY + traceH + 44);
                            }

                            // Legend
                            ctx.fillStyle = viz.colors.blue; ctx.fillText('MCMC samples', 400, traceY + traceH + 30);
                            ctx.fillStyle = viz.colors.orange; ctx.fillText('True posterior', 400, traceY + traceH + 44);
                        }

                        initChain();
                        draw();

                        VizEngine.createSlider(controls, 'Proposal SD', 0.1, 5.0, proposalSD, 0.1, function(v) { proposalSD = v; });

                        VizEngine.createButton(controls, 'Run / Pause', function() {
                            if (running) {
                                running = false;
                                viz.stopAnimation();
                            } else {
                                running = true;
                                viz.animate(function() {
                                    if (chain.length < maxIter) {
                                        stepChain(speed);
                                        draw();
                                    } else {
                                        running = false;
                                        viz.stopAnimation();
                                        draw();
                                    }
                                });
                            }
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            running = false;
                            viz.stopAnimation();
                            initChain();
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Speed', 1, 50, speed, 1, function(v) { speed = v; });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'In the Gibbs sampler for Bayesian linear regression (Theorem 21.5), why is it correct to sample \\(\\boldsymbol{\\beta}\\) from the conditional posterior given the current \\(\\sigma^2\\), and then sample \\(\\sigma^2\\) from its conditional given the just-sampled \\(\\boldsymbol{\\beta}\\)? Why does this produce samples from the joint posterior?',
                    hint: 'Recall the definition of the Gibbs sampler and the relationship between the joint distribution and its full conditionals.',
                    solution: 'The Gibbs sampler works because a joint distribution is uniquely determined by its full conditional distributions (under regularity conditions). By cyclically sampling each parameter from its full conditional given the latest values of all other parameters, we construct a Markov chain whose stationary distribution is the joint posterior \\(p(\\boldsymbol{\\beta}, \\sigma^2 \\mid \\mathbf{y})\\). This is guaranteed by the Clifford-Hammersley theorem, which states that if the full conditionals are compatible (i.e., they correspond to a valid joint distribution), then the Gibbs sampler converges to that joint distribution. In the linear regression case, the full conditionals are: \\(\\boldsymbol{\\beta} \\mid \\sigma^2, \\mathbf{y} \\sim N(\\boldsymbol{\\beta}_n, \\sigma^2 \\mathbf{V}_n)\\) and \\(\\sigma^2 \\mid \\boldsymbol{\\beta}, \\mathbf{y} \\sim \\text{Inv-Gamma}(a_n, b_n(\\boldsymbol{\\beta}))\\). These are both standard distributions, making sampling straightforward. The Gibbs sampler is a special case of Metropolis-Hastings where proposals are always accepted (acceptance rate = 1) because we draw from the exact conditional.'
                },
                {
                    question: 'Suppose you run a Gibbs sampler for 5000 iterations and observe that the trace plot for \\(\\sigma^2\\) shows a strong upward trend for the first 800 iterations before stabilizing. The effective sample size (ESS) for \\(\\sigma^2\\) is 320. How would you report your posterior estimates? What ESS is generally considered adequate?',
                    hint: 'Consider burn-in, thinning, and what ESS means for the precision of posterior estimates.',
                    solution: 'First, I would discard the first 800 (or perhaps 1000, to be safe) iterations as burn-in, since the trace plot shows the chain had not reached stationarity during that period. From the remaining 4000 (or 4200) post-burn-in samples, the ESS of 320 means that due to autocorrelation in the chain, we have the equivalent of only 320 independent draws from the posterior. With ESS = 320, we can estimate the posterior mean with a Monte Carlo standard error of approximately \\(\\text{posterior SD} / \\sqrt{320}\\), which is about 5.6% of the posterior SD. This is generally adequate for most purposes. Common recommendations suggest ESS > 100 for means and ESS > 400 for tail quantiles (e.g., 95% credible interval endpoints). If more precision is needed, one should run a longer chain. I would report: (1) posterior mean and SD from post-burn-in samples, (2) 95% credible intervals, (3) the ESS and Monte Carlo SE, and (4) the Gelman-Rubin \\(\\hat{R}\\) diagnostic if multiple chains were run (target: \\(\\hat{R} < 1.01\\)).'
                }
            ]
        },

        // ============================================================
        // Section 6: Model Comparison: Bayes Factors and DIC
        // ============================================================
        {
            id: 'ch21-sec06',
            title: 'Model Comparison: Bayes Factors and DIC',
            content: `
                <h2>Model Comparison: Bayes Factors and DIC</h2>

                <p>In frequentist statistics, models are compared using criteria such as AIC, BIC, or likelihood ratio tests. Bayesian model comparison offers fundamentally different tools, most notably the <strong>Bayes factor</strong> and information criteria adapted to the Bayesian framework such as the <strong>Deviance Information Criterion (DIC)</strong>.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 21.9 (Marginal Likelihood and Bayes Factor)</div>
                    <div class="env-body">
                        <p>The <strong>marginal likelihood</strong> (or model evidence) under model \\(M_k\\) is:</p>
                        \\[
                        p(\\mathbf{y} \\mid M_k) = \\int p(\\mathbf{y} \\mid \\theta_k, M_k) \\, p(\\theta_k \\mid M_k) \\, d\\theta_k
                        \\]
                        <p>The <strong>Bayes factor</strong> comparing model \\(M_1\\) to model \\(M_2\\) is the ratio of marginal likelihoods:</p>
                        \\[
                        BF_{12} = \\frac{p(\\mathbf{y} \\mid M_1)}{p(\\mathbf{y} \\mid M_2)}
                        \\]
                        <p>The Bayes factor updates the prior odds to posterior odds via:</p>
                        \\[
                        \\underbrace{\\frac{P(M_1 \\mid \\mathbf{y})}{P(M_2 \\mid \\mathbf{y})}}_\\text{posterior odds} = BF_{12} \\times \\underbrace{\\frac{P(M_1)}{P(M_2)}}_\\text{prior odds}
                        \\]
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Interpreting Bayes Factors)</div>
                    <div class="env-body">
                        <p>Kass and Raftery (1995) provide a commonly used scale for interpreting Bayes factors:</p>
                        <table style="width:100%; border-collapse: collapse;">
                            <thead><tr><th style="border-bottom:1px solid #555; padding:4px; text-align:left;">\\(\\log_{10}(BF_{12})\\)</th><th style="border-bottom:1px solid #555; padding:4px; text-align:left;">\\(BF_{12}\\)</th><th style="border-bottom:1px solid #555; padding:4px; text-align:left;">Evidence for \\(M_1\\)</th></tr></thead>
                            <tbody>
                                <tr><td style="padding:4px;">0 to 0.5</td><td style="padding:4px;">1 - 3.2</td><td style="padding:4px;">Barely worth mentioning</td></tr>
                                <tr><td style="padding:4px;">0.5 to 1</td><td style="padding:4px;">3.2 - 10</td><td style="padding:4px;">Substantial</td></tr>
                                <tr><td style="padding:4px;">1 to 2</td><td style="padding:4px;">10 - 100</td><td style="padding:4px;">Strong</td></tr>
                                <tr><td style="padding:4px;">> 2</td><td style="padding:4px;">> 100</td><td style="padding:4px;">Decisive</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 21.6 (Bayes Factor and Automatic Occam's Razor)</div>
                    <div class="env-body">
                        <p>The Bayes factor naturally penalizes model complexity without requiring explicit penalty terms. A complex model (with more parameters or wider priors) spreads its prior probability over a larger parameter space. If the data are well-explained by a simpler model, the simpler model achieves a higher marginal likelihood because its prior mass is concentrated on the region favored by the data. This phenomenon is called <strong>Bayesian Occam's razor</strong>.</p>
                        <p>For nested normal linear regression models with conjugate priors, the marginal likelihood can be computed in closed form:</p>
                        \\[
                        p(\\mathbf{y} \\mid M_k) = \\frac{\\Gamma(a_n)}{\\Gamma(a_0)} \\cdot \\frac{b_0^{a_0}}{b_n^{a_n}} \\cdot \\frac{|\\mathbf{V}_n|^{1/2}}{|\\mathbf{V}_0|^{1/2}} \\cdot (2\\pi)^{-n/2}
                        \\]
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 21.10 (Deviance Information Criterion)</div>
                    <div class="env-body">
                        <p>The <strong>Deviance Information Criterion (DIC)</strong>, proposed by Spiegelhalter et al. (2002), balances goodness of fit and model complexity:</p>
                        \\[
                        DIC = \\overline{D(\\theta)} + p_D
                        \\]
                        <p>where:</p>
                        <ul>
                            <li>\\(D(\\theta) = -2 \\log p(\\mathbf{y} \\mid \\theta)\\) is the <strong>deviance</strong>.</li>
                            <li>\\(\\overline{D(\\theta)} = E_{\\theta \\mid \\mathbf{y}}[D(\\theta)]\\) is the posterior mean deviance (average over MCMC samples).</li>
                            <li>\\(p_D = \\overline{D(\\theta)} - D(\\bar{\\theta})\\) is the <strong>effective number of parameters</strong>, where \\(\\bar{\\theta} = E[\\theta \\mid \\mathbf{y}]\\) is the posterior mean.</li>
                        </ul>
                        <p>Smaller DIC values indicate better models. DIC is analogous to AIC but adapted for Bayesian models; the effective number of parameters \\(p_D\\) can be non-integer and can be smaller than the actual number of parameters when priors provide regularization.</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning (Sensitivity of Bayes Factors to Priors)</div>
                    <div class="env-body">
                        <p>Unlike posterior inference for parameters (which becomes increasingly robust to the prior as data accumulate), the Bayes factor remains sensitive to the prior even asymptotically. Using diffuse, improper, or vague priors (such as \\(\\sigma^2 \\sim \\text{Inv-Gamma}(0.001, 0.001)\\)) can lead to Bayes factors that are undefined or misleading. When computing Bayes factors, one must use <em>proper</em> priors, and it is essential to perform sensitivity analyses to check whether conclusions are robust to reasonable changes in the prior.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 21.5 (Comparing Regression Models)</div>
                    <div class="env-body">
                        <p>Consider two regression models for predicting house prices: \\(M_1\\) uses only square footage, while \\(M_2\\) adds number of bedrooms and lot size. If \\(BF_{12} = 0.05\\), then \\(BF_{21} = 20\\), providing strong evidence in favor of \\(M_2\\). The larger model is supported not just because it fits better (it always will, with more parameters) but because the marginal likelihood integrates over the prior and penalizes unnecessary complexity. If the additional predictors in \\(M_2\\) were uninformative, their prior mass would be wasted, reducing the marginal likelihood and producing \\(BF_{21} < 1\\).</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Explain why Bayes factors embody an "automatic Occam\'s razor." Suppose model \\(M_1\\) has one parameter with a \\(N(0, 1)\\) prior and model \\(M_2\\) has the same parameter but with a \\(N(0, 100)\\) prior. If the true parameter value is near 0.5, which model will tend to have a higher marginal likelihood, and why?',
                    hint: 'Think about how the prior probability mass is distributed. The marginal likelihood integrates \\(p(\\mathbf{y} \\mid \\theta) p(\\theta)\\) over the parameter space.',
                    solution: 'Bayes factors penalize complexity because the marginal likelihood \\(p(\\mathbf{y} \\mid M) = \\int p(\\mathbf{y} \\mid \\theta) p(\\theta \\mid M) d\\theta\\) integrates the likelihood weighted by the prior. A model with a wide prior spreads its probability mass over a large parameter space, so the prior density at any particular point (including the true value) is low. A model with a concentrated prior allocates more mass near its center. If the true \\(\\theta \\approx 0.5\\), model \\(M_1\\) (prior \\(N(0,1)\\)) places prior density \\(p(0.5) \\approx 0.35\\) at the true value, while model \\(M_2\\) (prior \\(N(0,100)\\)) places only \\(p(0.5) \\approx 0.04\\) there. Since the likelihood is the same for both models (they have the same likelihood function), \\(M_1\\)\'s marginal likelihood will be higher because its prior concentrates mass where the data "want" the parameter to be. This is Occam\'s razor: the simpler, more precise model is rewarded when it makes correct predictions, and the complex model is penalized for hedging its bets across a wider parameter range.'
                },
                {
                    question: 'A DIC analysis of three candidate models yields: Model A: DIC = 245.3, \\(p_D = 3.2\\); Model B: DIC = 241.8, \\(p_D = 5.7\\); Model C: DIC = 243.1, \\(p_D = 8.9\\). Which model do you prefer? Interpret the effective number of parameters \\(p_D\\) for Model C, which has 12 actual parameters.',
                    hint: 'Smaller DIC is better. The effective number of parameters \\(p_D\\) can be less than the actual number when priors constrain the parameters.',
                    solution: 'Model B has the smallest DIC (241.8), so it is preferred. DIC differences of more than about 5-7 are typically considered meaningful (analogous to AIC). Model B\'s DIC is 3.5 less than Model A and 1.3 less than Model C, suggesting moderate evidence favoring Model B over A, and weaker evidence favoring B over C. For Model C, \\(p_D = 8.9\\) with 12 actual parameters indicates that the priors are effectively constraining about \\(12 - 8.9 = 3.1\\) parameters; the informative priors reduce the effective degrees of freedom by shrinking some coefficients toward their prior means. This is analogous to how ridge regression has fewer effective degrees of freedom than the number of parameters. The fact that \\(p_D < p\\) (actual parameters) demonstrates the regularizing effect of priors, which is a key advantage of Bayesian modeling.'
                }
            ]
        },

        // ============================================================
        // Section 7: Hierarchical Bayesian Models
        // ============================================================
        {
            id: 'ch21-sec07',
            title: 'Hierarchical Bayesian Models',
            content: `
                <h2>Hierarchical Bayesian Models</h2>

                <p>Hierarchical (or multilevel) Bayesian models extend the basic Bayesian framework by introducing <strong>hyperparameters</strong> that govern the prior distributions of lower-level parameters. This structure is natural when data are grouped (e.g., students within schools, patients within hospitals) and we want to share information across groups while allowing group-specific variation.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 21.11 (Hierarchical Bayesian Model)</div>
                    <div class="env-body">
                        <p>A <strong>hierarchical Bayesian model</strong> has the structure:</p>
                        \\[
                        \\text{Data level: } \\quad y_{ij} \\mid \\theta_j \\sim p(y_{ij} \\mid \\theta_j)
                        \\]
                        \\[
                        \\text{Group level: } \\quad \\theta_j \\mid \\boldsymbol{\\phi} \\sim p(\\theta_j \\mid \\boldsymbol{\\phi})
                        \\]
                        \\[
                        \\text{Hyperprior: } \\quad \\boldsymbol{\\phi} \\sim p(\\boldsymbol{\\phi})
                        \\]
                        <p>where \\(j = 1, \\ldots, J\\) indexes groups, \\(i = 1, \\ldots, n_j\\) indexes observations within group \\(j\\), \\(\\theta_j\\) are group-specific parameters, and \\(\\boldsymbol{\\phi}\\) are hyperparameters governing the distribution of group-level parameters.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 21.6 (Hierarchical Linear Regression)</div>
                    <div class="env-body">
                        <p>Consider \\(J\\) schools, each with \\(n_j\\) students. The hierarchical regression model is:</p>
                        \\[
                        y_{ij} = \\beta_{0j} + \\beta_{1j} x_{ij} + \\varepsilon_{ij}, \\quad \\varepsilon_{ij} \\sim N(0, \\sigma^2)
                        \\]
                        \\[
                        \\beta_{0j} \\sim N(\\mu_{\\beta_0}, \\tau_{\\beta_0}^2), \\quad \\beta_{1j} \\sim N(\\mu_{\\beta_1}, \\tau_{\\beta_1}^2)
                        \\]
                        \\[
                        (\\mu_{\\beta_0}, \\mu_{\\beta_1}, \\tau_{\\beta_0}^2, \\tau_{\\beta_1}^2, \\sigma^2) \\sim p(\\cdot)
                        \\]
                        <p>The school-specific intercepts \\(\\beta_{0j}\\) and slopes \\(\\beta_{1j}\\) are drawn from normal distributions whose means and variances are estimated from the data. This structure induces <strong>shrinkage</strong>: schools with little data are pulled toward the overall mean, while schools with abundant data retain estimates close to their individual OLS fits.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 21.7 (Bayesian Shrinkage in Hierarchical Models)</div>
                    <div class="env-body">
                        <p>In a hierarchical normal model \\(y_j \\mid \\theta_j \\sim N(\\theta_j, \\sigma_j^2)\\) and \\(\\theta_j \\sim N(\\mu, \\tau^2)\\), the posterior mean of \\(\\theta_j\\) is:</p>
                        \\[
                        E[\\theta_j \\mid y_j, \\mu, \\tau^2] = B_j \\mu + (1 - B_j) y_j
                        \\]
                        <p>where \\(B_j = \\sigma_j^2 / (\\sigma_j^2 + \\tau^2)\\) is the <strong>shrinkage factor</strong>. When \\(\\sigma_j^2\\) is large relative to \\(\\tau^2\\) (noisy data, little within-group information), \\(B_j\\) is large and the estimate is pulled strongly toward the population mean \\(\\mu\\). When \\(\\sigma_j^2\\) is small (precise data), \\(B_j\\) is near zero and the estimate stays close to the group-specific observation \\(y_j\\).</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition: Borrowing Strength</div>
                    <div class="env-body">
                        <p>Hierarchical models "borrow strength" across groups. A school with only 5 students has noisy estimates, but information from the other 99 schools helps improve this estimate. This is not the same as assuming all schools are identical (pooled model) or completely independent (no-pooling model). Instead, the hierarchical model provides a principled compromise, with the degree of shrinkage determined by the data through the estimated hyperparameters \\(\\mu\\) and \\(\\tau^2\\).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Connection to Mixed Effects Models)</div>
                    <div class="env-body">
                        <p>The hierarchical Bayesian model is closely related to the frequentist mixed effects model (Chapters 9-12). The group-level parameters \\(\\theta_j\\) correspond to random effects, and the hyperparameters \\((\\mu, \\tau^2)\\) to the fixed effects and variance components. The key differences are:</p>
                        <ul>
                            <li>In the Bayesian approach, <em>all</em> unknowns (including variance components) have posterior distributions, providing complete uncertainty quantification.</li>
                            <li>The Bayesian framework allows priors on variance components, which can stabilize estimation when the number of groups is small.</li>
                            <li>Predictions (e.g., BLUPs in mixed models) correspond to posterior means in the hierarchical Bayesian model.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 21.12 (Posterior Predictive Distribution)</div>
                    <div class="env-body">
                        <p>The <strong>posterior predictive distribution</strong> for a new observation \\(\\tilde{y}\\) in group \\(j\\) is:</p>
                        \\[
                        p(\\tilde{y} \\mid \\mathbf{y}) = \\int \\int p(\\tilde{y} \\mid \\theta_j) \\, p(\\theta_j \\mid \\boldsymbol{\\phi}, \\mathbf{y}) \\, p(\\boldsymbol{\\phi} \\mid \\mathbf{y}) \\, d\\theta_j \\, d\\boldsymbol{\\phi}
                        \\]
                        <p>This distribution fully accounts for uncertainty in both the group-level parameters and the hyperparameters, providing more honest prediction intervals than plug-in approaches. In practice, it is computed by averaging predictions over MCMC samples.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 21.7 (Eight Schools)</div>
                    <div class="env-body">
                        <p>The "Eight Schools" example (Rubin, 1981; Gelman et al., 2013) is a canonical illustration of hierarchical modeling. Eight schools implement a coaching program, and each reports an estimated treatment effect \\(y_j\\) with standard error \\(\\sigma_j\\). The hierarchical model:</p>
                        \\[
                        y_j \\mid \\theta_j \\sim N(\\theta_j, \\sigma_j^2), \\quad \\theta_j \\sim N(\\mu, \\tau^2)
                        \\]
                        <p>estimates a common mean \\(\\mu\\) and between-school variance \\(\\tau^2\\). School A, which shows the largest individual effect (28.4 with SE 14.9), gets shrunk substantially toward the common mean because its large standard error makes its individual estimate unreliable. The hierarchical model reveals that while there is evidence of a positive overall effect, there is considerable uncertainty about whether schools differ from one another.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'In a hierarchical model for hospital mortality rates, hospital \\(j\\) has observed mortality rate \\(y_j = 0.12\\) with estimated standard error \\(\\sigma_j = 0.04\\) (based on \\(n_j = 50\\) cases). The population-level parameters are \\(\\mu = 0.08\\) and \\(\\tau = 0.03\\). Compute the posterior mean and the shrinkage factor \\(B_j\\) for hospital \\(j\\). How does this compare to a hospital with \\(n_j = 500\\) cases (and correspondingly \\(\\sigma_j = 0.013\\))?',
                    hint: 'Use the shrinkage formula \\(B_j = \\sigma_j^2 / (\\sigma_j^2 + \\tau^2)\\) and the posterior mean formula \\(E[\\theta_j \\mid y_j] = B_j \\mu + (1 - B_j) y_j\\).',
                    solution: 'For hospital \\(j\\) with \\(\\sigma_j = 0.04\\) and \\(\\tau = 0.03\\): \\(B_j = 0.04^2 / (0.04^2 + 0.03^2) = 0.0016 / (0.0016 + 0.0009) = 0.0016/0.0025 = 0.64\\). The posterior mean is \\(E[\\theta_j \\mid y_j] = 0.64 \\times 0.08 + 0.36 \\times 0.12 = 0.0512 + 0.0432 = 0.0944\\). The observed rate of 12% is shrunk to about 9.4%, a substantial pull toward the population mean of 8%. For the larger hospital with \\(\\sigma_j = 0.013\\): \\(B_j = 0.013^2 / (0.013^2 + 0.03^2) = 0.000169 / (0.000169 + 0.0009) = 0.000169/0.001069 = 0.158\\). The posterior mean is \\(0.158 \\times 0.08 + 0.842 \\times 0.12 = 0.0126 + 0.1010 = 0.1136\\). The larger hospital\'s estimate (11.4%) is barely shrunk because its large sample size makes its individual estimate much more precise, so less borrowing of information from the population is needed.'
                },
                {
                    question: 'Compare and contrast the following three approaches for analyzing grouped data: (1) complete pooling (one model for all groups), (2) no pooling (separate model for each group), and (3) hierarchical Bayesian (partial pooling). Under what circumstances does each approach perform best?',
                    hint: 'Think about the bias-variance tradeoff and what happens with small vs. large numbers of groups with varying sample sizes.',
                    solution: '(1) Complete pooling assumes all groups are identical (one set of parameters), yielding biased but low-variance estimates. It performs best when groups truly are similar and sample sizes within groups are small. (2) No pooling fits separate models per group, giving unbiased but high-variance estimates. It performs best when groups are truly different and each has ample data, but it can give poor estimates for groups with few observations. (3) Hierarchical Bayesian (partial pooling) treats group-level parameters as draws from a common distribution, producing estimates that compromise between the pooled and unpooled extremes. The degree of shrinkage adapts automatically: groups with little data are pulled toward the population mean (reducing variance), while groups with abundant data retain estimates close to their group-specific values (reducing bias). Partial pooling is generally preferred because: (a) it dominates both extremes in terms of mean squared error (James-Stein type results), (b) it adapts the amount of shrinkage to the data, (c) it provides coherent uncertainty quantification through the posterior, and (d) it naturally handles unbalanced designs. It performs particularly well when the number of groups is moderate and group sample sizes vary, which is the most common setting in practice.'
                }
            ]
        }
    ]
});
