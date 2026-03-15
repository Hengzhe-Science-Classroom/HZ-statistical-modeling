window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch06',
    number: 6,
    title: 'Logistic Regression',
    subtitle: 'Modeling Binary and Categorical Outcomes',
    sections: [
        // ============================================================
        // SECTION 1: The Logistic Model and Odds Ratios
        // ============================================================
        {
            id: 'ch06-sec01',
            title: 'The Logistic Model and Odds Ratios',
            content: `
                <h2>The Logistic Model and Odds Ratios</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Chapter 6 Overview</div>
                    <div class="env-body">
                        <p>
                            Many phenomena in science, medicine, and social science involve binary
                            outcomes: a patient recovers or does not, a customer purchases or does not,
                            a species is present or absent. Ordinary least squares fails for such
                            outcomes because it can produce fitted probabilities outside \\([0,1]\\)
                            and violates the assumptions of constant variance and normality.
                        </p>
                        <p>
                            Logistic regression addresses these issues by modeling the <em>log-odds</em>
                            of the outcome as a linear function of predictors. In this chapter we develop
                            the logistic model from first principles, study maximum likelihood estimation,
                            interpret coefficients via odds ratios and marginal effects, examine model
                            assessment tools including deviance, the Hosmer-Lemeshow test, and ROC curves,
                            extend to multinomial outcomes, and discuss the critical problem of separation.
                        </p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Why Not Linear Probability?</div>
                    <div class="env-body">
                        <p>
                            Suppose we observe a binary response \\(Y_i \\in \\{0, 1\\}\\) and a continuous
                            predictor \\(x_i\\). The <strong>linear probability model</strong>
                            \\(\\Pr(Y_i = 1 \\mid x_i) = \\beta_0 + \\beta_1 x_i\\) is easy to fit but
                            suffers from fundamental flaws: predicted probabilities can fall below 0 or
                            above 1; the variance \\(\\mathrm{Var}(Y_i \\mid x_i) = p_i(1 - p_i)\\) is
                            inherently heteroscedastic; and the true relationship between \\(x\\) and
                            \\(\\Pr(Y=1)\\) is typically sigmoidal, not linear. We need a model that
                            respects the bounded nature of probabilities.
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 6.1 (Logistic Regression Model)</div>
                    <div class="env-body">
                        <p>
                            Let \\(Y_i \\in \\{0, 1\\}\\) be independent Bernoulli random variables with
                            \\(\\Pr(Y_i = 1 \\mid \\mathbf{x}_i) = \\pi_i\\). The <strong>logistic regression
                            model</strong> specifies
                        </p>
                        \\[
                            \\log \\frac{\\pi_i}{1 - \\pi_i} = \\eta_i = \\mathbf{x}_i^\\top \\boldsymbol{\\beta},
                        \\]
                        <p>
                            where \\(\\eta_i = \\beta_0 + \\beta_1 x_{i1} + \\cdots + \\beta_p x_{ip}\\) is
                            the linear predictor. Equivalently,
                        </p>
                        \\[
                            \\pi_i = \\frac{e^{\\eta_i}}{1 + e^{\\eta_i}} = \\frac{1}{1 + e^{-\\eta_i}}.
                        \\]
                        <p>
                            The function \\(\\sigma(\\eta) = 1/(1 + e^{-\\eta})\\) is the <strong>logistic
                            (sigmoid) function</strong>. Its inverse, \\(\\mathrm{logit}(\\pi) =
                            \\log[\\pi/(1-\\pi)]\\), is the <strong>logit link function</strong>.
                        </p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 6.1 (Properties of the Sigmoid)</div>
                    <div class="env-body">
                        <p>
                            The sigmoid function has several attractive properties:
                        </p>
                        <ul>
                            <li>\\(\\sigma(\\eta) \\in (0, 1)\\) for all \\(\\eta \\in \\mathbb{R}\\), guaranteeing valid probabilities.</li>
                            <li>Symmetry: \\(\\sigma(-\\eta) = 1 - \\sigma(\\eta)\\).</li>
                            <li>Derivative: \\(\\sigma'(\\eta) = \\sigma(\\eta)(1 - \\sigma(\\eta))\\), which is maximized at \\(\\eta = 0\\) where \\(\\sigma'(0) = 1/4\\).</li>
                            <li>\\(\\sigma(\\eta) \\approx 0\\) for \\(\\eta \\ll 0\\) and \\(\\sigma(\\eta) \\approx 1\\) for \\(\\eta \\gg 0\\), with the transition centered at \\(\\eta = 0\\).</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 6.2 (Odds and Odds Ratio)</div>
                    <div class="env-body">
                        <p>
                            The <strong>odds</strong> of event \\(Y = 1\\) given \\(\\mathbf{x}\\) are
                        </p>
                        \\[
                            \\text{odds}(\\mathbf{x}) = \\frac{\\pi(\\mathbf{x})}{1 - \\pi(\\mathbf{x})} = e^{\\mathbf{x}^\\top \\boldsymbol{\\beta}}.
                        \\]
                        <p>
                            For a single predictor \\(x_j\\), the <strong>odds ratio</strong> for a
                            one-unit increase in \\(x_j\\) (holding all other predictors fixed) is
                        </p>
                        \\[
                            \\mathrm{OR}_j = \\frac{\\text{odds}(x_j + 1)}{\\text{odds}(x_j)} = e^{\\beta_j}.
                        \\]
                        <p>
                            If \\(\\mathrm{OR}_j > 1\\), the odds increase with \\(x_j\\); if \\(\\mathrm{OR}_j < 1\\),
                            they decrease; \\(\\mathrm{OR}_j = 1\\) indicates no association.
                        </p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 6.1 (Disease Screening)</div>
                    <div class="env-body">
                        <p>
                            A study models the probability of a positive screening result (\\(Y = 1\\))
                            as a function of age (\\(x\\), in years). Suppose the fitted model is
                        </p>
                        \\[
                            \\mathrm{logit}(\\pi) = -5.0 + 0.08 \\cdot \\text{age}.
                        \\]
                        <p>
                            At age 50: \\(\\eta = -5.0 + 0.08(50) = -1.0\\), so \\(\\pi = \\sigma(-1.0) \\approx 0.269\\).
                            At age 60: \\(\\eta = -5.0 + 0.08(60) = -0.2\\), so \\(\\pi = \\sigma(-0.2) \\approx 0.450\\).
                            The odds ratio for a one-year increase is \\(e^{0.08} \\approx 1.083\\), meaning
                            an 8.3% increase in odds per additional year. For a 10-year increase,
                            the odds ratio is \\(e^{0.8} \\approx 2.23\\).
                        </p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 6.1 (Logistic as Canonical GLM)</div>
                    <div class="env-body">
                        <p>
                            The Bernoulli distribution belongs to the exponential family with natural
                            parameter \\(\\theta = \\log[\\pi/(1-\\pi)]\\), cumulant function \\(b(\\theta) = \\log(1 + e^\\theta)\\),
                            and dispersion \\(\\phi = 1\\). The logit link is therefore the canonical link
                            for binary data, and logistic regression is the canonical GLM for Bernoulli
                            responses. This ensures that the sufficient statistic \\(\\mathbf{X}^\\top \\mathbf{y}\\)
                            determines the MLE, and the score equations take the simple form
                            \\(\\mathbf{X}^\\top(\\mathbf{y} - \\hat{\\boldsymbol{\\pi}}) = \\mathbf{0}\\).
                        </p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch06-sigmoid-curve',
                    title: 'Interactive Sigmoid Curve',
                    description: 'Adjust the intercept (beta0) and slope (beta1) to see how the logistic regression curve changes. The sigmoid maps the linear predictor to a probability between 0 and 1.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560,
                            height: 400,
                            scale: 40,
                            originX: 280,
                            originY: 360
                        });

                        var beta0 = 0;
                        var beta1 = 1;

                        function draw() {
                            viz.clear();

                            // Custom grid and axes for probability scale
                            var ctx = viz.ctx;

                            // Draw horizontal grid lines at p = 0, 0.25, 0.5, 0.75, 1.0
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var p = 0; p <= 1.0; p += 0.25) {
                                var sy = viz.originY - p * 8 * viz.scale;
                                ctx.beginPath();
                                ctx.moveTo(0, sy);
                                ctx.lineTo(viz.width, sy);
                                ctx.stroke();
                            }

                            // Draw vertical grid lines
                            for (var x = -6; x <= 6; x++) {
                                var sx = viz.originX + x * viz.scale;
                                ctx.beginPath();
                                ctx.moveTo(sx, 0);
                                ctx.lineTo(sx, viz.height);
                                ctx.stroke();
                            }

                            // Draw axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            // x-axis at y=0
                            ctx.beginPath();
                            ctx.moveTo(0, viz.originY);
                            ctx.lineTo(viz.width, viz.originY);
                            ctx.stroke();
                            // y-axis
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, 0);
                            ctx.lineTo(viz.originX, viz.height);
                            ctx.stroke();

                            // x-axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var x = -6; x <= 6; x++) {
                                if (x === 0) continue;
                                ctx.fillText(x.toString(), viz.originX + x * viz.scale, viz.originY + 4);
                            }

                            // y-axis labels (probability scale)
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var p = 0; p <= 1.0; p += 0.25) {
                                var sy = viz.originY - p * 8 * viz.scale;
                                ctx.fillText(p.toFixed(2), viz.originX - 6, sy);
                            }

                            // Draw the sigmoid curve
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 400; i++) {
                                var xVal = -7 + 14 * i / 400;
                                var eta = beta0 + beta1 * xVal;
                                var pVal = 1 / (1 + Math.exp(-eta));
                                var screenX = viz.originX + xVal * viz.scale;
                                var screenY = viz.originY - pVal * 8 * viz.scale;
                                if (!started) {
                                    ctx.moveTo(screenX, screenY);
                                    started = true;
                                } else {
                                    ctx.lineTo(screenX, screenY);
                                }
                            }
                            ctx.stroke();

                            // Draw p = 0.5 reference line
                            var halfY = viz.originY - 0.5 * 8 * viz.scale;
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(0, halfY);
                            ctx.lineTo(viz.width, halfY);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Mark the decision boundary x = -beta0/beta1
                            if (Math.abs(beta1) > 0.01) {
                                var xBoundary = -beta0 / beta1;
                                if (xBoundary > -7 && xBoundary < 7) {
                                    var bndX = viz.originX + xBoundary * viz.scale;
                                    ctx.strokeStyle = viz.colors.orange;
                                    ctx.lineWidth = 1;
                                    ctx.setLineDash([4, 3]);
                                    ctx.beginPath();
                                    ctx.moveTo(bndX, 0);
                                    ctx.lineTo(bndX, viz.height);
                                    ctx.stroke();
                                    ctx.setLineDash([]);
                                    ctx.fillStyle = viz.colors.orange;
                                    ctx.font = '12px -apple-system,sans-serif';
                                    ctx.textAlign = 'center';
                                    ctx.textBaseline = 'bottom';
                                    ctx.fillText('x=' + xBoundary.toFixed(2), bndX, halfY - 5);
                                }
                            }

                            // Labels
                            viz.screenText('x', viz.width - 15, viz.originY - 10, viz.colors.text, 13, 'right');
                            viz.screenText('P(Y=1|x)', 60, 15, viz.colors.blue, 13, 'left');
                            viz.screenText('p=0.5', viz.width - 10, halfY - 5, viz.colors.orange, 11, 'right');

                            // Info text
                            var infoY = 25;
                            viz.screenText('logit(p) = ' + beta0.toFixed(1) + ' + ' + beta1.toFixed(1) + ' x', viz.width / 2, infoY, viz.colors.white, 14, 'center');
                            viz.screenText('OR = exp(' + beta1.toFixed(1) + ') = ' + Math.exp(beta1).toFixed(3), viz.width / 2, infoY + 20, viz.colors.teal, 12, 'center');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'beta0 (intercept)', -5, 5, beta0, 0.1, function(v) {
                            beta0 = v;
                            draw();
                        });

                        VizEngine.createSlider(controls, 'beta1 (slope)', -3, 3, beta1, 0.1, function(v) {
                            beta1 = v;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Consider the logistic regression model \\(\\mathrm{logit}(\\pi) = 2.0 - 0.5x\\). (a) Compute the predicted probability at \\(x = 4\\). (b) Compute the odds at \\(x = 4\\). (c) What is the odds ratio for a one-unit increase in \\(x\\)?',
                    hint: 'Use \\(\\pi = 1/(1 + e^{-\\eta})\\) and recall that \\(\\mathrm{OR} = e^{\\beta_1}\\).',
                    solution: '(a) The linear predictor at \\(x = 4\\) is \\(\\eta = 2.0 - 0.5(4) = 0.0\\). Therefore \\(\\pi = 1/(1 + e^{0}) = 0.5\\). (b) The odds are \\(\\pi/(1-\\pi) = 0.5/0.5 = 1.0\\), or equivalently \\(e^{0.0} = 1\\). (c) The odds ratio for a one-unit increase in \\(x\\) is \\(\\mathrm{OR} = e^{\\beta_1} = e^{-0.5} \\approx 0.607\\). Each additional unit of \\(x\\) multiplies the odds by approximately 0.607, reducing them by about 39.3%.'
                },
                {
                    question: 'Show that the logistic function satisfies \\(\\sigma\'(\\eta) = \\sigma(\\eta)(1 - \\sigma(\\eta))\\). Why is this property useful for fitting logistic regression models?',
                    hint: 'Write \\(\\sigma(\\eta) = (1 + e^{-\\eta})^{-1}\\) and differentiate using the chain rule.',
                    solution: 'Let \\(\\sigma(\\eta) = (1 + e^{-\\eta})^{-1}\\). By the chain rule, \\(\\sigma\'(\\eta) = -(1 + e^{-\\eta})^{-2} \\cdot (-e^{-\\eta}) = e^{-\\eta}/(1 + e^{-\\eta})^2\\). Now note that \\(\\sigma(\\eta)(1 - \\sigma(\\eta)) = \\frac{1}{1 + e^{-\\eta}} \\cdot \\frac{e^{-\\eta}}{1 + e^{-\\eta}} = \\frac{e^{-\\eta}}{(1 + e^{-\\eta})^2}\\), which matches \\(\\sigma\'(\\eta)\\). This property is useful because it simplifies the score function and the weight matrix in IRLS. The variance function of the Bernoulli is \\(\\pi(1-\\pi) = \\sigma\'(\\eta)\\), so the working weights in IRLS are \\(w_i = \\pi_i(1 - \\pi_i)\\), which are straightforward to compute.'
                },
                {
                    question: 'A logistic model with two predictors gives \\(\\mathrm{logit}(\\pi) = -3.0 + 1.2 x_1 + 0.8 x_2\\). (a) What are the odds ratios for \\(x_1\\) and \\(x_2\\)? (b) If \\(x_1 = 2\\) and \\(x_2 = 3\\), what is the predicted probability? (c) If \\(x_1\\) is binary (0/1), interpret \\(\\mathrm{OR}_1\\) in context.',
                    hint: 'Compute \\(\\eta\\) and apply the sigmoid. Remember that \\(e^{1.2} \\approx 3.32\\) and \\(e^{0.8} \\approx 2.23\\).',
                    solution: '(a) \\(\\mathrm{OR}_1 = e^{1.2} \\approx 3.32\\) and \\(\\mathrm{OR}_2 = e^{0.8} \\approx 2.23\\). (b) \\(\\eta = -3.0 + 1.2(2) + 0.8(3) = -3.0 + 2.4 + 2.4 = 1.8\\). So \\(\\pi = 1/(1 + e^{-1.8}) \\approx 0.858\\). (c) If \\(x_1\\) is binary, then \\(\\mathrm{OR}_1 = 3.32\\) means that, holding \\(x_2\\) constant, the odds of \\(Y = 1\\) are 3.32 times higher for individuals with \\(x_1 = 1\\) compared to those with \\(x_1 = 0\\). Equivalently, the odds increase by 232% when \\(x_1\\) changes from 0 to 1.'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Maximum Likelihood Estimation
        // ============================================================
        {
            id: 'ch06-sec02',
            title: 'Maximum Likelihood Estimation',
            content: `
                <h2>Maximum Likelihood Estimation</h2>

                <div class="env-block intuition">
                    <div class="env-title">Intuition: Why MLE for Logistic Regression?</div>
                    <div class="env-body">
                        <p>
                            Unlike linear regression, there is no closed-form solution for the
                            parameters of a logistic model. The least-squares criterion is
                            inappropriate because the errors are not normally distributed. Instead,
                            we maximize the likelihood of the observed binary data under the
                            Bernoulli model, which leads to iterative numerical algorithms.
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 6.3 (Log-Likelihood for Logistic Regression)</div>
                    <div class="env-body">
                        <p>
                            Given independent observations \\((y_i, \\mathbf{x}_i)\\), \\(i = 1, \\dots, n\\),
                            with \\(y_i \\in \\{0, 1\\}\\) and \\(\\pi_i = \\sigma(\\mathbf{x}_i^\\top \\boldsymbol{\\beta})\\),
                            the log-likelihood is
                        </p>
                        \\[
                            \\ell(\\boldsymbol{\\beta}) = \\sum_{i=1}^{n} \\left[ y_i \\log \\pi_i + (1 - y_i) \\log(1 - \\pi_i) \\right].
                        \\]
                        <p>
                            Using \\(\\pi_i = e^{\\eta_i}/(1 + e^{\\eta_i})\\) and \\(1 - \\pi_i = 1/(1 + e^{\\eta_i})\\),
                            this simplifies to
                        </p>
                        \\[
                            \\ell(\\boldsymbol{\\beta}) = \\sum_{i=1}^{n} \\left[ y_i \\eta_i - \\log(1 + e^{\\eta_i}) \\right],
                        \\]
                        <p>
                            where \\(\\eta_i = \\mathbf{x}_i^\\top \\boldsymbol{\\beta}\\).
                        </p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 6.2 (Score Equations)</div>
                    <div class="env-body">
                        <p>
                            The score vector (gradient of the log-likelihood) is
                        </p>
                        \\[
                            \\frac{\\partial \\ell}{\\partial \\boldsymbol{\\beta}} = \\mathbf{X}^\\top (\\mathbf{y} - \\boldsymbol{\\pi}),
                        \\]
                        <p>
                            where \\(\\boldsymbol{\\pi} = (\\pi_1, \\dots, \\pi_n)^\\top\\) is the vector of
                            fitted probabilities. Setting this to zero gives the score equations
                            \\(\\mathbf{X}^\\top \\mathbf{y} = \\mathbf{X}^\\top \\boldsymbol{\\pi}\\), which
                            state that the sufficient statistics under the saturated model equal
                            their expected values under the fitted model.
                        </p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>
                            For the \\(j\\)-th component,
                        </p>
                        \\[
                            \\frac{\\partial \\ell}{\\partial \\beta_j} = \\sum_{i=1}^n \\left( y_i - \\frac{e^{\\eta_i}}{1 + e^{\\eta_i}} \\right) x_{ij} = \\sum_{i=1}^n (y_i - \\pi_i) x_{ij}.
                        \\]
                        <p>
                            This follows because \\(\\partial \\eta_i / \\partial \\beta_j = x_{ij}\\) and
                            \\(\\partial \\log(1 + e^{\\eta_i}) / \\partial \\eta_i = e^{\\eta_i}/(1 + e^{\\eta_i}) = \\pi_i\\).
                            In matrix form, this is \\(\\mathbf{X}^\\top(\\mathbf{y} - \\boldsymbol{\\pi})\\).
                        </p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 6.3 (Fisher Information and Hessian)</div>
                    <div class="env-body">
                        <p>
                            The Hessian (second derivative matrix) of the log-likelihood is
                        </p>
                        \\[
                            \\frac{\\partial^2 \\ell}{\\partial \\boldsymbol{\\beta} \\, \\partial \\boldsymbol{\\beta}^\\top} = -\\mathbf{X}^\\top \\mathbf{W} \\mathbf{X},
                        \\]
                        <p>
                            where \\(\\mathbf{W} = \\mathrm{diag}(\\pi_1(1-\\pi_1), \\dots, \\pi_n(1-\\pi_n))\\)
                            is the diagonal weight matrix. Since \\(\\pi_i(1-\\pi_i) > 0\\) for
                            \\(0 < \\pi_i < 1\\), the Hessian is negative semi-definite, confirming that
                            the log-likelihood is concave. The Fisher information matrix equals
                            \\(\\mathcal{I}(\\boldsymbol{\\beta}) = \\mathbf{X}^\\top \\mathbf{W} \\mathbf{X}\\).
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 6.4 (Newton-Raphson / Fisher Scoring for Logistic Regression)</div>
                    <div class="env-body">
                        <p>
                            The MLE is found iteratively. Starting from an initial guess
                            \\(\\boldsymbol{\\beta}^{(0)}\\), the Newton-Raphson update is
                        </p>
                        \\[
                            \\boldsymbol{\\beta}^{(t+1)} = \\boldsymbol{\\beta}^{(t)} + (\\mathbf{X}^\\top \\mathbf{W}^{(t)} \\mathbf{X})^{-1} \\mathbf{X}^\\top (\\mathbf{y} - \\boldsymbol{\\pi}^{(t)}).
                        \\]
                        <p>
                            This is equivalent to <strong>iteratively reweighted least squares (IRLS)</strong>:
                            at each step, solve the weighted least-squares problem with working response
                        </p>
                        \\[
                            z_i^{(t)} = \\eta_i^{(t)} + \\frac{y_i - \\pi_i^{(t)}}{\\pi_i^{(t)}(1 - \\pi_i^{(t)})}
                        \\]
                        <p>
                            and weights \\(w_i^{(t)} = \\pi_i^{(t)}(1 - \\pi_i^{(t)})\\). Then
                            \\(\\boldsymbol{\\beta}^{(t+1)} = (\\mathbf{X}^\\top \\mathbf{W}^{(t)} \\mathbf{X})^{-1} \\mathbf{X}^\\top \\mathbf{W}^{(t)} \\mathbf{z}^{(t)}\\).
                        </p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 6.1 (Asymptotic Distribution of the MLE)</div>
                    <div class="env-body">
                        <p>
                            Under regularity conditions, the MLE \\(\\hat{\\boldsymbol{\\beta}}\\) is
                            consistent and asymptotically normal:
                        </p>
                        \\[
                            \\hat{\\boldsymbol{\\beta}} \\xrightarrow{d} \\mathcal{N}\\!\\left(\\boldsymbol{\\beta}, \\, (\\mathbf{X}^\\top \\mathbf{W} \\mathbf{X})^{-1}\\right).
                        \\]
                        <p>
                            The standard errors of \\(\\hat{\\beta}_j\\) are obtained as the square roots
                            of the diagonal elements of \\((\\mathbf{X}^\\top \\hat{\\mathbf{W}} \\mathbf{X})^{-1}\\).
                            Wald tests and confidence intervals for individual coefficients follow:
                            \\(z_j = \\hat{\\beta}_j / \\mathrm{SE}(\\hat{\\beta}_j) \\sim \\mathcal{N}(0,1)\\) under \\(H_0: \\beta_j = 0\\).
                        </p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 6.2 (IRLS Iteration)</div>
                    <div class="env-body">
                        <p>
                            Suppose we have \\(n = 4\\) observations: \\((x_1, y_1) = (1, 0)\\),
                            \\((x_2, y_2) = (2, 0)\\), \\((x_3, y_3) = (3, 1)\\), \\((x_4, y_4) = (4, 1)\\).
                            Starting with \\(\\beta_0^{(0)} = 0, \\beta_1^{(0)} = 0\\), we have
                            \\(\\pi_i^{(0)} = 0.5\\) for all \\(i\\), so \\(w_i^{(0)} = 0.25\\). The working
                            responses are \\(z_i^{(0)} = 0 + (y_i - 0.5)/0.25 = 4y_i - 2\\), giving
                            \\(\\mathbf{z}^{(0)} = (-2, -2, 2, 2)^\\top\\). The IRLS update yields the
                            first approximation. After a few iterations, the algorithm converges to
                            the MLE.
                        </p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 6.2 (Concavity and Uniqueness)</div>
                    <div class="env-body">
                        <p>
                            Because the log-likelihood is strictly concave when \\(\\mathbf{X}\\) has
                            full column rank and the data are not completely separated, the MLE is
                            unique when it exists. The IRLS algorithm converges to this unique maximum
                            regardless of the starting values. Complete or quasi-complete separation
                            (discussed in Section 6) causes the MLE to diverge to infinity.
                        </p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Write down the log-likelihood for a logistic regression model with a single predictor and \\(n = 3\\) observations: \\((x_1, y_1) = (0, 0)\\), \\((x_2, y_2) = (1, 1)\\), \\((x_3, y_3) = (2, 0)\\). Express it as a function of \\(\\beta_0\\) and \\(\\beta_1\\).',
                    hint: 'Substitute \\(\\eta_i = \\beta_0 + \\beta_1 x_i\\) into the log-likelihood formula \\(\\ell = \\sum [y_i \\eta_i - \\log(1 + e^{\\eta_i})]\\).',
                    solution: 'With \\(\\eta_1 = \\beta_0\\), \\(\\eta_2 = \\beta_0 + \\beta_1\\), \\(\\eta_3 = \\beta_0 + 2\\beta_1\\), we have \\(\\ell(\\beta_0, \\beta_1) = 0 \\cdot \\eta_1 - \\log(1 + e^{\\eta_1}) + 1 \\cdot \\eta_2 - \\log(1 + e^{\\eta_2}) + 0 \\cdot \\eta_3 - \\log(1 + e^{\\eta_3})\\). This simplifies to \\(\\ell = (\\beta_0 + \\beta_1) - \\log(1 + e^{\\beta_0}) - \\log(1 + e^{\\beta_0 + \\beta_1}) - \\log(1 + e^{\\beta_0 + 2\\beta_1})\\).'
                },
                {
                    question: 'Derive the score equation for the intercept \\(\\beta_0\\) in a logistic regression model with \\(n\\) observations. Show that it implies \\(\\sum_{i=1}^n y_i = \\sum_{i=1}^n \\hat{\\pi}_i\\) at the MLE.',
                    hint: 'In the design matrix, the column for \\(\\beta_0\\) is a vector of ones.',
                    solution: 'The score for \\(\\beta_0\\) is \\(\\partial \\ell / \\partial \\beta_0 = \\sum_{i=1}^n (y_i - \\pi_i) \\cdot 1 = \\sum_{i=1}^n (y_i - \\pi_i)\\). Setting this to zero: \\(\\sum_{i=1}^n y_i = \\sum_{i=1}^n \\hat{\\pi}_i\\). This means the total number of observed events equals the sum of the fitted probabilities. In other words, the model preserves the marginal proportion of successes. This is a consequence of the canonical link being used; the sufficient statistic \\(\\sum y_i\\) is matched by the model.'
                },
                {
                    question: 'Explain why the IRLS algorithm for logistic regression is equivalent to Newton-Raphson. What is the role of the weight matrix \\(\\mathbf{W}\\)?',
                    hint: 'Write the Newton-Raphson update and then reformulate it as a weighted least-squares problem.',
                    solution: 'The Newton-Raphson update is \\(\\boldsymbol{\\beta}^{(t+1)} = \\boldsymbol{\\beta}^{(t)} - [\\nabla^2 \\ell]^{-1} \\nabla \\ell = \\boldsymbol{\\beta}^{(t)} + (\\mathbf{X}^\\top \\mathbf{W}^{(t)} \\mathbf{X})^{-1} \\mathbf{X}^\\top(\\mathbf{y} - \\boldsymbol{\\pi}^{(t)})\\). Define the working response \\(\\mathbf{z}^{(t)} = \\boldsymbol{\\eta}^{(t)} + \\mathbf{W}^{(t)^{-1}}(\\mathbf{y} - \\boldsymbol{\\pi}^{(t)})\\). Then the update can be written as \\(\\boldsymbol{\\beta}^{(t+1)} = (\\mathbf{X}^\\top \\mathbf{W}^{(t)} \\mathbf{X})^{-1} \\mathbf{X}^\\top \\mathbf{W}^{(t)} \\mathbf{z}^{(t)}\\), which is the solution to a weighted least-squares problem with weights \\(\\mathbf{W}^{(t)}\\) and response \\(\\mathbf{z}^{(t)}\\). The weight matrix \\(\\mathbf{W} = \\mathrm{diag}(\\pi_i(1-\\pi_i))\\) accounts for the heteroscedastic variance of the Bernoulli observations. Observations with \\(\\pi_i\\) near 0.5 receive the highest weight (most informative), while those near 0 or 1 receive lower weight.'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Interpretation: Odds Ratios and Marginal Effects
        // ============================================================
        {
            id: 'ch06-sec03',
            title: 'Interpretation: Odds Ratios and Marginal Effects',
            content: `
                <h2>Interpretation: Odds Ratios and Marginal Effects</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Interpretation Challenge</div>
                    <div class="env-body">
                        <p>
                            In linear regression, \\(\\beta_j\\) directly measures the change in \\(E[Y]\\)
                            per unit change in \\(x_j\\). In logistic regression, \\(\\beta_j\\) measures
                            the change in the <em>log-odds</em>, which is less intuitive. We have two
                            main interpretive strategies: odds ratios (multiplicative effects on the
                            odds scale) and marginal effects (additive effects on the probability scale).
                            Both have advantages, and understanding when to use each is essential for
                            clear communication of results.
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 6.5 (Adjusted Odds Ratio)</div>
                    <div class="env-body">
                        <p>
                            In a model with multiple predictors, the <strong>adjusted odds ratio</strong>
                            for predictor \\(x_j\\) is \\(\\mathrm{OR}_j = e^{\\beta_j}\\), interpreted as
                            the multiplicative change in the odds of \\(Y = 1\\) per one-unit increase
                            in \\(x_j\\), <em>holding all other predictors constant</em>. A \\(100(1-\\alpha)\\%\\)
                            confidence interval for \\(\\mathrm{OR}_j\\) is
                        </p>
                        \\[
                            \\exp\\!\\left(\\hat{\\beta}_j \\pm z_{\\alpha/2} \\cdot \\mathrm{SE}(\\hat{\\beta}_j)\\right).
                        \\]
                        <p>
                            Note that the confidence interval is first computed on the log-odds scale
                            and then exponentiated, ensuring the interval is always positive.
                        </p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning: Odds Ratios vs. Risk Ratios</div>
                    <div class="env-body">
                        <p>
                            An odds ratio is not the same as a risk ratio (relative risk). When the
                            outcome is rare (\\(\\pi < 0.1\\)), \\(\\mathrm{OR} \\approx \\mathrm{RR}\\) because
                            \\(\\pi/(1-\\pi) \\approx \\pi\\). However, when the outcome is common,
                            the odds ratio substantially overestimates the relative risk. Saying
                            "smokers are 3 times as likely to develop condition X" when the odds ratio
                            is 3.0 is misleading if the baseline prevalence is high.
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 6.6 (Marginal Effect / Average Marginal Effect)</div>
                    <div class="env-body">
                        <p>
                            The <strong>marginal effect</strong> of a continuous predictor \\(x_j\\) on the
                            probability of \\(Y = 1\\) is
                        </p>
                        \\[
                            \\mathrm{ME}_j(\\mathbf{x}) = \\frac{\\partial \\pi}{\\partial x_j} = \\beta_j \\cdot \\pi(\\mathbf{x}) \\cdot (1 - \\pi(\\mathbf{x})).
                        \\]
                        <p>
                            Unlike the odds ratio, the marginal effect depends on the values of all
                            predictors through \\(\\pi(\\mathbf{x})\\). Common summary measures include:
                        </p>
                        <ul>
                            <li><strong>Marginal effect at the means (MEM)</strong>: evaluate at \\(\\mathbf{x} = \\bar{\\mathbf{x}}\\).</li>
                            <li><strong>Average marginal effect (AME)</strong>: \\(\\mathrm{AME}_j = \\frac{1}{n} \\sum_{i=1}^n \\beta_j \\hat{\\pi}_i(1 - \\hat{\\pi}_i)\\).</li>
                            <li><strong>Marginal effect at representative values (MER)</strong>: evaluate at clinically or scientifically meaningful predictor values.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 6.3 (Comparing Interpretation Strategies)</div>
                    <div class="env-body">
                        <p>
                            Consider \\(\\mathrm{logit}(\\pi) = -4.0 + 0.1 \\cdot \\text{age}\\). At age 40:
                        </p>
                        <ul>
                            <li>\\(\\eta = -4.0 + 0.1(40) = 0.0\\), so \\(\\pi = 0.5\\).</li>
                            <li>Marginal effect: \\(0.1 \\times 0.5 \\times 0.5 = 0.025\\). A one-year increase raises the probability by 2.5 percentage points.</li>
                            <li>Odds ratio: \\(e^{0.1} \\approx 1.105\\). A one-year increase raises the odds by 10.5%.</li>
                        </ul>
                        <p>
                            At age 20: \\(\\eta = -2.0\\), \\(\\pi \\approx 0.119\\).
                            Marginal effect: \\(0.1 \\times 0.119 \\times 0.881 \\approx 0.010\\), only 1.0 percentage points.
                            The odds ratio remains \\(e^{0.1} \\approx 1.105\\) regardless of age.
                            This illustrates that the odds ratio is constant across the predictor space, while
                            the marginal effect varies, being largest where \\(\\pi \\approx 0.5\\).
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 6.7 (Discrete Change for Categorical Predictors)</div>
                    <div class="env-body">
                        <p>
                            For a binary predictor \\(x_j \\in \\{0, 1\\}\\), the <strong>discrete change</strong>
                            in probability is
                        </p>
                        \\[
                            \\Delta \\pi_j = \\pi(x_j = 1) - \\pi(x_j = 0) = \\sigma(\\eta_{x_j=1}) - \\sigma(\\eta_{x_j=0}).
                        \\]
                        <p>
                            This is the natural probability-scale effect for categorical predictors
                            and, like the marginal effect for continuous predictors, depends on the
                            values of all other covariates.
                        </p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 6.3 (Reporting Conventions)</div>
                    <div class="env-body">
                        <p>
                            In epidemiology and clinical research, odds ratios are standard and appear
                            in forest plots with confidence intervals. In economics and political science,
                            average marginal effects are often preferred because they directly answer
                            "by how many percentage points does the probability change?" In either case,
                            it is important to report confidence intervals and to clarify which
                            interpretation is being used.
                        </p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch06-odds-ratio-forest',
                    title: 'Odds Ratio Forest Plot',
                    description: 'A forest plot showing estimated odds ratios with 95% confidence intervals for several predictors. The vertical dashed line at OR = 1 represents no effect.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560,
                            height: 400,
                            scale: 1,
                            originX: 0,
                            originY: 0
                        });

                        // Example predictors with log-odds coefficients and SEs
                        var predictors = [
                            { name: 'Age (10yr)', beta: 0.35, se: 0.10 },
                            { name: 'Male sex', beta: 0.60, se: 0.22 },
                            { name: 'Smoking', beta: 0.85, se: 0.18 },
                            { name: 'BMI (5 units)', beta: 0.28, se: 0.12 },
                            { name: 'Exercise', beta: -0.45, se: 0.20 },
                            { name: 'Diabetes', beta: 0.72, se: 0.25 },
                            { name: 'Statin use', beta: -0.55, se: 0.19 }
                        ];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var w = viz.width;
                            var h = viz.height;
                            var leftMargin = 130;
                            var rightMargin = 70;
                            var topMargin = 50;
                            var bottomMargin = 40;
                            var plotWidth = w - leftMargin - rightMargin;
                            var plotHeight = h - topMargin - bottomMargin;

                            var nPred = predictors.length;
                            var rowHeight = plotHeight / (nPred + 1);

                            // Log scale for OR: range from 0.2 to 5
                            var logMin = Math.log(0.2);
                            var logMax = Math.log(5.0);

                            function logToX(logOR) {
                                return leftMargin + (logOR - logMin) / (logMax - logMin) * plotWidth;
                            }

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'middle';
                            ctx.fillText('Odds Ratio Forest Plot (95% CI)', w / 2, 20);

                            // Background for plot area
                            ctx.fillStyle = '#0f0f2a';
                            ctx.fillRect(leftMargin, topMargin, plotWidth, plotHeight);

                            // Reference line at OR = 1 (log(1) = 0)
                            var refX = logToX(0);
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(refX, topMargin);
                            ctx.lineTo(refX, topMargin + plotHeight);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // X-axis ticks (OR scale)
                            var orTicks = [0.25, 0.5, 1.0, 2.0, 4.0];
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = 0; t < orTicks.length; t++) {
                                var tx = logToX(Math.log(orTicks[t]));
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(tx, topMargin);
                                ctx.lineTo(tx, topMargin + plotHeight);
                                ctx.stroke();
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(orTicks[t].toString(), tx, topMargin + plotHeight + 5);
                            }
                            ctx.fillText('Odds Ratio', w / 2, topMargin + plotHeight + 22);

                            // Draw each predictor row
                            for (var i = 0; i < nPred; i++) {
                                var pred = predictors[i];
                                var yCenter = topMargin + (i + 1) * rowHeight;
                                var or = Math.exp(pred.beta);
                                var orLow = Math.exp(pred.beta - 1.96 * pred.se);
                                var orHigh = Math.exp(pred.beta + 1.96 * pred.se);

                                // Predictor name
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.textAlign = 'right';
                                ctx.textBaseline = 'middle';
                                ctx.fillText(pred.name, leftMargin - 10, yCenter);

                                // OR value on right
                                ctx.textAlign = 'left';
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.fillText(or.toFixed(2), leftMargin + plotWidth + 8, yCenter);

                                // Confidence interval line
                                var xLow = logToX(Math.log(Math.max(orLow, 0.2)));
                                var xHigh = logToX(Math.log(Math.min(orHigh, 5.0)));
                                var xCenter = logToX(pred.beta);

                                var color = (or > 1) ? viz.colors.red : viz.colors.green;

                                ctx.strokeStyle = color;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(xLow, yCenter);
                                ctx.lineTo(xHigh, yCenter);
                                ctx.stroke();

                                // Caps
                                ctx.beginPath();
                                ctx.moveTo(xLow, yCenter - 5);
                                ctx.lineTo(xLow, yCenter + 5);
                                ctx.stroke();
                                ctx.beginPath();
                                ctx.moveTo(xHigh, yCenter - 5);
                                ctx.lineTo(xHigh, yCenter + 5);
                                ctx.stroke();

                                // Point estimate (diamond)
                                ctx.fillStyle = color;
                                ctx.beginPath();
                                ctx.moveTo(xCenter, yCenter - 6);
                                ctx.lineTo(xCenter + 5, yCenter);
                                ctx.lineTo(xCenter, yCenter + 6);
                                ctx.lineTo(xCenter - 5, yCenter);
                                ctx.closePath();
                                ctx.fill();
                            }

                            // Legend
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillRect(leftMargin + 5, topMargin + 5, 10, 10);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'middle';
                            ctx.fillText('OR > 1 (risk)', leftMargin + 20, topMargin + 10);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillRect(leftMargin + 120, topMargin + 5, 10, 10);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('OR < 1 (protective)', leftMargin + 135, topMargin + 10);
                        }

                        draw();

                        VizEngine.createButton(controls, 'Randomize Data', function() {
                            for (var i = 0; i < predictors.length; i++) {
                                predictors[i].beta = (Math.random() - 0.5) * 2;
                                predictors[i].se = 0.08 + Math.random() * 0.25;
                            }
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'In a logistic regression of disease status on smoking (binary, 0/1) and age (continuous), the estimated coefficients are \\(\\hat{\\beta}_{\\text{smoke}} = 0.95\\) with \\(\\mathrm{SE} = 0.30\\), and \\(\\hat{\\beta}_{\\text{age}} = 0.04\\) with \\(\\mathrm{SE} = 0.01\\). (a) Compute the odds ratio for smoking with a 95% CI. (b) Interpret the odds ratio for age in the context of a 10-year increase.',
                    hint: 'For the 10-year age effect, use \\(\\mathrm{OR}_{10} = e^{10 \\cdot 0.04}\\) and the corresponding SE is \\(10 \\times 0.01 = 0.10\\).',
                    solution: '(a) \\(\\mathrm{OR}_{\\text{smoke}} = e^{0.95} \\approx 2.59\\). The 95% CI for \\(\\beta_{\\text{smoke}}\\) is \\(0.95 \\pm 1.96 \\times 0.30 = (0.362, 1.538)\\). Exponentiating: \\((e^{0.362}, e^{1.538}) = (1.44, 4.66)\\). So smokers have 2.59 times the odds of disease, with 95% CI (1.44, 4.66). (b) For a 10-year increase: \\(\\mathrm{OR}_{10} = e^{10 \\times 0.04} = e^{0.4} \\approx 1.49\\). The 95% CI is \\(\\exp(0.4 \\pm 1.96 \\times 0.10) = \\exp(0.204, 0.596) = (1.23, 1.81)\\). Each additional 10 years increases the odds of disease by 49%, with 95% CI (23%, 81%).'
                },
                {
                    question: 'Consider \\(\\mathrm{logit}(\\pi) = -2.0 + 0.5x\\). Compute the marginal effect \\(\\partial \\pi / \\partial x\\) at \\(x = 2\\), \\(x = 4\\), and \\(x = 6\\). Verify that the maximum marginal effect occurs where \\(\\pi = 0.5\\).',
                    hint: 'The marginal effect is \\(\\beta_1 \\pi(1-\\pi)\\). Compute \\(\\pi\\) at each value of \\(x\\) first.',
                    solution: 'At \\(x = 2\\): \\(\\eta = -2 + 1 = -1\\), \\(\\pi = \\sigma(-1) \\approx 0.269\\). ME \\(= 0.5 \\times 0.269 \\times 0.731 \\approx 0.098\\). At \\(x = 4\\): \\(\\eta = -2 + 2 = 0\\), \\(\\pi = 0.5\\). ME \\(= 0.5 \\times 0.5 \\times 0.5 = 0.125\\). At \\(x = 6\\): \\(\\eta = -2 + 3 = 1\\), \\(\\pi = \\sigma(1) \\approx 0.731\\). ME \\(= 0.5 \\times 0.731 \\times 0.269 \\approx 0.098\\). The maximum marginal effect is at \\(x = 4\\) where \\(\\pi = 0.5\\), giving ME \\(= \\beta_1/4 = 0.125\\). This confirms that the sensitivity of the probability to changes in \\(x\\) is greatest at the inflection point of the sigmoid, and the maximum possible marginal effect for any logistic model is \\(|\\beta_j|/4\\).'
                },
                {
                    question: 'A researcher fits a logistic model and obtains \\(\\hat{\\beta}_1 = 1.2\\) for a binary treatment variable. She reports: "Treated patients are 3.3 times more likely to recover." Critique this statement. Under what conditions is the statement approximately correct?',
                    hint: 'Think about the distinction between odds ratio and risk ratio (relative risk).',
                    solution: 'The statement conflates the odds ratio with the risk ratio. The odds ratio is \\(e^{1.2} \\approx 3.32\\), meaning treated patients have 3.32 times the <em>odds</em> of recovery, not 3.32 times the probability. "More likely" suggests a probability comparison, which is the risk ratio \\(\\mathrm{RR} = \\pi_{\\text{treated}} / \\pi_{\\text{control}}\\). The risk ratio is always closer to 1 than the odds ratio when the outcome is not rare. The statement is approximately correct only when the outcome is rare (say \\(\\pi < 0.10\\)) in both groups, because then odds \\(\\approx\\) probability and \\(\\mathrm{OR} \\approx \\mathrm{RR}\\). If recovery is common (e.g., 60% in controls), the odds ratio of 3.32 would correspond to a much smaller risk ratio. The correct statement is: "Treated patients have 3.3 times the odds of recovery, adjusting for other covariates."'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Model Assessment: Deviance, Hosmer-Lemeshow, ROC
        // ============================================================
        {
            id: 'ch06-sec04',
            title: 'Model Assessment: Deviance, Hosmer-Lemeshow, ROC',
            content: `
                <h2>Model Assessment: Deviance, Hosmer-Lemeshow, ROC</h2>

                <div class="env-block intuition">
                    <div class="env-title">How Good Is Our Logistic Model?</div>
                    <div class="env-body">
                        <p>
                            Assessing the fit of a logistic regression model requires different tools
                            than those used for linear regression. The traditional \\(R^2\\) does not
                            apply directly. Instead, we use deviance-based measures, calibration
                            tests like Hosmer-Lemeshow, and discrimination measures like ROC curves.
                            These tools answer different questions: does the model fit well overall?
                            Are predicted probabilities well-calibrated? How well does the model
                            discriminate between positive and negative cases?
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 6.8 (Deviance for Logistic Regression)</div>
                    <div class="env-body">
                        <p>
                            The <strong>deviance</strong> of a fitted logistic model is
                        </p>
                        \\[
                            D = -2\\ell(\\hat{\\boldsymbol{\\beta}}) = -2 \\sum_{i=1}^n \\left[ y_i \\log \\hat{\\pi}_i + (1-y_i) \\log(1 - \\hat{\\pi}_i) \\right].
                        \\]
                        <p>
                            For individual binary observations (not grouped data), the saturated model
                            has \\(\\ell_{\\text{sat}} = 0\\), so \\(D = -2(\\ell_{\\text{fitted}} - \\ell_{\\text{sat}}) = -2\\ell_{\\text{fitted}}\\).
                            The <strong>null deviance</strong> \\(D_0\\) corresponds to the intercept-only model.
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 6.9 (Likelihood Ratio Test)</div>
                    <div class="env-body">
                        <p>
                            To test whether a set of predictors improves the model, compare the deviances
                            of the reduced (\\(D_0\\)) and full (\\(D_1\\)) models:
                        </p>
                        \\[
                            G^2 = D_0 - D_1 = -2(\\ell_0 - \\ell_1) \\sim \\chi^2_{p_1 - p_0}
                        \\]
                        <p>
                            under \\(H_0\\), where \\(p_1 - p_0\\) is the number of additional parameters.
                            This is the most powerful test for nested model comparison in the GLM framework.
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 6.10 (Pseudo-R-Squared Measures)</div>
                    <div class="env-body">
                        <p>
                            Several pseudo-\\(R^2\\) measures have been proposed for logistic regression:
                        </p>
                        <ul>
                            <li><strong>McFadden's \\(R^2\\)</strong>: \\(R^2_{\\text{McF}} = 1 - \\ell_1 / \\ell_0\\). Analogous to the proportional reduction in the "badness of fit."</li>
                            <li><strong>Nagelkerke's \\(R^2\\)</strong>: a rescaled version of Cox-Snell's \\(R^2\\) that attains a maximum of 1.</li>
                            <li><strong>Tjur's \\(R^2\\)</strong> (coefficient of discrimination): the difference in means of predicted probabilities between the \\(y=1\\) and \\(y=0\\) groups.</li>
                        </ul>
                        <p>
                            None of these have the same interpretation as the linear model \\(R^2\\). They
                            are useful for comparing models fit to the same data, not for absolute
                            statements about model quality.
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 6.11 (Hosmer-Lemeshow Test)</div>
                    <div class="env-body">
                        <p>
                            The <strong>Hosmer-Lemeshow test</strong> assesses calibration by partitioning
                            observations into \\(G\\) groups (typically \\(G = 10\\)) based on the ordered
                            fitted probabilities. Within each group \\(g\\), compare the observed and
                            expected numbers of events:
                        </p>
                        \\[
                            \\hat{C} = \\sum_{g=1}^{G} \\frac{(O_g - E_g)^2}{E_g (1 - \\bar{\\pi}_g)}
                        \\]
                        <p>
                            where \\(O_g = \\sum_{i \\in g} y_i\\) and \\(E_g = \\sum_{i \\in g} \\hat{\\pi}_i\\).
                            Under \\(H_0\\) (the model is correctly specified), \\(\\hat{C} \\sim \\chi^2_{G-2}\\)
                            approximately. A large \\(\\hat{C}\\) (small \\(p\\)-value) indicates poor calibration.
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 6.12 (ROC Curve and AUC)</div>
                    <div class="env-body">
                        <p>
                            The <strong>Receiver Operating Characteristic (ROC) curve</strong> plots the
                            true positive rate (sensitivity) against the false positive rate (1 - specificity)
                            as the classification threshold varies from 0 to 1.
                        </p>
                        <ul>
                            <li><strong>Sensitivity</strong> (true positive rate): \\(\\mathrm{TPR}(c) = \\Pr(\\hat{\\pi} > c \\mid Y = 1)\\).</li>
                            <li><strong>Specificity</strong> (true negative rate): \\(\\mathrm{TNR}(c) = \\Pr(\\hat{\\pi} \\le c \\mid Y = 0)\\).</li>
                            <li><strong>FPR</strong>: \\(1 - \\mathrm{TNR}(c) = \\Pr(\\hat{\\pi} > c \\mid Y = 0)\\).</li>
                        </ul>
                        <p>
                            The <strong>Area Under the ROC Curve (AUC)</strong> measures overall
                            discriminative ability:
                        </p>
                        \\[
                            \\mathrm{AUC} = \\Pr(\\hat{\\pi}_{Y=1} > \\hat{\\pi}_{Y=0})
                        \\]
                        <p>
                            for a randomly chosen positive-negative pair. AUC = 0.5 indicates no discrimination
                            (random guessing); AUC = 1.0 indicates perfect discrimination. Common benchmarks:
                            0.7-0.8 acceptable, 0.8-0.9 excellent, > 0.9 outstanding.
                        </p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 6.4 (Calibration vs. Discrimination)</div>
                    <div class="env-body">
                        <p>
                            A model can have excellent discrimination (high AUC) but poor calibration
                            (predicted probabilities systematically too high or too low), or vice versa.
                            Calibration measures whether predicted probabilities match observed proportions;
                            discrimination measures whether the model can rank-order individuals by risk.
                            Both are important: for clinical decision-making, calibration is often more
                            critical than discrimination.
                        </p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch06-roc-curve',
                    title: 'Interactive ROC Curve with Threshold Slider',
                    description: 'Adjust the classification threshold to see how sensitivity and specificity change. The ROC curve traces the trade-off between true positive rate and false positive rate.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560,
                            height: 440,
                            scale: 1,
                            originX: 0,
                            originY: 0
                        });

                        // Generate simulated data
                        var n0 = 80;
                        var n1 = 60;
                        var scores0 = [];
                        var scores1 = [];
                        var seed = 42;
                        function seededRand() {
                            seed = (seed * 1103515245 + 12345) & 0x7fffffff;
                            return seed / 0x7fffffff;
                        }
                        // Simple normal-ish via sum of uniforms
                        function seededNormal(mu, sigma) {
                            var sum = 0;
                            for (var k = 0; k < 12; k++) sum += seededRand();
                            return mu + sigma * (sum - 6);
                        }
                        for (var i = 0; i < n0; i++) {
                            var s = 1 / (1 + Math.exp(-(seededNormal(-0.8, 1.0))));
                            scores0.push(s);
                        }
                        for (var i = 0; i < n1; i++) {
                            var s = 1 / (1 + Math.exp(-(seededNormal(0.8, 1.0))));
                            scores1.push(s);
                        }

                        // Compute ROC curve
                        function computeROC() {
                            var thresholds = [];
                            for (var t = 0; t <= 1.001; t += 0.005) thresholds.push(t);
                            var rocPoints = [];
                            for (var ti = 0; ti < thresholds.length; ti++) {
                                var c = thresholds[ti];
                                var tp = 0, fn = 0, fp = 0, tn = 0;
                                for (var i = 0; i < scores1.length; i++) {
                                    if (scores1[i] > c) tp++; else fn++;
                                }
                                for (var i = 0; i < scores0.length; i++) {
                                    if (scores0[i] > c) fp++; else tn++;
                                }
                                var tpr = tp / (tp + fn || 1);
                                var fpr = fp / (fp + tn || 1);
                                rocPoints.push({ c: c, fpr: fpr, tpr: tpr, tp: tp, fn: fn, fp: fp, tn: tn });
                            }
                            return rocPoints;
                        }

                        var rocPoints = computeROC();

                        // Compute AUC via trapezoidal rule
                        function computeAUC(roc) {
                            var auc = 0;
                            for (var i = 1; i < roc.length; i++) {
                                var dx = Math.abs(roc[i].fpr - roc[i-1].fpr);
                                var avgY = (roc[i].tpr + roc[i-1].tpr) / 2;
                                auc += dx * avgY;
                            }
                            return auc;
                        }

                        var auc = computeAUC(rocPoints);
                        var threshold = 0.5;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var w = viz.width;
                            var h = viz.height;
                            var margin = { left: 60, right: 30, top: 45, bottom: 55 };
                            var pw = w - margin.left - margin.right;
                            var ph = h - margin.top - margin.bottom;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('ROC Curve', w / 2, 18);

                            // Plot background
                            ctx.fillStyle = '#0f0f2a';
                            ctx.fillRect(margin.left, margin.top, pw, ph);

                            function toPlotX(fpr) { return margin.left + fpr * pw; }
                            function toPlotY(tpr) { return margin.top + (1 - tpr) * ph; }

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var g = 0; g <= 1.0; g += 0.2) {
                                var gx = toPlotX(g);
                                ctx.beginPath(); ctx.moveTo(gx, margin.top); ctx.lineTo(gx, margin.top + ph); ctx.stroke();
                                var gy = toPlotY(g);
                                ctx.beginPath(); ctx.moveTo(margin.left, gy); ctx.lineTo(margin.left + pw, gy); ctx.stroke();
                            }

                            // Axes labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var g = 0; g <= 1.0; g += 0.2) {
                                ctx.fillText(g.toFixed(1), toPlotX(g), margin.top + ph + 5);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var g = 0; g <= 1.0; g += 0.2) {
                                ctx.fillText(g.toFixed(1), margin.left - 5, toPlotY(g));
                            }

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('False Positive Rate (1 - Specificity)', w / 2, margin.top + ph + 22);

                            ctx.save();
                            ctx.translate(15, margin.top + ph / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'middle';
                            ctx.fillText('True Positive Rate (Sensitivity)', 0, 0);
                            ctx.restore();

                            // Diagonal reference line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            ctx.moveTo(toPlotX(0), toPlotY(0));
                            ctx.lineTo(toPlotX(1), toPlotY(1));
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Shade AUC area
                            ctx.fillStyle = viz.colors.blue + '25';
                            ctx.beginPath();
                            ctx.moveTo(toPlotX(rocPoints[0].fpr), toPlotY(0));
                            for (var i = 0; i < rocPoints.length; i++) {
                                ctx.lineTo(toPlotX(rocPoints[i].fpr), toPlotY(rocPoints[i].tpr));
                            }
                            ctx.lineTo(toPlotX(rocPoints[rocPoints.length - 1].fpr), toPlotY(0));
                            ctx.closePath();
                            ctx.fill();

                            // ROC curve
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i < rocPoints.length; i++) {
                                var px = toPlotX(rocPoints[i].fpr);
                                var py = toPlotY(rocPoints[i].tpr);
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Find current threshold point
                            var closestIdx = 0;
                            var minDist = Infinity;
                            for (var i = 0; i < rocPoints.length; i++) {
                                var d = Math.abs(rocPoints[i].c - threshold);
                                if (d < minDist) { minDist = d; closestIdx = i; }
                            }
                            var pt = rocPoints[closestIdx];

                            // Threshold point
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.arc(toPlotX(pt.fpr), toPlotY(pt.tpr), 7, 0, Math.PI * 2);
                            ctx.fill();

                            // Dotted lines from threshold point to axes
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            ctx.moveTo(toPlotX(pt.fpr), toPlotY(pt.tpr));
                            ctx.lineTo(toPlotX(pt.fpr), margin.top + ph);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(toPlotX(pt.fpr), toPlotY(pt.tpr));
                            ctx.lineTo(margin.left, toPlotY(pt.tpr));
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Info panel
                            var infoX = margin.left + pw - 5;
                            var infoY = margin.top + ph - 10;
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'bottom';
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('AUC = ' + auc.toFixed(3), infoX, infoY - 80);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Threshold = ' + threshold.toFixed(2), infoX, infoY - 60);
                            ctx.fillText('Sensitivity = ' + pt.tpr.toFixed(3), infoX, infoY - 44);
                            ctx.fillText('Specificity = ' + (1 - pt.fpr).toFixed(3), infoX, infoY - 28);
                            ctx.fillText('TP=' + pt.tp + '  FN=' + pt.fn + '  FP=' + pt.fp + '  TN=' + pt.tn, infoX, infoY - 10);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Threshold', 0, 1, threshold, 0.01, function(v) {
                            threshold = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Regenerate Data', function() {
                            seed = Math.floor(Math.random() * 100000);
                            scores0 = [];
                            scores1 = [];
                            for (var i = 0; i < n0; i++) {
                                var s = 1 / (1 + Math.exp(-(seededNormal(-0.8, 1.0))));
                                scores0.push(s);
                            }
                            for (var i = 0; i < n1; i++) {
                                var s = 1 / (1 + Math.exp(-(seededNormal(0.8, 1.0))));
                                scores1.push(s);
                            }
                            rocPoints = computeROC();
                            auc = computeAUC(rocPoints);
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A logistic model with 3 predictors (plus intercept) has log-likelihood \\(\\ell_1 = -85.3\\). The intercept-only model has \\(\\ell_0 = -110.5\\). (a) Compute the deviance of each model. (b) Perform the likelihood ratio test for the overall significance of the 3 predictors. (c) Compute McFadden\'s pseudo-\\(R^2\\).',
                    hint: 'Deviance = \\(-2\\ell\\). The LR statistic is \\(G^2 = D_0 - D_1\\) with df = number of added parameters.',
                    solution: '(a) \\(D_1 = -2(-85.3) = 170.6\\) and \\(D_0 = -2(-110.5) = 221.0\\). (b) \\(G^2 = D_0 - D_1 = 221.0 - 170.6 = 50.4\\). Under \\(H_0\\), \\(G^2 \\sim \\chi^2_3\\). The critical value at \\(\\alpha = 0.05\\) is 7.81. Since \\(50.4 \\gg 7.81\\), we reject \\(H_0\\) and conclude that the three predictors collectively improve the model significantly (\\(p < 0.0001\\)). (c) McFadden\'s \\(R^2 = 1 - \\ell_1/\\ell_0 = 1 - (-85.3)/(-110.5) = 1 - 0.772 = 0.228\\). This indicates a moderate improvement over the null model.'
                },
                {
                    question: 'Explain the difference between calibration and discrimination in the context of logistic regression. A model has AUC = 0.92 but the Hosmer-Lemeshow test gives \\(p = 0.003\\). What does this suggest, and what remedial steps might you consider?',
                    hint: 'Think about what each measure assesses. Consider recalibration techniques.',
                    solution: 'Discrimination measures how well the model separates positive from negative cases (ranking ability); an AUC of 0.92 indicates outstanding discrimination. Calibration measures whether predicted probabilities match observed proportions; the significant Hosmer-Lemeshow test (\\(p = 0.003\\)) indicates that the predicted probabilities are poorly calibrated despite excellent ranking. This can happen when the model systematically overestimates or underestimates probabilities, or when certain risk groups are miscalibrated. Remedial steps include: (1) Recalibration via Platt scaling (fitting a logistic regression of observed outcomes on predicted log-odds); (2) Adding nonlinear terms or interactions to capture the miscalibrated regions; (3) Using calibration plots (observed vs. predicted probability) to diagnose the pattern of miscalibration; (4) External validation on a hold-out dataset to check whether the issue is overfitting.'
                },
                {
                    question: 'Define the sensitivity, specificity, positive predictive value (PPV), and negative predictive value (NPV) at a given threshold \\(c\\). If a model has sensitivity = 0.80 and specificity = 0.90 at threshold \\(c = 0.3\\), and the prevalence is \\(\\Pr(Y=1) = 0.05\\), compute the PPV and NPV.',
                    hint: 'Use Bayes\' theorem: \\(\\mathrm{PPV} = \\mathrm{Se} \\cdot \\pi / [\\mathrm{Se} \\cdot \\pi + (1 - \\mathrm{Sp})(1 - \\pi)]\\).',
                    solution: 'Definitions: Sensitivity (Se) = \\(\\Pr(\\hat{Y}=1 \\mid Y=1) = \\mathrm{TP}/(\\mathrm{TP}+\\mathrm{FN})\\). Specificity (Sp) = \\(\\Pr(\\hat{Y}=0 \\mid Y=0) = \\mathrm{TN}/(\\mathrm{TN}+\\mathrm{FP})\\). PPV = \\(\\Pr(Y=1 \\mid \\hat{Y}=1)\\). NPV = \\(\\Pr(Y=0 \\mid \\hat{Y}=0)\\). With Se = 0.80, Sp = 0.90, and \\(\\pi = 0.05\\): PPV = \\(\\frac{0.80 \\times 0.05}{0.80 \\times 0.05 + 0.10 \\times 0.95} = \\frac{0.04}{0.04 + 0.095} = \\frac{0.04}{0.135} \\approx 0.296\\). NPV = \\(\\frac{0.90 \\times 0.95}{0.90 \\times 0.95 + 0.20 \\times 0.05} = \\frac{0.855}{0.855 + 0.01} = \\frac{0.855}{0.865} \\approx 0.988\\). Despite high sensitivity and specificity, the PPV is only 29.6% because the prevalence is low. Most "positive" predictions are false positives. This illustrates why prevalence critically affects predictive values.'
                }
            ]
        },

        // ============================================================
        // SECTION 5: Multinomial Logistic Regression
        // ============================================================
        {
            id: 'ch06-sec05',
            title: 'Multinomial Logistic Regression',
            content: `
                <h2>Multinomial Logistic Regression</h2>

                <div class="env-block intuition">
                    <div class="env-title">Beyond Two Categories</div>
                    <div class="env-body">
                        <p>
                            When the response has more than two unordered categories (e.g., choice of
                            transportation mode: car, bus, train, bicycle), binary logistic regression
                            is insufficient. Multinomial logistic regression generalizes the binary
                            model by simultaneously modeling the log-odds of each category relative
                            to a reference category. This is also the foundation of discrete choice
                            models in economics (McFadden's conditional logit).
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 6.13 (Multinomial Logistic Model)</div>
                    <div class="env-body">
                        <p>
                            Let \\(Y_i \\in \\{1, 2, \\ldots, J\\}\\) be a categorical response with \\(J\\) levels.
                            Choose a reference category (say \\(J\\)). The <strong>multinomial logistic
                            model</strong> specifies, for \\(j = 1, \\ldots, J-1\\):
                        </p>
                        \\[
                            \\log \\frac{\\Pr(Y_i = j \\mid \\mathbf{x}_i)}{\\Pr(Y_i = J \\mid \\mathbf{x}_i)} = \\mathbf{x}_i^\\top \\boldsymbol{\\beta}_j,
                        \\]
                        <p>
                            where each category \\(j\\) has its own coefficient vector \\(\\boldsymbol{\\beta}_j\\).
                            The probabilities are
                        </p>
                        \\[
                            \\Pr(Y_i = j \\mid \\mathbf{x}_i) = \\frac{\\exp(\\mathbf{x}_i^\\top \\boldsymbol{\\beta}_j)}{1 + \\sum_{k=1}^{J-1} \\exp(\\mathbf{x}_i^\\top \\boldsymbol{\\beta}_k)}, \\quad j = 1, \\ldots, J-1,
                        \\]
                        \\[
                            \\Pr(Y_i = J \\mid \\mathbf{x}_i) = \\frac{1}{1 + \\sum_{k=1}^{J-1} \\exp(\\mathbf{x}_i^\\top \\boldsymbol{\\beta}_k)}.
                        \\]
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 6.5 (Number of Parameters)</div>
                    <div class="env-body">
                        <p>
                            With \\(J\\) categories and \\(p\\) predictors (including intercept), the
                            multinomial logistic model has \\((J-1) \\times p\\) parameters. For example,
                            with 4 categories and 5 predictors, we estimate \\(3 \\times 5 = 15\\)
                            parameters. The choice of reference category does not affect the fitted
                            probabilities, only the interpretation of individual coefficients.
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 6.14 (Multinomial Log-Likelihood)</div>
                    <div class="env-body">
                        <p>
                            The log-likelihood for the multinomial logistic model is
                        </p>
                        \\[
                            \\ell(\\boldsymbol{\\beta}_1, \\ldots, \\boldsymbol{\\beta}_{J-1}) = \\sum_{i=1}^{n} \\sum_{j=1}^{J} \\mathbb{1}(y_i = j) \\log \\pi_{ij},
                        \\]
                        <p>
                            where \\(\\pi_{ij} = \\Pr(Y_i = j \\mid \\mathbf{x}_i)\\). This is maximized
                            numerically using Newton-Raphson or quasi-Newton methods. The log-likelihood
                            is globally concave, ensuring a unique MLE when it exists.
                        </p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Proposition 6.4 (Independence of Irrelevant Alternatives)</div>
                    <div class="env-body">
                        <p>
                            The multinomial logistic model satisfies the <strong>IIA property</strong>:
                            the ratio of probabilities for any two categories \\(j\\) and \\(k\\) depends
                            only on the coefficients for those categories and not on the existence
                            or characteristics of other alternatives:
                        </p>
                        \\[
                            \\frac{\\Pr(Y = j \\mid \\mathbf{x})}{\\Pr(Y = k \\mid \\mathbf{x})} = \\exp\\left(\\mathbf{x}^\\top (\\boldsymbol{\\beta}_j - \\boldsymbol{\\beta}_k)\\right).
                        \\]
                        <p>
                            While mathematically convenient, the IIA assumption can be unrealistic.
                            The classic "red bus/blue bus" example shows that IIA may lead to
                            implausible substitution patterns. Alternatives include the nested logit
                            and mixed logit models.
                        </p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 6.4 (Transportation Mode Choice)</div>
                    <div class="env-body">
                        <p>
                            A survey asks commuters to choose among car (reference), bus, and train.
                            With covariates income \\((x_1)\\) and distance \\((x_2)\\), suppose the model gives:
                        </p>
                        <ul>
                            <li>Bus vs. Car: \\(\\log(\\pi_{\\text{bus}}/\\pi_{\\text{car}}) = 1.5 - 0.8 x_1 + 0.3 x_2\\)</li>
                            <li>Train vs. Car: \\(\\log(\\pi_{\\text{train}}/\\pi_{\\text{car}}) = 0.8 - 0.5 x_1 + 0.6 x_2\\)</li>
                        </ul>
                        <p>
                            For a commuter with income \\(x_1 = 2\\) and distance \\(x_2 = 3\\):
                            the log-odds of bus vs. car is \\(1.5 - 1.6 + 0.9 = 0.8\\), so the odds are
                            \\(e^{0.8} \\approx 2.23\\). The log-odds of train vs. car is
                            \\(0.8 - 1.0 + 1.8 = 1.6\\), so the odds are \\(e^{1.6} \\approx 4.95\\).
                            The probabilities are: car = \\(1/(1 + 2.23 + 4.95) = 0.122\\),
                            bus = \\(2.23/8.18 = 0.273\\), train = \\(4.95/8.18 = 0.605\\).
                        </p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 6.6 (Ordinal Logistic Regression)</div>
                    <div class="env-body">
                        <p>
                            When the categories have a natural ordering (e.g., pain severity: none, mild,
                            moderate, severe), the <strong>proportional odds model</strong>
                            (cumulative logit model) is more appropriate. It models \\(\\log[\\Pr(Y \\le j) / \\Pr(Y > j)] = \\alpha_j - \\mathbf{x}^\\top \\boldsymbol{\\beta}\\),
                            where the \\(\\alpha_j\\) are category-specific intercepts but
                            \\(\\boldsymbol{\\beta}\\) is shared across all cumulative logits. The proportional
                            odds assumption states that each predictor has the same effect regardless of
                            the cut-point, which should be tested.
                        </p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'In a multinomial logistic model with \\(J = 3\\) categories (A, B, C with C as reference) and \\(p = 2\\) predictors (plus intercept), how many parameters are estimated? Write the expressions for \\(\\Pr(Y = A \\mid x_1, x_2)\\), \\(\\Pr(Y = B \\mid x_1, x_2)\\), and \\(\\Pr(Y = C \\mid x_1, x_2)\\).',
                    hint: 'Each non-reference category has its own set of \\(p+1\\) coefficients (intercept + \\(p\\) slopes).',
                    solution: 'With \\(J - 1 = 2\\) non-reference categories and \\(p + 1 = 3\\) parameters each (intercept, \\(\\beta_1\\), \\(\\beta_2\\)), we estimate \\(2 \\times 3 = 6\\) parameters. Let \\(\\eta_A = \\alpha_A + \\beta_{A1} x_1 + \\beta_{A2} x_2\\) and \\(\\eta_B = \\alpha_B + \\beta_{B1} x_1 + \\beta_{B2} x_2\\). Then: \\(\\Pr(Y = A) = e^{\\eta_A} / (1 + e^{\\eta_A} + e^{\\eta_B})\\), \\(\\Pr(Y = B) = e^{\\eta_B} / (1 + e^{\\eta_A} + e^{\\eta_B})\\), and \\(\\Pr(Y = C) = 1 / (1 + e^{\\eta_A} + e^{\\eta_B})\\). These three probabilities sum to 1 by construction.'
                },
                {
                    question: 'Explain the Independence of Irrelevant Alternatives (IIA) property and why it can be problematic. Illustrate with the red bus/blue bus example.',
                    hint: 'Consider what happens to the probability ratios when a new option is added.',
                    solution: 'The IIA property states that the ratio \\(\\Pr(Y=j)/\\Pr(Y=k)\\) is independent of the other available alternatives. In the red bus/blue bus example, suppose initially a commuter has equal probability of choosing car (1/2) and red bus (1/2). Now introduce a blue bus that is identical to the red bus except in color. Under IIA, the car/red-bus ratio must remain 1:1. If the blue bus has the same characteristics, the model predicts car = 1/3, red bus = 1/3, blue bus = 1/3. This is implausible because the blue bus should steal primarily from the red bus (they are close substitutes). A more realistic outcome would be car = 1/2, red bus = 1/4, blue bus = 1/4. The IIA violation occurs because the multinomial logit cannot capture correlations between similar alternatives. Nested logit or mixed logit models relax IIA by allowing correlated utilities within nests or across alternatives.'
                }
            ]
        },

        // ============================================================
        // SECTION 6: Separation and Penalized Likelihood
        // ============================================================
        {
            id: 'ch06-sec06',
            title: 'Separation and Penalized Likelihood',
            content: `
                <h2>Separation and Penalized Likelihood</h2>

                <div class="env-block intuition">
                    <div class="env-title">When the MLE Does Not Exist</div>
                    <div class="env-body">
                        <p>
                            One of the most insidious problems in logistic regression is
                            <em>separation</em>: when the predictors can perfectly classify the
                            outcomes, the MLE does not exist because the coefficients diverge to
                            infinity. This is not merely a theoretical curiosity; it occurs frequently
                            in practice with small samples, rare outcomes, or many predictors. Software
                            may report absurdly large coefficients with even larger standard errors,
                            or may fail to converge without a clear warning.
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 6.15 (Complete and Quasi-Complete Separation)</div>
                    <div class="env-body">
                        <p>
                            <strong>Complete separation</strong> occurs when there exists a vector
                            \\(\\boldsymbol{\\alpha}\\) such that \\(\\mathbf{x}_i^\\top \\boldsymbol{\\alpha} > 0\\)
                            whenever \\(y_i = 1\\) and \\(\\mathbf{x}_i^\\top \\boldsymbol{\\alpha} < 0\\)
                            whenever \\(y_i = 0\\). In this case, the log-likelihood can be made
                            arbitrarily close to 0 by taking \\(\\|\\boldsymbol{\\beta}\\| \\to \\infty\\)
                            in the direction of \\(\\boldsymbol{\\alpha}\\), so the MLE does not exist.
                        </p>
                        <p>
                            <strong>Quasi-complete separation</strong> occurs when
                            \\(\\mathbf{x}_i^\\top \\boldsymbol{\\alpha} \\ge 0\\) for all \\(y_i = 1\\) and
                            \\(\\mathbf{x}_i^\\top \\boldsymbol{\\alpha} \\le 0\\) for all \\(y_i = 0\\), with
                            equality holding for at least one observation. Some but not all coefficients
                            diverge.
                        </p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 6.5 (Separation in Practice)</div>
                    <div class="env-body">
                        <p>
                            Consider a study of a rare adverse drug reaction with \\(n = 50\\) patients.
                            Suppose all 5 patients who experienced the reaction were female. Then the
                            predictor "sex = female" perfectly predicts the outcome among event cases,
                            creating quasi-complete separation. The coefficient for sex diverges to
                            \\(+\\infty\\), and the estimated odds ratio is infinite. The standard error
                            also diverges, making Wald-based inference unreliable. The likelihood
                            ratio test remains valid in this case, but the coefficient estimate
                            itself is meaningless.
                        </p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 6.2 (Albert and Anderson, 1984)</div>
                    <div class="env-body">
                        <p>
                            The MLE for a logistic regression model exists and is unique if and only if
                            there is <em>overlap</em>: neither complete nor quasi-complete separation
                            holds. Formally, the MLE exists iff the convex hulls of the covariate
                            vectors for \\(y = 0\\) and \\(y = 1\\) overlap in \\(\\mathbb{R}^p\\).
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 6.16 (Firth's Penalized Likelihood)</div>
                    <div class="env-body">
                        <p>
                            <strong>Firth's method</strong> (1993) addresses separation by maximizing a
                            penalized log-likelihood:
                        </p>
                        \\[
                            \\ell^*(\\boldsymbol{\\beta}) = \\ell(\\boldsymbol{\\beta}) + \\frac{1}{2} \\log \\det \\mathcal{I}(\\boldsymbol{\\beta}),
                        \\]
                        <p>
                            where \\(\\mathcal{I}(\\boldsymbol{\\beta}) = \\mathbf{X}^\\top \\mathbf{W} \\mathbf{X}\\) is the Fisher
                            information matrix. The penalty \\(\\frac{1}{2} \\log \\det \\mathcal{I}\\) is
                            equivalent to using Jeffreys' invariant prior in a Bayesian framework.
                            Firth's method has several desirable properties:
                        </p>
                        <ul>
                            <li>The penalized MLE always exists and is finite, even under complete separation.</li>
                            <li>It reduces the \\(O(n^{-1})\\) bias of the MLE; the Firth estimate has bias of order \\(O(n^{-2})\\).</li>
                            <li>It is invariant under reparameterization of the model.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 6.17 (Modified Score Equations for Firth's Method)</div>
                    <div class="env-body">
                        <p>
                            The modified score equations are
                        </p>
                        \\[
                            \\mathbf{X}^\\top (\\mathbf{y} - \\boldsymbol{\\pi} + \\mathbf{h}) = \\mathbf{0},
                        \\]
                        <p>
                            where \\(\\mathbf{h} = (h_1, \\ldots, h_n)^\\top\\) with
                            \\(h_i = \\hat{h}_{ii}(0.5 - \\hat{\\pi}_i)\\) and \\(\\hat{h}_{ii}\\) are the
                            diagonal elements of the hat matrix
                            \\(\\mathbf{H} = \\mathbf{W}^{1/2} \\mathbf{X} (\\mathbf{X}^\\top \\mathbf{W} \\mathbf{X})^{-1} \\mathbf{X}^\\top \\mathbf{W}^{1/2}\\).
                            This is equivalent to running a standard logistic regression on modified
                            responses \\(y_i^* = y_i + h_i\\), which shifts fitted probabilities away
                            from 0 and 1.
                        </p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 6.7 (Practical Recommendations)</div>
                    <div class="env-body">
                        <p>
                            When encountering separation or small-sample problems:
                        </p>
                        <ul>
                            <li><strong>Detection</strong>: Watch for warnings about non-convergence, extremely large coefficients (\\(|\\hat{\\beta}| > 10\\)), or very large standard errors. Check using dedicated algorithms (e.g., the <code>detectseparation</code> R package).</li>
                            <li><strong>Firth's method</strong>: Available in R via <code>brglm2</code> or <code>logistf</code>, and in Stata via <code>firthlogit</code>. This is the recommended default for small samples.</li>
                            <li><strong>Exact logistic regression</strong>: Provides exact conditional inference using the permutation distribution of the sufficient statistics. Computationally expensive for large models.</li>
                            <li><strong>Bayesian approaches</strong>: Weakly informative priors (e.g., Cauchy or Student-t priors on coefficients) provide regularization similar to Firth's method.</li>
                            <li><strong>Rule of thumb</strong>: Logistic regression requires roughly 10-20 events per predictor (EPP) for reliable MLE estimation. Below this threshold, penalization is advisable.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning: Wald Tests Under Separation</div>
                    <div class="env-body">
                        <p>
                            Under separation, Wald-based inference (standard errors, \\(z\\)-tests,
                            confidence intervals from the information matrix) is unreliable because
                            the asymptotic normal approximation breaks down when coefficients are
                            on the boundary of the parameter space. The likelihood ratio test is
                            more robust, but even it can be anticonservative. Profile likelihood
                            confidence intervals or Firth-based inference should be used instead.
                        </p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Consider the following data: \\((x_1, y_1) = (1, 0)\\), \\((x_2, y_2) = (2, 0)\\), \\((x_3, y_3) = (3, 0)\\), \\((x_4, y_4) = (4, 1)\\), \\((x_5, y_5) = (5, 1)\\), \\((x_6, y_6) = (6, 1)\\). Does complete separation occur? What happens to the MLE?',
                    hint: 'Check whether there exists a threshold value of \\(x\\) that perfectly separates \\(y = 0\\) from \\(y = 1\\).',
                    solution: 'Yes, complete separation occurs. All observations with \\(y = 0\\) have \\(x \\le 3\\) and all with \\(y = 1\\) have \\(x \\ge 4\\). Any threshold \\(c \\in (3, 4)\\) perfectly classifies the data. The separating hyperplane is defined by \\(\\alpha_0 + \\alpha_1 x = 0\\) with \\(\\alpha_1 > 0\\), e.g., \\(x = 3.5\\). As the IRLS algorithm iterates, the slope \\(\\hat{\\beta}_1\\) will grow without bound (\\(\\hat{\\beta}_1 \\to +\\infty\\)), trying to make the sigmoid transition as steep as possible around \\(x \\approx 3.5\\). The intercept \\(\\hat{\\beta}_0\\) also diverges (\\(\\to -\\infty\\)) to keep the transition centered. The fitted probabilities approach 0 for \\(x \\le 3\\) and 1 for \\(x \\ge 4\\), pushing the log-likelihood toward 0. The algorithm may report convergence at some finite iteration with large coefficients, but these are numerical artifacts, not true MLEs.'
                },
                {
                    question: 'Explain how Firth\'s penalized likelihood resolves the problem of separation. Why is the penalty \\(\\frac{1}{2} \\log \\det \\mathcal{I}(\\boldsymbol{\\beta})\\) particularly well-suited for this purpose?',
                    hint: 'Think about what happens to the Fisher information as coefficients diverge.',
                    solution: 'As \\(\\|\\boldsymbol{\\beta}\\| \\to \\infty\\), the fitted probabilities \\(\\pi_i\\) approach 0 or 1, so the weights \\(w_i = \\pi_i(1 - \\pi_i) \\to 0\\). This causes \\(\\det(\\mathbf{X}^\\top \\mathbf{W} \\mathbf{X}) \\to 0\\), making \\(\\log \\det \\mathcal{I} \\to -\\infty\\). The penalty therefore acts as a barrier function that prevents coefficients from diverging to infinity. The penalized log-likelihood \\(\\ell^* = \\ell + \\frac{1}{2} \\log \\det \\mathcal{I}\\) balances the desire to fit the data well (\\(\\ell \\to 0\\)) against the penalty (\\(\\to -\\infty\\)), ensuring a finite maximum. This penalty is the Jeffreys prior in Bayesian terms, which is notable for being invariant under reparameterization (unlike, say, a flat prior on \\(\\boldsymbol{\\beta}\\)). Additionally, the Firth estimator reduces the first-order bias of the MLE by a factor of \\(1/n\\), making it a bias-reduced estimator even when separation does not occur.'
                }
            ]
        }
    ]
});
