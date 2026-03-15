window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch07',
    number: 7,
    title: 'Poisson Regression & Count Models',
    subtitle: 'GLMs for Discrete Outcomes',
    sections: [
        // ===== SECTION 1 =====
        {
            id: 'ch07-sec01',
            title: 'Count Data and the Poisson Distribution',
            content: `
                <h2>Count Data and the Poisson Distribution</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Chapter Overview</div>
                    <div class="env-body">
                        <p>This chapter develops the theory and practice of regression models
                        for count data. We begin with the Poisson distribution as the
                        canonical model for counts, build the log-linear regression framework,
                        introduce offset terms for rate modeling, and then extend to the
                        negative binomial and zero-inflated families to handle the
                        overdispersion and excess zeros that pervade real-world data.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Motivation</div>
                    <div class="env-body">
                        <p>Many outcomes in science and policy are counts: the number of
                        doctor visits per year, species observed in a quadrat, traffic
                        accidents at an intersection, or insurance claims filed in a
                        quarter. These responses are non-negative integers, often
                        right-skewed, and their variance typically depends on their mean.
                        Ordinary least squares is inappropriate because it can predict
                        negative counts and assumes constant variance. We need a model
                        that respects the discrete, non-negative nature of the data.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 7.1 (Poisson Distribution)</div>
                    <div class="env-body">
                        <p>A random variable \\(Y\\) follows the Poisson distribution with
                        parameter \\(\\lambda > 0\\), written \\(Y \\sim \\text{Poi}(\\lambda)\\),
                        if its probability mass function is</p>
                        \\[
                            P(Y = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}, \\quad k = 0, 1, 2, \\ldots
                        \\]
                        <p>Key properties:</p>
                        <ul>
                            <li>\\(E[Y] = \\lambda\\)</li>
                            <li>\\(\\text{Var}(Y) = \\lambda\\) (mean equals variance, the <strong>equidispersion</strong> property)</li>
                            <li>\\(M_Y(t) = \\exp\\bigl(\\lambda(e^t - 1)\\bigr)\\) (moment generating function)</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 7.1 (Poisson as Exponential Family)</div>
                    <div class="env-body">
                        <p>The Poisson distribution belongs to the one-parameter
                        exponential family. Its PMF can be written as</p>
                        \\[
                            f(y; \\theta) = \\exp\\bigl(y\\theta - e^{\\theta} - \\log(y!)\\bigr),
                        \\]
                        <p>where the natural parameter is \\(\\theta = \\log \\lambda\\), the
                        cumulant function is \\(b(\\theta) = e^{\\theta} = \\lambda\\), and
                        \\(c(y) = -\\log(y!)\\). From the general theory of exponential
                        families, \\(E[Y] = b'(\\theta) = e^{\\theta} = \\lambda\\) and
                        \\(\\text{Var}(Y) = b''(\\theta) = e^{\\theta} = \\lambda\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Starting from the PMF:</p>
                        \\[
                            \\frac{\\lambda^y e^{-\\lambda}}{y!}
                            = \\exp\\bigl(y \\log \\lambda - \\lambda - \\log(y!)\\bigr).
                        \\]
                        <p>Setting \\(\\theta = \\log \\lambda\\) gives
                        \\(\\lambda = e^{\\theta}\\), so the exponent becomes
                        \\(y\\theta - e^{\\theta} - \\log(y!)\\). This is the standard
                        exponential family form \\(\\exp\\bigl(y\\theta - b(\\theta) + c(y)\\bigr)\\)
                        with \\(b(\\theta) = e^{\\theta}\\). Differentiation yields the
                        claimed mean and variance.</p>
                        <div class="qed">∎</div>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 7.1 (Species Counts)</div>
                    <div class="env-body">
                        <p>An ecologist counts the number of butterfly species in 50
                        randomly selected 1-hectare plots. The sample mean is
                        \\(\\bar{y} = 4.2\\) and the sample variance is \\(s^2 = 4.5\\).
                        Since the variance is close to the mean, a Poisson model is a
                        reasonable starting point. The maximum likelihood estimate is
                        \\(\\hat{\\lambda} = \\bar{y} = 4.2\\).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Poisson Approximation)</div>
                    <div class="env-body">
                        <p>The Poisson distribution arises as the limit of the binomial
                        \\(\\text{Bin}(n, p)\\) when \\(n \\to \\infty\\) and \\(p \\to 0\\) with
                        \\(np \\to \\lambda\\). It also arises from Poisson processes: if
                        events occur independently at a constant rate \\(\\lambda\\) per unit
                        time, the count in a fixed interval has a
                        \\(\\text{Poi}(\\lambda)\\) distribution.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch07-poisson-histogram',
                    title: 'Poisson Distribution with Adjustable Lambda',
                    description: 'Explore how the Poisson PMF changes shape as the rate parameter lambda varies. The bars show exact probabilities; notice how the distribution shifts right and becomes more symmetric as lambda increases.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 25, originX: 60, originY: 360
                        });

                        var lambda = 4;

                        function draw() {
                            viz.clear();

                            // Draw axes
                            var ctx = viz.ctx;
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            // x axis
                            ctx.beginPath();
                            ctx.moveTo(60, 360);
                            ctx.lineTo(540, 360);
                            ctx.stroke();
                            // y axis
                            ctx.beginPath();
                            ctx.moveTo(60, 360);
                            ctx.lineTo(60, 20);
                            ctx.stroke();

                            // Determine range
                            var maxK = Math.max(20, Math.ceil(lambda + 4 * Math.sqrt(lambda)));
                            if (maxK > 30) maxK = 30;

                            // Compute PMF values
                            var maxP = 0;
                            var pmfVals = [];
                            for (var k = 0; k <= maxK; k++) {
                                var p = VizEngine.poissonPMF(k, lambda);
                                pmfVals.push(p);
                                if (p > maxP) maxP = p;
                            }

                            // Scale
                            var plotW = 470;
                            var plotH = 320;
                            var barW = Math.min(plotW / (maxK + 2), 20);
                            var yScale = plotH / (maxP * 1.15);

                            // y-axis ticks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px monospace';
                            ctx.textAlign = 'right';
                            var nTicks = 5;
                            for (var i = 0; i <= nTicks; i++) {
                                var val = (maxP * 1.15) * i / nTicks;
                                var yy = 360 - val * yScale;
                                ctx.fillText(val.toFixed(2), 55, yy + 4);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(60, yy);
                                ctx.lineTo(540, yy);
                                ctx.stroke();
                            }

                            // Draw bars
                            ctx.textAlign = 'center';
                            for (var k = 0; k <= maxK; k++) {
                                var p = pmfVals[k];
                                var bx = 70 + k * (plotW / (maxK + 1));
                                var bh = p * yScale;

                                ctx.fillStyle = 'rgba(88, 166, 255, 0.6)';
                                ctx.fillRect(bx - barW / 2, 360 - bh, barW, bh);
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 1;
                                ctx.strokeRect(bx - barW / 2, 360 - bh, barW, bh);

                                // x labels (skip some if crowded)
                                if (maxK <= 20 || k % 2 === 0) {
                                    ctx.fillStyle = viz.colors.text;
                                    ctx.font = '10px monospace';
                                    ctx.fillText(k.toString(), bx, 374);
                                }
                            }

                            // Overlay Poisson line
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var k = 0; k <= maxK; k++) {
                                var bx = 70 + k * (plotW / (maxK + 1));
                                var py = 360 - pmfVals[k] * yScale;
                                if (k === 0) ctx.moveTo(bx, py);
                                else ctx.lineTo(bx, py);
                            }
                            ctx.stroke();

                            // Draw dots on the line
                            for (var k = 0; k <= maxK; k++) {
                                var bx = 70 + k * (plotW / (maxK + 1));
                                var py = 360 - pmfVals[k] * yScale;
                                ctx.beginPath();
                                ctx.arc(bx, py, 3, 0, 2 * Math.PI);
                                ctx.fillStyle = viz.colors.orange;
                                ctx.fill();
                            }

                            // Title and stats
                            viz.screenText('Poi(\u03BB = ' + lambda.toFixed(1) + ')', 300, 15, viz.colors.white, '15px monospace', 'center');
                            viz.screenText('E[Y] = Var(Y) = ' + lambda.toFixed(1), 300, 35, viz.colors.teal, '12px monospace', 'center');
                            viz.screenText('k', 300, 390, viz.colors.text, '12px monospace', 'center');
                            viz.screenText('P(Y=k)', 15, 190, viz.colors.text, '12px monospace', 'center');
                        }

                        draw();

                        VizEngine.createSlider(controls, '\u03BB (rate)', 0.5, 20, lambda, 0.5, function(val) {
                            lambda = val;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(Y_1, \\ldots, Y_n \\stackrel{\\text{iid}}{\\sim} \\text{Poi}(\\lambda)\\). Derive the maximum likelihood estimator for \\(\\lambda\\) and show it is unbiased.',
                    hint: 'Write the log-likelihood, differentiate, and verify that \\(E[\\hat{\\lambda}] = \\lambda\\).',
                    solution: 'The log-likelihood is \\(\\ell(\\lambda) = \\sum_{i=1}^n \\bigl(y_i \\log \\lambda - \\lambda - \\log(y_i!)\\bigr)\\). Taking the derivative: \\(\\frac{d\\ell}{d\\lambda} = \\sum_{i=1}^n \\frac{y_i}{\\lambda} - n = 0\\), which gives \\(\\hat{\\lambda} = \\bar{Y} = \\frac{1}{n}\\sum_{i=1}^n Y_i\\). Since \\(E[Y_i] = \\lambda\\) for all \\(i\\), we have \\(E[\\hat{\\lambda}] = E[\\bar{Y}] = \\lambda\\), confirming unbiasedness. The second derivative \\(\\frac{d^2\\ell}{d\\lambda^2} = -\\sum y_i / \\lambda^2 < 0\\) confirms this is a maximum.'
                },
                {
                    question: 'A hospital records the number of emergency admissions per hour over 200 hours. The sample mean is \\(\\bar{y} = 3.1\\) and the sample variance is \\(s^2 = 7.8\\). Is a Poisson model appropriate? Perform a quick diagnostic check and explain what the discrepancy suggests.',
                    hint: 'For Poisson data, the mean should approximately equal the variance. Consider the ratio \\(s^2 / \\bar{y}\\).',
                    solution: 'Under a Poisson model, \\(E[Y] = \\text{Var}(Y) = \\lambda\\), so we expect the variance-to-mean ratio (the dispersion index) to be close to 1. Here \\(s^2 / \\bar{y} = 7.8 / 3.1 \\approx 2.52\\), which is substantially greater than 1. This indicates <strong>overdispersion</strong>, meaning there is more variability in the data than a Poisson model can account for. Possible explanations include unobserved heterogeneity (e.g., different hours have different baseline rates due to time-of-day effects) or temporal clustering of emergencies. A negative binomial model or a Poisson model with a random effect would be more appropriate.'
                }
            ]
        },

        // ===== SECTION 2 =====
        {
            id: 'ch07-sec02',
            title: 'The Log-Linear Model',
            content: `
                <h2>The Log-Linear Model</h2>

                <div class="env-block intuition">
                    <div class="env-title">From Counts to Regression</div>
                    <div class="env-body">
                        <p>Just as logistic regression models a binary outcome through the
                        logit link, Poisson regression models a count outcome through the
                        log link. The log link ensures the predicted mean is always
                        positive, which is natural for count data. The resulting model is
                        called a <strong>log-linear model</strong> because the log of the
                        expected count is a linear function of the predictors.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 7.2 (Poisson Regression Model)</div>
                    <div class="env-body">
                        <p>Given covariates \\(\\mathbf{x}_i = (1, x_{i1}, \\ldots, x_{ip})^\\top\\),
                        the Poisson regression model specifies:</p>
                        \\[
                            Y_i \\sim \\text{Poi}(\\mu_i), \\quad
                            \\log \\mu_i = \\mathbf{x}_i^\\top \\boldsymbol{\\beta},
                        \\]
                        <p>or equivalently,</p>
                        \\[
                            \\mu_i = E[Y_i \\mid \\mathbf{x}_i] = \\exp(\\mathbf{x}_i^\\top \\boldsymbol{\\beta}).
                        \\]
                        <p>This is a GLM with the Poisson family and the canonical (log) link.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 7.2 (Score Equations for Poisson GLM)</div>
                    <div class="env-body">
                        <p>The maximum likelihood estimates \\(\\hat{\\boldsymbol{\\beta}}\\)
                        satisfy the score equations</p>
                        \\[
                            \\mathbf{X}^\\top (\\mathbf{y} - \\boldsymbol{\\mu}) = \\mathbf{0},
                        \\]
                        <p>where \\(\\boldsymbol{\\mu} = (\\mu_1, \\ldots, \\mu_n)^\\top\\) with
                        \\(\\mu_i = \\exp(\\mathbf{x}_i^\\top \\boldsymbol{\\beta})\\). These
                        are solved iteratively using IRLS (iteratively reweighted least
                        squares) with working weights \\(w_i = \\mu_i\\) and working
                        response \\(z_i = \\log \\mu_i + (y_i - \\mu_i)/\\mu_i\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>The log-likelihood is</p>
                        \\[
                            \\ell(\\boldsymbol{\\beta}) = \\sum_{i=1}^n \\bigl(y_i \\log \\mu_i - \\mu_i - \\log(y_i!)\\bigr)
                            = \\sum_{i=1}^n \\bigl(y_i \\mathbf{x}_i^\\top \\boldsymbol{\\beta} - \\exp(\\mathbf{x}_i^\\top \\boldsymbol{\\beta}) - \\log(y_i!)\\bigr).
                        \\]
                        <p>Differentiating with respect to \\(\\boldsymbol{\\beta}\\):</p>
                        \\[
                            \\frac{\\partial \\ell}{\\partial \\boldsymbol{\\beta}}
                            = \\sum_{i=1}^n (y_i - \\mu_i)\\mathbf{x}_i
                            = \\mathbf{X}^\\top(\\mathbf{y} - \\boldsymbol{\\mu}).
                        \\]
                        <p>Setting this to zero yields the score equations. The Hessian is
                        \\(-\\mathbf{X}^\\top \\mathbf{W} \\mathbf{X}\\) where
                        \\(\\mathbf{W} = \\text{diag}(\\mu_1, \\ldots, \\mu_n)\\), which is
                        negative definite, confirming concavity of the log-likelihood.</p>
                        <div class="qed">∎</div>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 7.3 (Interpretation of Coefficients)</div>
                    <div class="env-body">
                        <p>In a Poisson regression with \\(\\log \\mu = \\beta_0 + \\beta_1 x_1 + \\cdots + \\beta_p x_p\\):</p>
                        <ul>
                            <li>A one-unit increase in \\(x_j\\) multiplies the expected count
                            by \\(e^{\\beta_j}\\), holding other covariates constant.</li>
                            <li>\\(e^{\\beta_j}\\) is the <strong>incidence rate ratio</strong> (IRR)
                            associated with a one-unit increase in \\(x_j\\).</li>
                            <li>If \\(\\beta_j > 0\\), the covariate increases the expected count;
                            if \\(\\beta_j < 0\\), it decreases it.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 7.2 (Modeling Publication Counts)</div>
                    <div class="env-body">
                        <p>A study models the number of journal articles published by
                        biochemistry PhD students in the last 3 years of their program.
                        The fitted model is:</p>
                        \\[
                            \\log \\hat{\\mu} = 0.30 + 0.26 \\cdot \\text{fem} - 0.18 \\cdot \\text{mar} + 0.015 \\cdot \\text{kid5} + 0.013 \\cdot \\text{ment}
                        \\]
                        <p>The coefficient on \\(\\text{ment}\\) (number of articles by
                        mentor) is 0.013, so \\(e^{0.013} \\approx 1.013\\). Each
                        additional article by the mentor is associated with a 1.3%
                        increase in the student's expected publication count. The
                        coefficient on \\(\\text{mar}\\) (married) is \\(-0.18\\), so
                        \\(e^{-0.18} \\approx 0.835\\); married students publish about
                        16.5% fewer articles on average.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 7.4 (Deviance for Poisson GLM)</div>
                    <div class="env-body">
                        <p>The deviance (scaled) for a Poisson model is</p>
                        \\[
                            D = 2 \\sum_{i=1}^n \\left[ y_i \\log\\frac{y_i}{\\hat{\\mu}_i} - (y_i - \\hat{\\mu}_i) \\right],
                        \\]
                        <p>where the convention \\(0 \\log 0 = 0\\) is used. Under correct
                        specification, \\(D \\stackrel{\\cdot}{\\sim} \\chi^2_{n-p-1}\\).
                        Large deviance relative to its degrees of freedom indicates
                        lack of fit.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Pearson vs. Deviance Residuals)</div>
                    <div class="env-body">
                        <p>Two common residual types for Poisson models:</p>
                        <ul>
                            <li><strong>Pearson residual:</strong> \\(r_i^P = \\frac{y_i - \\hat{\\mu}_i}{\\sqrt{\\hat{\\mu}_i}}\\)</li>
                            <li><strong>Deviance residual:</strong> \\(r_i^D = \\text{sign}(y_i - \\hat{\\mu}_i) \\sqrt{2\\left[y_i \\log\\frac{y_i}{\\hat{\\mu}_i} - (y_i - \\hat{\\mu}_i)\\right]}\\)</li>
                        </ul>
                        <p>Deviance residuals are generally preferred because their
                        distribution is closer to normal, facilitating diagnostic plots.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'A Poisson regression model for the number of workplace injuries has fitted coefficients \\(\\hat{\\beta}_0 = 1.2\\) and \\(\\hat{\\beta}_1 = -0.45\\) where \\(x_1\\) is a binary indicator for safety training (1 = trained, 0 = untrained). (a) Compute the expected number of injuries for trained and untrained workers. (b) Compute the incidence rate ratio and interpret it.',
                    hint: 'Use \\(\\hat{\\mu} = \\exp(\\hat{\\beta}_0 + \\hat{\\beta}_1 x_1)\\).',
                    solution: '(a) For untrained workers (\\(x_1 = 0\\)): \\(\\hat{\\mu} = e^{1.2} \\approx 3.32\\) injuries. For trained workers (\\(x_1 = 1\\)): \\(\\hat{\\mu} = e^{1.2 - 0.45} = e^{0.75} \\approx 2.12\\) injuries. (b) The IRR is \\(e^{-0.45} \\approx 0.638\\). Workers who received safety training have an expected injury rate that is about 63.8% of untrained workers, representing a 36.2% reduction in the expected number of injuries.'
                },
                {
                    question: 'Derive the Fisher information matrix for the Poisson GLM with log link and show that it equals \\(\\mathcal{I}(\\boldsymbol{\\beta}) = \\mathbf{X}^\\top \\mathbf{W} \\mathbf{X}\\) where \\(\\mathbf{W} = \\text{diag}(\\mu_1, \\ldots, \\mu_n)\\).',
                    hint: 'Use the fact that the Fisher information is the negative expected Hessian of the log-likelihood.',
                    solution: 'The log-likelihood is \\(\\ell = \\sum_i (y_i \\mathbf{x}_i^\\top \\boldsymbol{\\beta} - e^{\\mathbf{x}_i^\\top \\boldsymbol{\\beta}} - \\log y_i!)\\). The Hessian is \\(\\frac{\\partial^2 \\ell}{\\partial \\boldsymbol{\\beta} \\partial \\boldsymbol{\\beta}^\\top} = -\\sum_{i=1}^n \\mu_i \\mathbf{x}_i \\mathbf{x}_i^\\top = -\\mathbf{X}^\\top \\mathbf{W} \\mathbf{X}\\), where \\(\\mathbf{W} = \\text{diag}(\\mu_1, \\ldots, \\mu_n)\\). Since \\(E[-\\text{Hessian}] = \\mathbf{X}^\\top \\mathbf{W} \\mathbf{X}\\) (note \\(\\mu_i\\) is non-random given \\(\\mathbf{x}_i\\)), the Fisher information is \\(\\mathcal{I}(\\boldsymbol{\\beta}) = \\mathbf{X}^\\top \\mathbf{W} \\mathbf{X}\\). The asymptotic covariance of the MLE is therefore \\(\\text{Var}(\\hat{\\boldsymbol{\\beta}}) \\approx (\\mathbf{X}^\\top \\hat{\\mathbf{W}} \\mathbf{X})^{-1}\\).'
                },
                {
                    question: 'For a simple Poisson regression with one covariate, \\(\\log \\mu_i = \\beta_0 + \\beta_1 x_i\\), write down the two score equations explicitly and explain why they cannot be solved in closed form.',
                    hint: 'Substitute \\(\\mu_i = e^{\\beta_0 + \\beta_1 x_i}\\) into \\(\\sum(y_i - \\mu_i) = 0\\) and \\(\\sum x_i(y_i - \\mu_i) = 0\\).',
                    solution: 'The score equations are: (1) \\(\\sum_{i=1}^n (y_i - e^{\\beta_0 + \\beta_1 x_i}) = 0\\) and (2) \\(\\sum_{i=1}^n x_i(y_i - e^{\\beta_0 + \\beta_1 x_i}) = 0\\). These are two equations in two unknowns (\\(\\beta_0, \\beta_1\\)), but they are nonlinear because \\(\\beta_0\\) and \\(\\beta_1\\) appear inside the exponential function. Unlike in normal linear regression (where score equations are linear in the parameters), the exponential nonlinearity means we cannot isolate \\(\\beta_0\\) and \\(\\beta_1\\) algebraically. Iterative methods such as Newton-Raphson or IRLS are required.'
                }
            ]
        },

        // ===== SECTION 3 =====
        {
            id: 'ch07-sec03',
            title: 'Rate Models with Offset Terms',
            content: `
                <h2>Rate Models with Offset Terms</h2>

                <div class="env-block intuition">
                    <div class="env-title">Why Offsets?</div>
                    <div class="env-body">
                        <p>Raw counts are often not directly comparable because the
                        "exposure" differs across observations. A city with 1 million
                        residents is expected to have more traffic fatalities than a
                        town with 10,000, not because it is more dangerous, but because
                        it has more person-time at risk. To model <strong>rates</strong>
                        rather than raw counts, we incorporate the exposure as an
                        <strong>offset</strong> in the log-linear model.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 7.5 (Poisson Rate Model)</div>
                    <div class="env-body">
                        <p>Let \\(t_i > 0\\) be the exposure (e.g., person-years, population
                        size, area) for observation \\(i\\). The Poisson rate model is</p>
                        \\[
                            Y_i \\sim \\text{Poi}(\\mu_i), \\quad
                            \\log \\mu_i = \\log t_i + \\mathbf{x}_i^\\top \\boldsymbol{\\beta},
                        \\]
                        <p>or equivalently, \\(\\mu_i = t_i \\exp(\\mathbf{x}_i^\\top \\boldsymbol{\\beta})\\).
                        The term \\(\\log t_i\\) is called the <strong>offset</strong>: it
                        enters the linear predictor with a fixed coefficient of 1 (not estimated).
                        The model is really about the rate \\(\\mu_i / t_i = \\exp(\\mathbf{x}_i^\\top \\boldsymbol{\\beta})\\).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 7.1 (Score Equations with Offset)</div>
                    <div class="env-body">
                        <p>With the offset \\(\\log t_i\\), the score equations become</p>
                        \\[
                            \\sum_{i=1}^n (y_i - t_i e^{\\mathbf{x}_i^\\top \\boldsymbol{\\beta}})\\mathbf{x}_i = \\mathbf{0}.
                        \\]
                        <p>The only difference from the standard Poisson GLM is that each
                        \\(\\mu_i\\) is scaled by \\(t_i\\). The Fisher information becomes
                        \\(\\mathcal{I} = \\mathbf{X}^\\top \\text{diag}(t_i e^{\\mathbf{x}_i^\\top \\boldsymbol{\\beta}}) \\mathbf{X}\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 7.3 (Mortality Rates by Age Group)</div>
                    <div class="env-body">
                        <p>Consider mortality data across five age groups:</p>
                        <table style="margin: 1em auto; border-collapse: collapse;">
                            <tr style="border-bottom: 2px solid #4a4a7a;">
                                <th style="padding: 4px 12px;">Age Group</th>
                                <th style="padding: 4px 12px;">Deaths \\(y_i\\)</th>
                                <th style="padding: 4px 12px;">Person-years \\(t_i\\)</th>
                                <th style="padding: 4px 12px;">Crude rate \\(y_i/t_i\\)</th>
                            </tr>
                            <tr><td style="padding: 4px 12px;">25-34</td><td style="padding: 4px 12px;">15</td><td style="padding: 4px 12px;">50,000</td><td style="padding: 4px 12px;">0.00030</td></tr>
                            <tr><td style="padding: 4px 12px;">35-44</td><td style="padding: 4px 12px;">24</td><td style="padding: 4px 12px;">42,000</td><td style="padding: 4px 12px;">0.00057</td></tr>
                            <tr><td style="padding: 4px 12px;">45-54</td><td style="padding: 4px 12px;">58</td><td style="padding: 4px 12px;">38,000</td><td style="padding: 4px 12px;">0.00153</td></tr>
                            <tr><td style="padding: 4px 12px;">55-64</td><td style="padding: 4px 12px;">120</td><td style="padding: 4px 12px;">30,000</td><td style="padding: 4px 12px;">0.00400</td></tr>
                            <tr><td style="padding: 4px 12px;">65-74</td><td style="padding: 4px 12px;">310</td><td style="padding: 4px 12px;">22,000</td><td style="padding: 4px 12px;">0.01409</td></tr>
                        </table>
                        <p>Without the offset, a model comparing age groups would confuse
                        differences in person-years with differences in risk. The offset
                        \\(\\log t_i\\) correctly adjusts for exposure, allowing the
                        coefficients to represent log rate ratios.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Common Offset Variables)</div>
                    <div class="env-body">
                        <p>The choice of offset depends on the application:</p>
                        <ul>
                            <li><strong>Epidemiology:</strong> person-years of follow-up, population size</li>
                            <li><strong>Ecology:</strong> area surveyed, sampling effort (trap-nights)</li>
                            <li><strong>Insurance:</strong> number of policy-years, total exposure</li>
                            <li><strong>Linguistics:</strong> total word count (to model word frequency rates)</li>
                        </ul>
                        <p>In software, the offset is typically specified as a separate
                        argument rather than as a predictor with a fixed coefficient.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch07-crude-vs-adjusted-rates',
                    title: 'Crude vs. Exposure-Adjusted Rates',
                    description: 'Compare raw counts to exposure-adjusted rates. Drag the exposure slider to see how unequal exposures distort comparisons of raw counts, while rates per unit exposure provide a fair comparison.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 1, originX: 0, originY: 0
                        });

                        var exposureRatio = 1.0;
                        var baseRates = [2.0, 3.5, 1.5, 4.0, 2.5];
                        var baseExposures = [100, 80, 120, 60, 90];
                        var labels = ['A', 'B', 'C', 'D', 'E'];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = 560, H = 400;

                            // Adjust exposures: multiply odd-indexed groups by ratio
                            var exposures = [];
                            for (var i = 0; i < 5; i++) {
                                exposures.push(i % 2 === 0 ? baseExposures[i] : baseExposures[i] * exposureRatio);
                            }

                            // Compute counts = rate * exposure (with some noise seed)
                            var counts = [];
                            var rates = [];
                            for (var i = 0; i < 5; i++) {
                                counts.push(baseRates[i] * exposures[i]);
                                rates.push(baseRates[i]);
                            }

                            // Left panel: raw counts
                            var panelW = 240;
                            var barAreaH = 280;
                            var barBase = 360;

                            // Find max count for scaling
                            var maxCount = 0;
                            for (var i = 0; i < 5; i++) {
                                if (counts[i] > maxCount) maxCount = counts[i];
                            }
                            var countScale = barAreaH / (maxCount * 1.15);

                            // Left panel title
                            viz.screenText('Raw Counts', 140, 20, viz.colors.orange, '14px monospace', 'center');

                            // Left panel axis
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(50, barBase);
                            ctx.lineTo(280, barBase);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(50, barBase);
                            ctx.lineTo(50, barBase - barAreaH);
                            ctx.stroke();

                            // Left bars
                            var bw = 35;
                            for (var i = 0; i < 5; i++) {
                                var bx = 70 + i * 42;
                                var bh = counts[i] * countScale;
                                ctx.fillStyle = 'rgba(240, 136, 62, 0.6)';
                                ctx.fillRect(bx, barBase - bh, bw, bh);
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 1;
                                ctx.strokeRect(bx, barBase - bh, bw, bh);

                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '11px monospace';
                                ctx.textAlign = 'center';
                                ctx.fillText(labels[i], bx + bw / 2, barBase + 15);
                                ctx.fillText(Math.round(counts[i]).toString(), bx + bw / 2, barBase - bh - 5);
                            }

                            // Right panel: adjusted rates
                            var maxRate = 0;
                            for (var i = 0; i < 5; i++) {
                                if (rates[i] > maxRate) maxRate = rates[i];
                            }
                            var rateScale = barAreaH / (maxRate * 1.15);

                            viz.screenText('Rate per Unit Exposure', 420, 20, viz.colors.teal, '14px monospace', 'center');

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(310, barBase);
                            ctx.lineTo(540, barBase);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(310, barBase);
                            ctx.lineTo(310, barBase - barAreaH);
                            ctx.stroke();

                            // Right bars
                            for (var i = 0; i < 5; i++) {
                                var bx = 330 + i * 42;
                                var bh = rates[i] * rateScale;
                                ctx.fillStyle = 'rgba(63, 185, 160, 0.6)';
                                ctx.fillRect(bx, barBase - bh, bw, bh);
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 1;
                                ctx.strokeRect(bx, barBase - bh, bw, bh);

                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '11px monospace';
                                ctx.textAlign = 'center';
                                ctx.fillText(labels[i], bx + bw / 2, barBase + 15);
                                ctx.fillText(rates[i].toFixed(1), bx + bw / 2, barBase - bh - 5);
                            }

                            // Exposure info at bottom
                            viz.screenText('Exposures: ' + exposures.map(function(e) { return Math.round(e); }).join(', '), 280, 390, viz.colors.text, '10px monospace', 'center');
                            viz.screenText('Groups B, D have exposure x' + exposureRatio.toFixed(1), 280, 378, viz.colors.yellow, '10px monospace', 'center');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Exposure ratio (B,D)', 0.2, 5.0, exposureRatio, 0.2, function(val) {
                            exposureRatio = val;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'In a study of traffic accidents, city A has 120 accidents over 500,000 vehicle-miles and city B has 95 accidents over 300,000 vehicle-miles. Write down the Poisson rate model for comparing these cities using an indicator variable for city, and compute the estimated log rate ratio.',
                    hint: 'Let \\(x_i = 1\\) for city B and \\(x_i = 0\\) for city A. The model is \\(\\log \\mu_i = \\log t_i + \\beta_0 + \\beta_1 x_i\\).',
                    solution: 'The model is \\(\\log \\mu_i = \\log t_i + \\beta_0 + \\beta_1 x_i\\) where \\(t_i\\) is vehicle-miles and \\(x_i = I(\\text{city B})\\). The rates are: city A: \\(120/500000 = 0.000240\\), city B: \\(95/300000 = 0.000317\\). The crude estimates are \\(\\hat{\\beta}_0 = \\log(0.000240) = -8.335\\) and \\(\\hat{\\beta}_1 = \\log(0.000317) - \\log(0.000240) = \\log(0.000317/0.000240) = \\log(1.319) \\approx 0.277\\). The estimated rate ratio is \\(e^{0.277} \\approx 1.32\\), suggesting city B has about 32% higher accident rate per vehicle-mile. (Note: exact MLE requires iterative fitting, but for a saturated model with one binary predictor, these closed-form estimates coincide.)'
                },
                {
                    question: 'Explain mathematically why omitting the offset term when exposures vary leads to biased estimates. Specifically, suppose the true model is \\(\\log \\mu_i = \\log t_i + \\beta_0 + \\beta_1 x_i\\) but we fit \\(\\log \\mu_i = \\gamma_0 + \\gamma_1 x_i\\). How are \\(\\gamma_0\\) and \\(\\gamma_1\\) related to the true parameters?',
                    hint: 'Think about what happens when the exposure \\(t_i\\) is correlated with \\(x_i\\).',
                    solution: 'The true model gives \\(\\mu_i = t_i \\exp(\\beta_0 + \\beta_1 x_i)\\). Fitting without the offset, we have \\(\\mu_i = \\exp(\\gamma_0 + \\gamma_1 x_i)\\). The fitted model implicitly absorbs the exposure into the intercept and slope. If \\(\\log t_i\\) is uncorrelated with \\(x_i\\), then \\(\\gamma_0 \\approx \\beta_0 + E[\\log t_i]\\) and \\(\\gamma_1 \\approx \\beta_1\\) (approximately unbiased slope). However, if \\(\\text{Cov}(\\log t_i, x_i) \\neq 0\\), then \\(\\gamma_1\\) will be biased. The bias direction depends on the sign of the correlation: if units with larger \\(x_i\\) also have larger exposure, \\(\\gamma_1\\) overestimates \\(\\beta_1\\) because part of the "effect" of \\(x_i\\) on the count is actually due to the confounded exposure. This is classic omitted variable bias in the GLM setting.'
                },
                {
                    question: 'An insurance company models claim counts per policy using \\(\\log \\mu = \\log(\\text{exposure}) + \\beta_0 + \\beta_1 \\cdot \\text{age} + \\beta_2 \\cdot \\text{urban}\\), where exposure is in policy-years. They obtain \\(\\hat{\\beta}_1 = -0.03\\) and \\(\\hat{\\beta}_2 = 0.42\\). (a) Interpret both coefficients as rate ratios. (b) Predict the expected number of claims for a 40-year-old urban policyholder with 0.5 policy-years exposure, given \\(\\hat{\\beta}_0 = -1.5\\).',
                    hint: 'Remember \\(e^{\\beta}\\) gives the multiplicative effect on the rate.',
                    solution: '(a) For age: \\(e^{-0.03} \\approx 0.970\\), so each additional year of age is associated with a 3.0% decrease in the claim rate. For urban: \\(e^{0.42} \\approx 1.522\\), so urban policyholders have a claim rate about 52.2% higher than non-urban policyholders, adjusting for age. (b) The linear predictor is \\(\\log(0.5) + (-1.5) + (-0.03)(40) + (0.42)(1) = -0.693 - 1.5 - 1.2 + 0.42 = -2.973\\). The expected count is \\(\\hat{\\mu} = e^{-2.973} \\approx 0.051\\). So the model predicts about 0.051 claims (roughly a 5.1% probability of at least one claim) for this policyholder over a half-year.'
                }
            ]
        },

        // ===== SECTION 4 =====
        {
            id: 'ch07-sec04',
            title: 'Testing for Overdispersion',
            content: `
                <h2>Testing for Overdispersion</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Equidispersion Assumption</div>
                    <div class="env-body">
                        <p>The Poisson model's most restrictive assumption is
                        <strong>equidispersion</strong>: that the variance equals the mean.
                        In practice, count data almost always exhibit
                        <strong>overdispersion</strong>, where
                        \\(\\text{Var}(Y_i) > E[Y_i]\\). Sources include unobserved
                        heterogeneity (omitted covariates), clustering, and excess zeros.
                        Ignoring overdispersion leads to standard errors that are too
                        small, inflated test statistics, and misleadingly narrow
                        confidence intervals.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 7.6 (Dispersion Parameter)</div>
                    <div class="env-body">
                        <p>We say the count data exhibit overdispersion if</p>
                        \\[
                            \\text{Var}(Y_i) = \\phi \\, \\mu_i \\quad \\text{with } \\phi > 1.
                        \\]
                        <p>The scalar \\(\\phi\\) is the <strong>dispersion parameter</strong>.
                        When \\(\\phi = 1\\), we recover the Poisson model. The Pearson
                        estimate of the dispersion is</p>
                        \\[
                            \\hat{\\phi} = \\frac{1}{n - p - 1} \\sum_{i=1}^n \\frac{(y_i - \\hat{\\mu}_i)^2}{\\hat{\\mu}_i} = \\frac{X^2}{n - p - 1},
                        \\]
                        <p>where \\(X^2\\) is the Pearson chi-squared statistic.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 7.3 (Cameron-Trivedi Test for Overdispersion)</div>
                    <div class="env-body">
                        <p>To test \\(H_0: \\text{Var}(Y_i) = \\mu_i\\) against
                        \\(H_1: \\text{Var}(Y_i) = \\mu_i + \\alpha g(\\mu_i)\\) for some
                        known function \\(g(\\cdot)\\) and unknown \\(\\alpha\\), proceed as follows:</p>
                        <ol>
                            <li>Fit the Poisson model to obtain \\(\\hat{\\mu}_i\\).</li>
                            <li>Compute \\(z_i = \\frac{(y_i - \\hat{\\mu}_i)^2 - y_i}{g(\\hat{\\mu}_i)}\\).</li>
                            <li>Regress \\(z_i\\) on \\(g(\\hat{\\mu}_i)\\) (no intercept). The
                            \\(t\\)-statistic on the slope tests \\(H_0: \\alpha = 0\\).</li>
                        </ol>
                        <p>Common choices: \\(g(\\mu) = \\mu\\) tests against NB2 variance
                        (\\(\\mu + \\alpha\\mu^2\\)), \\(g(\\mu) = \\mu^2\\) tests against
                        NB1 variance (\\(\\mu + \\alpha\\mu\\)). A significant positive
                        \\(\\hat{\\alpha}\\) indicates overdispersion.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 7.7 (Dean-Lawless Test)</div>
                    <div class="env-body">
                        <p>An alternative score test for overdispersion uses the test
                        statistic</p>
                        \\[
                            T = \\frac{\\sum_{i=1}^n \\bigl[(y_i - \\hat{\\mu}_i)^2 - y_i\\bigr]}{\\sqrt{2 \\sum_{i=1}^n \\hat{\\mu}_i^2}}.
                        \\]
                        <p>Under \\(H_0\\) (Poisson), \\(T \\stackrel{d}{\\to} N(0, 1)\\).
                        Large positive values indicate overdispersion. This test is
                        equivalent to the Cameron-Trivedi test with \\(g(\\mu) = \\mu\\)
                        when the Poisson model includes an intercept.</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning: Consequences of Ignoring Overdispersion</div>
                    <div class="env-body">
                        <p>If the true dispersion is \\(\\phi > 1\\) but we use the Poisson
                        model (which assumes \\(\\phi = 1\\)), then:</p>
                        <ul>
                            <li>Standard errors are underestimated by a factor of
                            \\(1/\\sqrt{\\phi}\\)</li>
                            <li>Wald \\(z\\)-statistics are inflated by \\(\\sqrt{\\phi}\\)</li>
                            <li>Confidence intervals are too narrow</li>
                            <li>\\(p\\)-values are too small, leading to spurious significance</li>
                        </ul>
                        <p>A quick fix is to use robust (sandwich) standard errors, but
                        the better approach is to model the overdispersion explicitly
                        (e.g., negative binomial regression or quasi-Poisson).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 7.4 (Quick Dispersion Diagnostic)</div>
                    <div class="env-body">
                        <p>After fitting a Poisson regression to data on doctor visits
                        (\\(n = 2000\\), \\(p = 5\\) predictors), we obtain a Pearson
                        \\(X^2 = 5940\\). The estimated dispersion is
                        \\(\\hat{\\phi} = 5940 / (2000 - 6) = 2.98\\). Since this is
                        much larger than 1, there is strong evidence of
                        overdispersion. The naive Poisson standard errors should be
                        multiplied by \\(\\sqrt{2.98} \\approx 1.73\\) to obtain
                        approximately correct inference.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'A Poisson regression on \\(n = 500\\) observations with \\(p = 3\\) predictors yields a residual deviance of 892 and a Pearson \\(X^2\\) of 915. (a) Estimate the dispersion parameter using each statistic. (b) Conduct a rough test of overdispersion. (c) If the Poisson model gives \\(\\text{SE}(\\hat{\\beta}_1) = 0.08\\), what would the corrected standard error be?',
                    hint: 'Divide the chi-squared-type statistics by their degrees of freedom \\(n - p - 1\\).',
                    solution: '(a) The degrees of freedom are \\(n - p - 1 = 500 - 4 = 496\\). Deviance-based: \\(\\hat{\\phi}_D = 892/496 \\approx 1.80\\). Pearson-based: \\(\\hat{\\phi}_P = 915/496 \\approx 1.84\\). Both are well above 1. (b) Under \\(H_0\\) (Poisson, \\(\\phi = 1\\)), both \\(D\\) and \\(X^2\\) should be approximately \\(\\chi^2_{496}\\), which has mean 496 and SD \\(\\sqrt{2 \\cdot 496} \\approx 31.5\\). Both observed values (892 and 915) are more than 12 SDs above the mean, giving overwhelming evidence of overdispersion (\\(p < 10^{-6}\\)). (c) The corrected SE is \\(0.08 \\times \\sqrt{1.84} \\approx 0.08 \\times 1.356 \\approx 0.109\\). This wider interval would reduce the corresponding \\(z\\)-statistic by about 27%.'
                },
                {
                    question: 'Derive the Cameron-Trivedi test statistic from first principles. Specifically, under the alternative \\(\\text{Var}(Y_i) = \\mu_i + \\alpha \\mu_i^2\\), show that \\(E[(Y_i - \\mu_i)^2 - Y_i] = \\alpha \\mu_i^2\\), and explain how this motivates the auxiliary regression.',
                    hint: 'Use \\(E[(Y_i - \\mu_i)^2] = \\text{Var}(Y_i)\\) and substitute the variance under \\(H_1\\).',
                    solution: 'Under \\(H_1\\), \\(\\text{Var}(Y_i) = \\mu_i + \\alpha \\mu_i^2\\). So \\(E[(Y_i - \\mu_i)^2] = \\mu_i + \\alpha \\mu_i^2\\). Also \\(E[Y_i] = \\mu_i\\). Therefore \\(E[(Y_i - \\mu_i)^2 - Y_i] = (\\mu_i + \\alpha \\mu_i^2) - \\mu_i = \\alpha \\mu_i^2\\). This is a regression relationship: if we define \\(w_i = (y_i - \\hat{\\mu}_i)^2 - y_i\\) and regress it on \\(\\hat{\\mu}_i^2\\) with no intercept, the slope estimates \\(\\alpha\\). Under \\(H_0: \\alpha = 0\\), the \\(t\\)-statistic for the slope is asymptotically standard normal. A positive, significant slope indicates overdispersion. The choice \\(g(\\mu) = \\mu^2\\) tests against the NB2 variance function. The analogous derivation with \\(g(\\mu) = \\mu\\) tests against the NB1 structure where \\(\\text{Var}(Y) = (1 + \\alpha)\\mu\\).'
                }
            ]
        },

        // ===== SECTION 5 =====
        {
            id: 'ch07-sec05',
            title: 'Negative Binomial Regression',
            content: `
                <h2>Negative Binomial Regression</h2>

                <div class="env-block intuition">
                    <div class="env-title">Handling Overdispersion</div>
                    <div class="env-body">
                        <p>When the Poisson assumption \\(\\text{Var}(Y) = E[Y]\\) fails,
                        we need a more flexible distribution. The
                        <strong>negative binomial</strong> (NB) distribution generalizes
                        the Poisson by introducing an extra parameter that allows the
                        variance to exceed the mean. It can be derived as a
                        Poisson-Gamma mixture: if \\(Y \\mid \\lambda \\sim \\text{Poi}(\\lambda)\\)
                        and \\(\\lambda \\sim \\text{Gamma}(r, r/\\mu)\\), then the
                        marginal distribution of \\(Y\\) is negative binomial.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 7.8 (Negative Binomial Distribution, NB2)</div>
                    <div class="env-body">
                        <p>The NB2 parameterization (used in most regression contexts)
                        has PMF</p>
                        \\[
                            P(Y = k) = \\binom{k + r - 1}{k} \\left(\\frac{r}{r + \\mu}\\right)^r \\left(\\frac{\\mu}{r + \\mu}\\right)^k, \\quad k = 0, 1, 2, \\ldots
                        \\]
                        <p>where \\(\\mu > 0\\) is the mean and \\(r > 0\\) is the shape
                        (or size) parameter. The key properties are:</p>
                        <ul>
                            <li>\\(E[Y] = \\mu\\)</li>
                            <li>\\(\\text{Var}(Y) = \\mu + \\frac{\\mu^2}{r}\\)</li>
                            <li>As \\(r \\to \\infty\\), \\(\\text{Var}(Y) \\to \\mu\\) and the NB converges to the Poisson</li>
                        </ul>
                        <p>The dispersion parameter is often written as \\(\\alpha = 1/r\\),
                        so \\(\\text{Var}(Y) = \\mu + \\alpha \\mu^2\\) (quadratic variance function).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 7.4 (Poisson-Gamma Mixture Derivation)</div>
                    <div class="env-body">
                        <p>If \\(Y \\mid \\lambda \\sim \\text{Poi}(\\lambda)\\) and
                        \\(\\lambda \\sim \\text{Gamma}(r, r/\\mu)\\) (shape \\(r\\), rate
                        \\(r/\\mu\\)), then marginally \\(Y\\) follows the NB2 distribution
                        with parameters \\(\\mu\\) and \\(r\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>The marginal PMF is</p>
                        \\[
                            P(Y = k) = \\int_0^\\infty \\frac{\\lambda^k e^{-\\lambda}}{k!} \\cdot \\frac{(r/\\mu)^r}{\\Gamma(r)} \\lambda^{r-1} e^{-r\\lambda/\\mu} \\, d\\lambda.
                        \\]
                        <p>Combining terms: the integrand involves \\(\\lambda^{k+r-1} e^{-\\lambda(1+r/\\mu)}\\). Recognizing this as a Gamma kernel:</p>
                        \\[
                            P(Y = k) = \\frac{(r/\\mu)^r}{k! \\, \\Gamma(r)} \\cdot \\frac{\\Gamma(k + r)}{(1 + r/\\mu)^{k+r}}.
                        \\]
                        <p>Using \\(\\frac{\\Gamma(k+r)}{k!\\,\\Gamma(r)} = \\binom{k+r-1}{k}\\) and simplifying:</p>
                        \\[
                            P(Y = k) = \\binom{k+r-1}{k} \\left(\\frac{r}{r+\\mu}\\right)^r \\left(\\frac{\\mu}{r+\\mu}\\right)^k.
                        \\]
                        <div class="qed">∎</div>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 7.9 (Negative Binomial Regression Model)</div>
                    <div class="env-body">
                        <p>The NB2 regression model specifies:</p>
                        \\[
                            Y_i \\sim \\text{NB}(\\mu_i, r), \\quad \\log \\mu_i = \\mathbf{x}_i^\\top \\boldsymbol{\\beta},
                        \\]
                        <p>where \\(r\\) (or equivalently \\(\\alpha = 1/r\\)) is estimated
                        alongside \\(\\boldsymbol{\\beta}\\). The log-likelihood is</p>
                        \\[
                            \\ell(\\boldsymbol{\\beta}, r) = \\sum_{i=1}^n \\left[ \\log \\Gamma(y_i + r) - \\log \\Gamma(r) - \\log(y_i!) + r \\log\\frac{r}{r + \\mu_i} + y_i \\log \\frac{\\mu_i}{r + \\mu_i} \\right].
                        \\]
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (NB1 vs NB2)</div>
                    <div class="env-body">
                        <p>Two common parameterizations of the NB variance function:</p>
                        <ul>
                            <li><strong>NB1:</strong> \\(\\text{Var}(Y) = (1 + \\alpha)\\mu\\) (linear variance function)</li>
                            <li><strong>NB2:</strong> \\(\\text{Var}(Y) = \\mu + \\alpha\\mu^2\\) (quadratic variance function)</li>
                        </ul>
                        <p>NB2 is the default in most software (R's <code>glm.nb</code>,
                        Stata's <code>nbreg</code>, Python's
                        <code>statsmodels.NegativeBinomial</code>). NB1 is sometimes
                        preferred when overdispersion does not grow as fast with the
                        mean.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 7.2 (Poisson vs. NB: Likelihood Ratio Test)</div>
                    <div class="env-body">
                        <p>To test \\(H_0: \\alpha = 0\\) (Poisson) vs. \\(H_1: \\alpha > 0\\)
                        (NB2), use the likelihood ratio statistic
                        \\(\\Lambda = 2(\\ell_{\\text{NB}} - \\ell_{\\text{Poi}})\\). Because
                        \\(\\alpha = 0\\) is on the boundary of the parameter space, the
                        null distribution is not a standard \\(\\chi^2_1\\) but rather a
                        50:50 mixture of \\(\\chi^2_0\\) (point mass at 0) and \\(\\chi^2_1\\).
                        The \\(p\\)-value is therefore half the usual \\(\\chi^2_1\\) \\(p\\)-value.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 7.5 (Modeling Patent Counts)</div>
                    <div class="env-body">
                        <p>A dataset of 912 firms records the number of patents granted and
                        R&D spending. The Poisson model yields deviance 1955 on 908 df
                        (\\(\\hat{\\phi} \\approx 2.15\\)), indicating overdispersion. The
                        NB2 model estimates \\(\\hat{\\alpha} = 0.44\\) (SE = 0.05),
                        with log-likelihood improving from \\(-1924\\) (Poisson) to
                        \\(-1618\\) (NB). The LR statistic is \\(2(1924 - 1618) = 612\\),
                        overwhelmingly rejecting the Poisson in favor of the NB.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch07-nb-vs-poisson',
                    title: 'Negative Binomial vs. Poisson Fit',
                    description: 'Compare the Poisson and Negative Binomial distributions. Increase the overdispersion parameter alpha to see how the NB distribution has heavier tails and a higher probability of zero counts.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 25, originX: 60, originY: 360
                        });

                        var mu = 5;
                        var alpha = 0.5;

                        function nbPMF(k, mu, alpha) {
                            if (k < 0 || k !== Math.floor(k)) return 0;
                            var r = 1 / alpha;
                            var logP = VizEngine.lgamma(k + r) - VizEngine.lgamma(r) - VizEngine.lgamma(k + 1);
                            logP += r * Math.log(r / (r + mu)) + k * Math.log(mu / (r + mu));
                            return Math.exp(logP);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var maxK = Math.ceil(mu + 5 * Math.sqrt(mu * (1 + alpha * mu)));
                            if (maxK > 35) maxK = 35;
                            if (maxK < 15) maxK = 15;

                            // Compute PMFs
                            var poisVals = [];
                            var nbVals = [];
                            var maxP = 0;
                            for (var k = 0; k <= maxK; k++) {
                                var pp = VizEngine.poissonPMF(k, mu);
                                var np = nbPMF(k, mu, alpha);
                                poisVals.push(pp);
                                nbVals.push(np);
                                if (pp > maxP) maxP = pp;
                                if (np > maxP) maxP = np;
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(60, 360);
                            ctx.lineTo(540, 360);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(60, 360);
                            ctx.lineTo(60, 20);
                            ctx.stroke();

                            var plotW = 470;
                            var plotH = 310;
                            var yScale = plotH / (maxP * 1.2);
                            var barW = Math.min(plotW / (maxK + 2) / 2.2, 9);

                            // Y-axis ticks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px monospace';
                            ctx.textAlign = 'right';
                            for (var i = 0; i <= 4; i++) {
                                var val = (maxP * 1.2) * i / 4;
                                var yy = 360 - val * yScale;
                                ctx.fillText(val.toFixed(3), 55, yy + 4);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(60, yy);
                                ctx.lineTo(540, yy);
                                ctx.stroke();
                            }

                            // Draw bars side by side
                            ctx.textAlign = 'center';
                            for (var k = 0; k <= maxK; k++) {
                                var cx = 75 + k * (plotW / (maxK + 1));

                                // Poisson bar (left)
                                var ph = poisVals[k] * yScale;
                                ctx.fillStyle = 'rgba(88, 166, 255, 0.5)';
                                ctx.fillRect(cx - barW - 1, 360 - ph, barW, ph);
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 0.8;
                                ctx.strokeRect(cx - barW - 1, 360 - ph, barW, ph);

                                // NB bar (right)
                                var nh = nbVals[k] * yScale;
                                ctx.fillStyle = 'rgba(240, 136, 62, 0.5)';
                                ctx.fillRect(cx + 1, 360 - nh, barW, nh);
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 0.8;
                                ctx.strokeRect(cx + 1, 360 - nh, barW, nh);

                                // X labels
                                if (maxK <= 20 || k % 2 === 0) {
                                    ctx.fillStyle = viz.colors.text;
                                    ctx.font = '9px monospace';
                                    ctx.fillText(k.toString(), cx, 374);
                                }
                            }

                            // Legend
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(120, 12, 12, 12);
                            viz.screenText('Poisson(\u03BC=' + mu.toFixed(1) + ')', 138, 22, viz.colors.blue, '11px monospace', 'left');

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(310, 12, 12, 12);
                            viz.screenText('NB(\u03BC=' + mu.toFixed(1) + ', \u03B1=' + alpha.toFixed(2) + ')', 328, 22, viz.colors.orange, '11px monospace', 'left');

                            // Variance comparison
                            var poisVar = mu;
                            var nbVar = mu + alpha * mu * mu;
                            viz.screenText('Poi Var = ' + poisVar.toFixed(1) + '    NB Var = ' + nbVar.toFixed(1), 300, 40, viz.colors.teal, '11px monospace', 'center');
                            viz.screenText('k', 300, 390, viz.colors.text, '12px monospace', 'center');
                        }

                        draw();

                        VizEngine.createSlider(controls, '\u03BC (mean)', 1, 15, mu, 0.5, function(val) {
                            mu = val;
                            draw();
                        });

                        VizEngine.createSlider(controls, '\u03B1 (overdispersion)', 0.01, 3.0, alpha, 0.05, function(val) {
                            alpha = val;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the NB2 distribution converges to the Poisson as the shape parameter \\(r \\to \\infty\\) (equivalently, \\(\\alpha = 1/r \\to 0\\)).',
                    hint: 'Show that as \\(r \\to \\infty\\), \\(\\left(\\frac{r}{r+\\mu}\\right)^r \\to e^{-\\mu}\\) and the binomial coefficient term simplifies.',
                    solution: 'As \\(r \\to \\infty\\), consider each component: (1) \\(\\left(\\frac{r}{r+\\mu}\\right)^r = \\left(1 + \\frac{\\mu}{r}\\right)^{-r} \\to e^{-\\mu}\\) by the definition of \\(e\\). (2) \\(\\left(\\frac{\\mu}{r+\\mu}\\right)^k = \\left(\\frac{\\mu/r}{1+\\mu/r}\\right)^k \\to (\\mu/r)^k \\cdot 1^k\\) for fixed \\(k\\). (3) \\(\\binom{k+r-1}{k} = \\frac{\\Gamma(k+r)}{k!\\,\\Gamma(r)} = \\frac{r(r+1)\\cdots(r+k-1)}{k!} \\sim \\frac{r^k}{k!}\\) as \\(r \\to \\infty\\). Combining: \\(P(Y=k) \\to \\frac{r^k}{k!} \\cdot e^{-\\mu} \\cdot \\frac{\\mu^k}{r^k} = \\frac{\\mu^k e^{-\\mu}}{k!}\\), which is the Poisson PMF. The variance \\(\\mu + \\mu^2/r \\to \\mu\\) confirms convergence of the first two moments as well.'
                },
                {
                    question: 'A researcher fits both Poisson and NB2 models to data on the number of days absent from school (\\(n = 314\\)). The Poisson log-likelihood is \\(-1548\\) and the NB log-likelihood is \\(-1280\\), with \\(\\hat{\\alpha} = 1.03\\). (a) Conduct the LR test for overdispersion. (b) What does the magnitude of \\(\\hat{\\alpha}\\) imply about the variance-mean relationship?',
                    hint: 'Remember that the null distribution is a 50:50 mixture of \\(\\chi^2_0\\) and \\(\\chi^2_1\\).',
                    solution: '(a) The LR statistic is \\(\\Lambda = 2(-1280 - (-1548)) = 2(268) = 536\\). Since \\(\\alpha = 0\\) is on the boundary, we use the mixture distribution. The \\(p\\)-value is \\(\\frac{1}{2} P(\\chi^2_1 \\geq 536) \\approx 0\\), overwhelmingly rejecting the Poisson model. (b) With \\(\\hat{\\alpha} = 1.03\\), the estimated variance is \\(\\text{Var}(Y) = \\mu + 1.03\\mu^2\\). For a student with expected absences \\(\\mu = 5\\), the variance would be \\(5 + 1.03(25) = 30.75\\), compared to just 5 under the Poisson. The variance is dominated by the quadratic term, indicating substantial unobserved heterogeneity. This level of overdispersion is common in behavioral count data.'
                },
                {
                    question: 'The NB2 regression model can be fit using IRLS similarly to other GLMs but with an adjusted variance function. Write down the working weights \\(w_i\\) and the working response \\(z_i\\) for NB2 regression with log link.',
                    hint: 'For a GLM with variance function \\(V(\\mu)\\) and link function \\(g(\\mu)\\), the working weight is \\(w_i = 1 / [V(\\mu_i)(g\'(\\mu_i))^2]\\).',
                    solution: 'For the NB2 model with log link, we have \\(g(\\mu) = \\log \\mu\\), so \\(g\'(\\mu) = 1/\\mu\\). The variance function is \\(V(\\mu) = \\mu + \\alpha \\mu^2 = \\mu(1 + \\alpha \\mu)\\). The working weight is \\(w_i = \\frac{1}{V(\\mu_i)(g\'(\\mu_i))^2} = \\frac{1}{\\mu_i(1 + \\alpha\\mu_i) \\cdot 1/\\mu_i^2} = \\frac{\\mu_i}{1 + \\alpha\\mu_i} = \\frac{\\mu_i^2}{\\mu_i + \\alpha\\mu_i^2}\\). The working response is \\(z_i = \\eta_i + (y_i - \\mu_i) g\'(\\mu_i) = \\log \\mu_i + \\frac{y_i - \\mu_i}{\\mu_i}\\). Note: when \\(\\alpha = 0\\), we recover \\(w_i = \\mu_i\\), the Poisson working weight. The IRLS iteration alternates between updating \\(\\boldsymbol{\\beta}\\) (with \\(\\alpha\\) fixed) and updating \\(\\alpha\\) (typically via profile likelihood or moment estimation).'
                }
            ]
        },

        // ===== SECTION 6 =====
        {
            id: 'ch07-sec06',
            title: 'Zero-Inflated Models and Diagnostics',
            content: `
                <h2>Zero-Inflated Models and Diagnostics</h2>

                <div class="env-block intuition">
                    <div class="env-title">Too Many Zeros</div>
                    <div class="env-body">
                        <p>Some count datasets have far more zeros than either the Poisson
                        or negative binomial can explain. For example, in a survey of
                        recreational fishing, many respondents caught zero fish, either
                        because they are not anglers (structural zeros) or because they
                        went fishing and were unlucky (sampling zeros). These two
                        sources of zeros motivate <strong>zero-inflated</strong> models,
                        which mix a point mass at zero with a standard count distribution.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 7.10 (Zero-Inflated Poisson, ZIP)</div>
                    <div class="env-body">
                        <p>The zero-inflated Poisson model assumes \\(Y_i\\) comes from a
                        two-component mixture:</p>
                        \\[
                            P(Y_i = 0) = \\pi_i + (1 - \\pi_i) e^{-\\lambda_i},
                        \\]
                        \\[
                            P(Y_i = k) = (1 - \\pi_i) \\frac{\\lambda_i^k e^{-\\lambda_i}}{k!}, \\quad k = 1, 2, \\ldots
                        \\]
                        <p>where \\(\\pi_i \\in [0, 1)\\) is the probability of being a
                        "structural zero" and \\(\\lambda_i\\) is the Poisson mean for
                        the "at-risk" group. Both components can depend on covariates:</p>
                        \\[
                            \\text{logit}(\\pi_i) = \\mathbf{z}_i^\\top \\boldsymbol{\\gamma}, \\quad
                            \\log(\\lambda_i) = \\mathbf{x}_i^\\top \\boldsymbol{\\beta}.
                        \\]
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 7.3 (ZIP Moments)</div>
                    <div class="env-body">
                        <p>For the ZIP model:</p>
                        \\[
                            E[Y_i] = (1 - \\pi_i)\\lambda_i,
                        \\]
                        \\[
                            \\text{Var}(Y_i) = (1 - \\pi_i)\\lambda_i(1 + \\pi_i \\lambda_i).
                        \\]
                        <p>Since \\(\\pi_i \\lambda_i > 0\\), the variance always exceeds
                        the mean. Thus, zero inflation is a specific mechanism that
                        generates overdispersion.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Let \\(Z_i \\sim \\text{Bernoulli}(1 - \\pi_i)\\) indicate
                        membership in the "at-risk" group, and
                        \\(W_i \\sim \\text{Poi}(\\lambda_i)\\). Then \\(Y_i = Z_i W_i\\).
                        By the law of total expectation:</p>
                        \\[
                            E[Y_i] = E[Z_i] \\cdot E[W_i] = (1 - \\pi_i)\\lambda_i.
                        \\]
                        <p>For the variance, use \\(\\text{Var}(Y) = E[\\text{Var}(Y|Z)] + \\text{Var}(E[Y|Z])\\):</p>
                        \\[
                            E[\\text{Var}(Y|Z)] = (1 - \\pi_i)\\lambda_i, \\quad
                            \\text{Var}(E[Y|Z]) = \\text{Var}(Z \\lambda_i) = \\lambda_i^2 \\pi_i(1 - \\pi_i).
                        \\]
                        <p>Adding: \\(\\text{Var}(Y) = (1 - \\pi_i)\\lambda_i + \\lambda_i^2 \\pi_i(1 - \\pi_i) = (1 - \\pi_i)\\lambda_i(1 + \\pi_i\\lambda_i)\\).</p>
                        <div class="qed">∎</div>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 7.11 (Zero-Inflated Negative Binomial, ZINB)</div>
                    <div class="env-body">
                        <p>When both excess zeros and overdispersion are present, we
                        combine zero inflation with the NB distribution:</p>
                        \\[
                            P(Y_i = 0) = \\pi_i + (1 - \\pi_i)\\left(\\frac{r}{r + \\mu_i}\\right)^r,
                        \\]
                        \\[
                            P(Y_i = k) = (1 - \\pi_i) \\cdot \\text{NB}(k; \\mu_i, r), \\quad k = 1, 2, \\ldots
                        \\]
                        <p>This is the most flexible model in the Poisson-NB-ZIP-ZINB
                        hierarchy, at the cost of additional parameters.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 7.12 (Vuong Test for Zero Inflation)</div>
                    <div class="env-body">
                        <p>The Vuong test compares two non-nested models (e.g., Poisson
                        vs. ZIP, or NB vs. ZINB) using the statistic</p>
                        \\[
                            V = \\frac{\\bar{m}}{s_m / \\sqrt{n}}, \\quad
                            m_i = \\log \\frac{f_1(y_i \\mid \\hat{\\theta}_1)}{f_2(y_i \\mid \\hat{\\theta}_2)},
                        \\]
                        <p>where \\(f_1\\) and \\(f_2\\) are the fitted densities of the two
                        models. Under the null of equivalent fit, \\(V \\sim N(0, 1)\\).
                        Large positive \\(V\\) favors model 1; large negative \\(V\\) favors model 2.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 7.6 (Model Selection for Count Data)</div>
                    <div class="env-body">
                        <p>A practical workflow for count data modeling:</p>
                        <ol>
                            <li><strong>Start with Poisson.</strong> Check residual deviance
                            and dispersion estimate \\(\\hat{\\phi}\\).</li>
                            <li><strong>Test for overdispersion</strong> (Cameron-Trivedi
                            or deviance/df ratio). If \\(\\hat{\\phi} > 1.5\\), consider
                            alternatives.</li>
                            <li><strong>Fit NB2</strong> and compare via LR test.</li>
                            <li><strong>Inspect zeros:</strong> compare observed proportion
                            of zeros to expected under Poisson and NB. If observed zeros
                            greatly exceed expected, try ZIP or ZINB.</li>
                            <li><strong>Vuong test:</strong> compare standard vs. zero-inflated versions.</li>
                            <li><strong>Compare AIC/BIC</strong> across all candidate models.</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Hurdle Models)</div>
                    <div class="env-body">
                        <p>An alternative to zero-inflated models is the <strong>hurdle
                        model</strong> (Mullahy, 1986), which separates the zero/nonzero
                        decision from the positive count distribution:</p>
                        <ul>
                            <li>A binary model (logit/probit) determines whether \\(Y = 0\\) or \\(Y > 0\\)</li>
                            <li>A truncated count model (truncated Poisson or NB) governs the positive counts</li>
                        </ul>
                        <p>Unlike ZIP, the hurdle model does not distinguish between
                        "structural" and "sampling" zeros; all zeros come from the
                        binary component. The choice between ZIP and hurdle depends
                        on substantive reasoning about the data-generating process.</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning: Diagnostics for Count Models</div>
                    <div class="env-body">
                        <p>Standard residual plots can be misleading for count data because
                        the discrete nature creates banding patterns. Recommended diagnostic
                        tools include:</p>
                        <ul>
                            <li><strong>Randomized quantile residuals</strong> (Dunn and Smyth, 1996):
                            transform to continuous uniform, then to standard normal</li>
                            <li><strong>Rootograms</strong> (Kleiber and Zeileis, 2016):
                            compare observed and expected frequencies on a square-root scale,
                            with a "hanging" display that makes discrepancies easy to spot</li>
                            <li><strong>DHARMa package</strong> (R): simulation-based residual
                            diagnostics that work for any count model</li>
                        </ul>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'In a ZIP model with constant zero-inflation probability \\(\\pi\\) and constant Poisson rate \\(\\lambda\\), derive the proportion of zeros predicted by the model and compare it to the proportion predicted by a simple Poisson with the same marginal mean.',
                    hint: 'The ZIP predicted zero proportion is \\(\\pi + (1-\\pi)e^{-\\lambda}\\). The Poisson with mean \\((1-\\pi)\\lambda\\) predicts \\(e^{-(1-\\pi)\\lambda}\\).',
                    solution: 'The ZIP model predicts a zero proportion of \\(P_0^{\\text{ZIP}} = \\pi + (1-\\pi)e^{-\\lambda}\\). The marginal mean is \\(\\mu = (1-\\pi)\\lambda\\). A simple Poisson with the same mean predicts \\(P_0^{\\text{Poi}} = e^{-\\mu} = e^{-(1-\\pi)\\lambda}\\). To compare: \\(P_0^{\\text{ZIP}} - P_0^{\\text{Poi}} = \\pi + (1-\\pi)e^{-\\lambda} - e^{-(1-\\pi)\\lambda}\\). For \\(\\pi = 0.3, \\lambda = 3\\): \\(P_0^{\\text{ZIP}} = 0.3 + 0.7 \\cdot e^{-3} = 0.3 + 0.035 = 0.335\\). \\(P_0^{\\text{Poi}} = e^{-2.1} = 0.122\\). The ZIP predicts 33.5% zeros versus only 12.2% for the Poisson, a discrepancy of 21.3 percentage points. This excess is precisely what ZIP is designed to capture.'
                },
                {
                    question: 'Write the complete log-likelihood for the ZIP model with observation-specific parameters \\(\\pi_i\\) and \\(\\lambda_i\\). Show that it can be written as a sum over the zero and nonzero observations separately.',
                    hint: 'Split the likelihood into \\(\\{i : y_i = 0\\}\\) and \\(\\{i : y_i > 0\\}\\).',
                    solution: 'Let \\(S_0 = \\{i : y_i = 0\\}\\) and \\(S_+ = \\{i : y_i > 0\\}\\). The log-likelihood is: \\[\\ell = \\sum_{i \\in S_0} \\log\\bigl(\\pi_i + (1 - \\pi_i)e^{-\\lambda_i}\\bigr) + \\sum_{i \\in S_+} \\left[\\log(1 - \\pi_i) + y_i \\log \\lambda_i - \\lambda_i - \\log(y_i!)\\right].\\] For zero observations, the contribution reflects the mixture: a zero could come from the structural component (probability \\(\\pi_i\\)) or the Poisson component (probability \\((1-\\pi_i)e^{-\\lambda_i}\\)). For positive observations, only the Poisson component contributes, weighted by \\((1-\\pi_i)\\). Substituting \\(\\text{logit}(\\pi_i) = \\mathbf{z}_i^\\top \\boldsymbol{\\gamma}\\) and \\(\\log \\lambda_i = \\mathbf{x}_i^\\top \\boldsymbol{\\beta}\\), this is maximized jointly over \\((\\boldsymbol{\\beta}, \\boldsymbol{\\gamma})\\) using EM or direct numerical optimization.'
                }
            ]
        }
    ]
});
