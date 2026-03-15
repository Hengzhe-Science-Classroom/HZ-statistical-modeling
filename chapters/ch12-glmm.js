window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch12',
    number: 12,
    title: 'Generalized Linear Mixed Models',
    subtitle: 'Non-Normal Responses in Hierarchical Data',
    sections: [
        // =====================================================================
        // SECTION 1: Motivation — Clustered Binary and Count Data
        // =====================================================================
        {
            id: 'ch12-sec01',
            title: 'Motivation: Clustered Binary and Count Data',
            content: `
                <h2>Motivation: Clustered Binary and Count Data</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Chapter Overview</div>
                    <div class="env-body">
                        <p>In previous chapters we developed linear mixed models (LMMs) for continuous, normally distributed responses in hierarchical data. In practice, however, clustered and longitudinal data often involve <strong>binary outcomes</strong> (e.g., patient recovery: yes/no), <strong>counts</strong> (e.g., number of seizures per visit), or other non-normal responses. Standard LMMs are not appropriate for such data because they assume Gaussian errors and an identity link.</p>
                        <p>Generalized Linear Mixed Models (GLMMs) combine two powerful frameworks:</p>
                        <ul>
                            <li><strong>Generalized linear models (GLMs)</strong> for non-normal response distributions and nonlinear link functions;</li>
                            <li><strong>Random effects</strong> for modeling correlation within clusters.</li>
                        </ul>
                        <p>This chapter covers the GLMM framework, the estimation challenges that arise because the marginal likelihood involves intractable integrals, and the key distinction between subject-specific and population-averaged effects.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Why Not Just Use a GLM?</div>
                    <div class="env-body">
                        <p>Consider a multi-center clinical trial where patients are nested within hospitals. Each patient has a binary outcome (recovery or not). A standard logistic regression treats all observations as independent, ignoring the fact that patients within the same hospital may share unmeasured characteristics (hospital quality, patient demographics, etc.). This leads to:</p>
                        <ul>
                            <li><strong>Underestimated standard errors</strong>, because the effective sample size is smaller than the nominal sample size;</li>
                            <li><strong>Biased point estimates</strong> if cluster sizes are informative;</li>
                            <li><strong>No ability to predict</strong> cluster-specific outcomes or to quantify between-cluster variability.</li>
                        </ul>
                        <p>The GLMM addresses all three problems by introducing hospital-level random effects into the logistic regression model.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 12.1 (Clustered Binary Data)</div>
                    <div class="env-body">
                        <p>Suppose we observe binary outcomes \\(Y_{ij} \\in \\{0,1\\}\\) for subject \\(j = 1,\\ldots,n_i\\) within cluster \\(i = 1,\\ldots,m\\). A naive logistic regression ignores clustering:</p>
                        \\[
                            \\text{logit}\\, P(Y_{ij}=1) = \\beta_0 + \\beta_1 x_{ij}.
                        \\]
                        <p>This model assumes all observations are independent. However, if we compute the within-cluster correlation, we often find \\(\\text{Corr}(Y_{ij}, Y_{ij'}) > 0\\). The intra-class correlation (ICC) on the latent scale can be substantial, indicating that much of the variability lies between clusters rather than within.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 12.2 (Clustered Count Data)</div>
                    <div class="env-body">
                        <p>In an epilepsy study, seizure counts \\(Y_{ij}\\) are recorded for patient \\(i\\) at visit \\(j\\). A Poisson regression assumes \\(\\text{Var}(Y_{ij}) = \\mu_{ij}\\), but in practice the variance is much larger due to patient-level heterogeneity. A Poisson GLMM with a patient-level random intercept naturally accommodates this overdispersion:</p>
                        \\[
                            Y_{ij} \\mid b_i \\sim \\text{Poisson}(\\mu_{ij}), \\quad \\log \\mu_{ij} = \\beta_0 + \\beta_1 x_{ij} + b_i, \\quad b_i \\sim N(0, \\sigma^2_b).
                        \\]
                        <p>Here \\(\\exp(b_i)\\) acts as a multiplicative patient-specific rate, and marginalizing over \\(b_i\\) yields a negative binomial-like marginal distribution with \\(\\text{Var}(Y_{ij}) > E(Y_{ij})\\).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark</div>
                    <div class="env-body">
                        <p>The key insight is that random effects in GLMMs serve a dual purpose: (1) they model the within-cluster correlation structure, and (2) they account for overdispersion relative to the assumed conditional distribution. Both roles are crucial for correct inference.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch12-clustered-binary',
                    title: 'Clustered Binary Data: Within-Cluster Correlation',
                    description: 'Visualize binary outcomes across clusters. Each cluster has a random intercept that shifts the probability of success. Adjust the between-cluster variance to see how correlation within clusters changes.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 600, height: 420, scale: 1, originX: 0, originY: 0 });

                        var nClusters = 8;
                        var clusterSize = 12;
                        var beta0 = -0.3;
                        var sigmaB = 1.5;

                        function seededRandom(seed) {
                            var x = Math.sin(seed) * 10000;
                            return x - Math.floor(x);
                        }

                        function logistic(x) { return 1 / (1 + Math.exp(-x)); }

                        function draw(sb) {
                            var ctx = viz.ctx;
                            viz.clear();

                            var leftMargin = 70;
                            var rightMargin = 30;
                            var topMargin = 50;
                            var bottomMargin = 60;
                            var plotW = viz.width - leftMargin - rightMargin;
                            var plotH = viz.height - topMargin - bottomMargin;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Binary Outcomes Across ' + nClusters + ' Clusters', viz.width / 2, 22);
                            ctx.font = '12px sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('sigma_b = ' + sb.toFixed(2) + '  |  ICC (latent) = ' + (sb * sb / (sb * sb + Math.PI * Math.PI / 3)).toFixed(3), viz.width / 2, 40);

                            // Generate cluster data
                            var clusterData = [];
                            for (var i = 0; i < nClusters; i++) {
                                var bi = (seededRandom(i * 137 + 7) - 0.5) * 2;
                                bi = bi * sb;
                                var outcomes = [];
                                var nSuccess = 0;
                                for (var j = 0; j < clusterSize; j++) {
                                    var p = logistic(beta0 + bi);
                                    var u = seededRandom(i * 1000 + j * 31 + 42);
                                    var y = u < p ? 1 : 0;
                                    outcomes.push(y);
                                    nSuccess += y;
                                }
                                clusterData.push({ bi: bi, prob: logistic(beta0 + bi), outcomes: outcomes, rate: nSuccess / clusterSize });
                            }

                            // Draw axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(leftMargin, topMargin);
                            ctx.lineTo(leftMargin, topMargin + plotH);
                            ctx.lineTo(leftMargin + plotW, topMargin + plotH);
                            ctx.stroke();

                            // Y axis label
                            ctx.save();
                            ctx.translate(16, topMargin + plotH / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Subject within cluster', 0, 0);
                            ctx.restore();

                            // X axis label
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Cluster', leftMargin + plotW / 2, viz.height - 8);

                            // Draw data
                            var clusterW = plotW / nClusters;
                            var dotR = Math.min(12, (plotH / clusterSize) * 0.35);

                            for (var i = 0; i < nClusters; i++) {
                                var cx = leftMargin + (i + 0.5) * clusterW;

                                // Cluster label
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '11px sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('C' + (i + 1), cx, topMargin + plotH + 16);

                                // Cluster success rate bar (background)
                                var barH = plotH * clusterData[i].rate;
                                ctx.fillStyle = 'rgba(88, 166, 255, 0.1)';
                                ctx.fillRect(cx - clusterW * 0.4, topMargin + plotH - barH, clusterW * 0.8, barH);

                                // Draw individual outcomes
                                for (var j = 0; j < clusterSize; j++) {
                                    var dy = topMargin + plotH - (j + 0.5) * (plotH / clusterSize);
                                    var y = clusterData[i].outcomes[j];
                                    if (y === 1) {
                                        ctx.fillStyle = viz.colors.green;
                                        ctx.beginPath();
                                        ctx.arc(cx, dy, dotR, 0, 2 * Math.PI);
                                        ctx.fill();
                                    } else {
                                        ctx.strokeStyle = viz.colors.red;
                                        ctx.lineWidth = 2;
                                        ctx.beginPath();
                                        ctx.arc(cx, dy, dotR, 0, 2 * Math.PI);
                                        ctx.stroke();
                                    }
                                }

                                // Show cluster probability
                                ctx.fillStyle = viz.colors.orange;
                                ctx.font = 'bold 11px sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('p=' + clusterData[i].prob.toFixed(2), cx, topMargin + plotH + 32);
                            }

                            // Legend
                            ctx.fillStyle = viz.colors.green;
                            ctx.beginPath();
                            ctx.arc(leftMargin + plotW - 130, topMargin + 15, 5, 0, 2 * Math.PI);
                            ctx.fill();
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '11px sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Y=1 (success)', leftMargin + plotW - 120, topMargin + 19);

                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(leftMargin + plotW - 130, topMargin + 33, 5, 0, 2 * Math.PI);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('Y=0 (failure)', leftMargin + plotW - 120, topMargin + 37);
                        }

                        draw(sigmaB);

                        VizEngine.createSlider(controls, 'Between-cluster SD (sigma_b)', 0, 3, sigmaB, 0.1, function(v) {
                            sigmaB = v;
                            draw(sigmaB);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A multi-center trial enrolls 500 patients across 20 hospitals (25 per hospital). The binary outcome is 30-day readmission. A standard logistic regression estimates \\(\\text{SE}(\\hat\\beta_1) = 0.12\\). If the intra-class correlation on the latent scale is \\(\\rho = 0.15\\), approximate the design effect and the corrected standard error.',
                    hint: 'The design effect for a cluster of size \\(n\\) is \\(\\text{DEFF} = 1 + (n-1)\\rho\\). Multiply the naive variance by \\(\\text{DEFF}\\) to get the corrected variance.',
                    solution: 'The design effect is \\(\\text{DEFF} = 1 + (25 - 1)(0.15) = 1 + 3.6 = 4.6\\). The corrected variance is \\(0.12^2 \\times 4.6 = 0.0144 \\times 4.6 = 0.06624\\). Therefore the corrected standard error is \\(\\sqrt{0.06624} \\approx 0.257\\). The naive SE underestimates the true SE by a factor of \\(\\sqrt{4.6} \\approx 2.14\\). This dramatic inflation underscores why ignoring clustering in binary data can lead to severely anti-conservative inference.'
                },
                {
                    question: 'In the Poisson GLMM \\(Y_{ij} \\mid b_i \\sim \\text{Poisson}(\\mu_{ij})\\) with \\(\\log \\mu_{ij} = \\beta_0 + b_i\\) and \\(b_i \\sim N(0, \\sigma^2_b)\\), derive the marginal mean \\(E(Y_{ij})\\) and marginal variance \\(\\text{Var}(Y_{ij})\\). Show that the marginal variance exceeds the marginal mean, demonstrating overdispersion.',
                    hint: 'Use the law of total expectation and total variance. Recall that if \\(b_i \\sim N(0, \\sigma^2_b)\\), then \\(E[\\exp(b_i)] = \\exp(\\sigma^2_b/2)\\) and \\(E[\\exp(2b_i)] = \\exp(2\\sigma^2_b)\\).',
                    solution: 'The conditional mean is \\(E(Y_{ij} \\mid b_i) = \\mu_{ij} = \\exp(\\beta_0 + b_i)\\). By the law of total expectation: \\[E(Y_{ij}) = E[E(Y_{ij}\\mid b_i)] = E[\\exp(\\beta_0 + b_i)] = \\exp(\\beta_0) \\cdot E[\\exp(b_i)] = \\exp(\\beta_0 + \\sigma^2_b/2).\\] For the variance, by the law of total variance: \\[\\text{Var}(Y_{ij}) = E[\\text{Var}(Y_{ij}\\mid b_i)] + \\text{Var}[E(Y_{ij}\\mid b_i)].\\] Since \\(Y_{ij} \\mid b_i\\) is Poisson, \\(\\text{Var}(Y_{ij}\\mid b_i) = \\mu_{ij}\\), so: \\[E[\\text{Var}(Y_{ij}\\mid b_i)] = E[\\exp(\\beta_0 + b_i)] = \\exp(\\beta_0 + \\sigma^2_b/2).\\] Also: \\[\\text{Var}[E(Y_{ij}\\mid b_i)] = \\text{Var}[\\exp(\\beta_0 + b_i)] = \\exp(2\\beta_0)[E[\\exp(2b_i)] - (E[\\exp(b_i)])^2]\\] \\[= \\exp(2\\beta_0)[\\exp(2\\sigma^2_b) - \\exp(\\sigma^2_b)] = \\exp(2\\beta_0 + \\sigma^2_b)[\\exp(\\sigma^2_b) - 1].\\] Combining: \\[\\text{Var}(Y_{ij}) = \\exp(\\beta_0 + \\sigma^2_b/2) + \\exp(2\\beta_0 + \\sigma^2_b)[\\exp(\\sigma^2_b) - 1].\\] Since \\(\\exp(\\sigma^2_b) - 1 > 0\\) for \\(\\sigma^2_b > 0\\), the second term is strictly positive, so \\(\\text{Var}(Y_{ij}) > E(Y_{ij})\\). This confirms overdispersion. The ratio \\(\\text{Var}(Y_{ij})/E(Y_{ij}) = 1 + \\exp(\\beta_0 + \\sigma^2_b/2)[\\exp(\\sigma^2_b)-1]\\) grows with both the mean level and the random-effect variance.'
                }
            ]
        },

        // =====================================================================
        // SECTION 2: The GLMM Framework
        // =====================================================================
        {
            id: 'ch12-sec02',
            title: 'The GLMM Framework',
            content: `
                <h2>The GLMM Framework</h2>

                <div class="env-block intuition">
                    <div class="env-title">From GLMs to GLMMs</div>
                    <div class="env-body">
                        <p>Recall the three components of a GLM: (1) a random component specifying the conditional distribution of \\(Y\\) from the exponential family, (2) a systematic component \\(\\eta = X\\beta\\), and (3) a link function \\(g\\) connecting the mean to the linear predictor. A GLMM simply adds random effects to the linear predictor, so that \\(\\eta = X\\beta + Zb\\), where \\(b\\) is a vector of random effects. The conditional distribution of \\(Y\\) given \\(b\\) remains in the exponential family, but the marginal distribution of \\(Y\\) (after integrating out \\(b\\)) generally does not.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 12.1 (Generalized Linear Mixed Model)</div>
                    <div class="env-body">
                        <p>A <strong>generalized linear mixed model</strong> consists of three levels:</p>
                        <p><strong>Level 1 (Conditional distribution):</strong> Given random effects \\(\\mathbf{b}\\),</p>
                        \\[
                            Y_{ij} \\mid \\mathbf{b}_i \\sim f(y_{ij} \\mid \\theta_{ij}, \\phi), \\quad \\text{independently for } j=1,\\ldots,n_i,
                        \\]
                        <p>where \\(f\\) belongs to the exponential dispersion family:</p>
                        \\[
                            f(y \\mid \\theta, \\phi) = \\exp\\left\\{\\frac{y\\theta - b(\\theta)}{a(\\phi)} + c(y, \\phi)\\right\\}.
                        \\]

                        <p><strong>Level 2 (Linear predictor with random effects):</strong></p>
                        \\[
                            g(\\mu_{ij}) = \\eta_{ij} = \\mathbf{x}_{ij}^\\top \\boldsymbol{\\beta} + \\mathbf{z}_{ij}^\\top \\mathbf{b}_i,
                        \\]
                        <p>where \\(\\mu_{ij} = E(Y_{ij} \\mid \\mathbf{b}_i)\\), \\(g\\) is the link function, \\(\\boldsymbol{\\beta}\\) is the \\(p\\)-vector of fixed effects, and \\(\\mathbf{b}_i\\) is the \\(q\\)-vector of random effects for cluster \\(i\\).</p>

                        <p><strong>Level 3 (Random effects distribution):</strong></p>
                        \\[
                            \\mathbf{b}_i \\sim N(\\mathbf{0}, \\mathbf{D}),
                        \\]
                        <p>where \\(\\mathbf{D} = \\mathbf{D}(\\boldsymbol{\\psi})\\) is a \\(q \\times q\\) positive definite covariance matrix depending on variance component parameters \\(\\boldsymbol{\\psi}\\).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Matrix Form)</div>
                    <div class="env-body">
                        <p>In matrix notation, stacking all observations for cluster \\(i\\):</p>
                        \\[
                            g(\\boldsymbol{\\mu}_i) = \\mathbf{X}_i \\boldsymbol{\\beta} + \\mathbf{Z}_i \\mathbf{b}_i,
                        \\]
                        <p>where \\(\\mathbf{X}_i\\) is \\(n_i \\times p\\) and \\(\\mathbf{Z}_i\\) is \\(n_i \\times q\\). Stacking across all \\(m\\) clusters gives \\(g(\\boldsymbol{\\mu}) = \\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{Z}\\mathbf{b}\\) with \\(\\mathbf{b} \\sim N(\\mathbf{0}, \\mathbf{G})\\) where \\(\\mathbf{G} = \\text{blockdiag}(\\mathbf{D}, \\ldots, \\mathbf{D})\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 12.3 (Logistic Random Intercept Model)</div>
                    <div class="env-body">
                        <p>The simplest binary GLMM has a single random intercept per cluster:</p>
                        \\[
                            Y_{ij} \\mid b_i \\sim \\text{Bernoulli}(p_{ij}), \\quad \\text{logit}(p_{ij}) = \\beta_0 + \\beta_1 x_{ij} + b_i, \\quad b_i \\sim N(0, \\sigma^2_b).
                        \\]
                        <p>Here \\(g = \\text{logit}\\), \\(\\mathbf{z}_{ij} = 1\\), and \\(\\mathbf{D} = \\sigma^2_b\\). The conditional odds ratio for a one-unit increase in \\(x\\) within a cluster (holding \\(b_i\\) fixed) is \\(\\exp(\\beta_1)\\). This is a <em>subject-specific</em> (cluster-specific) interpretation, distinct from the population-averaged effect we will discuss in Section 6.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 12.4 (Poisson Random Intercept and Slope Model)</div>
                    <div class="env-body">
                        <p>For longitudinal count data with subject-specific trends:</p>
                        \\[
                            Y_{ij} \\mid \\mathbf{b}_i \\sim \\text{Poisson}(\\mu_{ij}), \\quad \\log(\\mu_{ij}) = \\beta_0 + \\beta_1 t_{ij} + b_{0i} + b_{1i} t_{ij},
                        \\]
                        \\[
                            \\mathbf{b}_i = \\begin{pmatrix} b_{0i} \\\\ b_{1i} \\end{pmatrix} \\sim N\\left(\\mathbf{0}, \\begin{pmatrix} d_{11} & d_{12} \\\\ d_{12} & d_{22} \\end{pmatrix}\\right).
                        \\]
                        <p>This allows both the baseline log-rate and the rate of change over time to vary across subjects.</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Key Difference from LMMs</div>
                    <div class="env-body">
                        <p>In an LMM, the marginal distribution \\(Y \\sim N(X\\beta, ZDZ^\\top + \\sigma^2 I)\\) is available in closed form. In a GLMM, the marginal likelihood requires integrating over the random effects:</p>
                        \\[
                            f(\\mathbf{y}_i \\mid \\boldsymbol{\\beta}, \\mathbf{D}, \\phi) = \\int \\left[\\prod_{j=1}^{n_i} f(y_{ij} \\mid \\boldsymbol{\\beta}, \\mathbf{b}_i, \\phi)\\right] f(\\mathbf{b}_i \\mid \\mathbf{D}) \\, d\\mathbf{b}_i.
                        \\]
                        <p>This integral is generally <strong>not available in closed form</strong>, making GLMM estimation fundamentally more challenging than LMM estimation. This is the central computational challenge of the chapter.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Write down the GLMM specification for the following scenario: students (level 1) are nested within schools (level 2). The outcome is binary (passed/failed an exam), and the predictor is hours of study \\(x_{ij}\\). Include both a random intercept and a random slope for study hours. State the conditional distribution, link function, linear predictor, and random effects distribution.',
                    hint: 'Use a Bernoulli distribution with logit link. The random effects vector for school \\(i\\) is \\(\\mathbf{b}_i = (b_{0i}, b_{1i})^\\top\\).',
                    solution: 'The GLMM specification is: \\[Y_{ij} \\mid \\mathbf{b}_i \\sim \\text{Bernoulli}(p_{ij}), \\quad \\text{logit}(p_{ij}) = \\beta_0 + \\beta_1 x_{ij} + b_{0i} + b_{1i} x_{ij},\\] \\[\\mathbf{b}_i = \\begin{pmatrix} b_{0i} \\\\ b_{1i} \\end{pmatrix} \\sim N\\left(\\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix}, \\begin{pmatrix} d_{11} & d_{12} \\\\ d_{12} & d_{22} \\end{pmatrix}\\right).\\] Here: the conditional distribution is Bernoulli (binary), the link function is the logit \\(g(p) = \\log(p/(1-p))\\), the linear predictor is \\(\\eta_{ij} = \\beta_0 + \\beta_1 x_{ij} + b_{0i} + b_{1i} x_{ij}\\), and \\(\\mathbf{D}\\) is a \\(2 \\times 2\\) unstructured covariance matrix. The random intercept \\(b_{0i}\\) captures between-school variation in baseline pass probability (on the logit scale), while the random slope \\(b_{1i}\\) captures between-school variation in the effect of study hours.'
                },
                {
                    question: 'Show that the linear mixed model \\(Y_{ij} = \\mathbf{x}_{ij}^\\top \\boldsymbol{\\beta} + \\mathbf{z}_{ij}^\\top \\mathbf{b}_i + \\varepsilon_{ij}\\) with \\(\\varepsilon_{ij} \\sim N(0, \\sigma^2)\\) is a special case of the GLMM framework. Identify the exponential family distribution, the link function, and the dispersion parameter.',
                    hint: 'The normal distribution is a member of the exponential family. What is the canonical link for a Gaussian response?',
                    solution: 'The LMM is a GLMM with: (1) Conditional distribution: \\(Y_{ij} \\mid \\mathbf{b}_i \\sim N(\\mu_{ij}, \\sigma^2)\\), which belongs to the exponential family with \\(\\theta_{ij} = \\mu_{ij}\\), \\(b(\\theta) = \\theta^2/2\\), \\(a(\\phi) = \\sigma^2\\), and \\(c(y, \\phi) = -(y^2/\\sigma^2 + \\log(2\\pi\\sigma^2))/2\\). (2) Link function: \\(g(\\mu) = \\mu\\) (identity link, which is the canonical link for the Gaussian family). (3) Linear predictor: \\(\\eta_{ij} = \\mu_{ij} = \\mathbf{x}_{ij}^\\top \\boldsymbol{\\beta} + \\mathbf{z}_{ij}^\\top \\mathbf{b}_i\\). (4) Dispersion parameter: \\(\\phi = \\sigma^2\\). The critical property that makes LMMs simpler is that the identity link is linear, so \\(\\mu_{ij}\\) is linear in \\(\\mathbf{b}_i\\), and the product of Gaussian densities times a Gaussian prior on \\(\\mathbf{b}_i\\) yields a Gaussian integral that can be evaluated in closed form.'
                }
            ]
        },

        // =====================================================================
        // SECTION 3: Estimation Challenges — Integrating Over Random Effects
        // =====================================================================
        {
            id: 'ch12-sec03',
            title: 'Estimation Challenges: Integrating Over Random Effects',
            content: `
                <h2>Estimation Challenges: Integrating Over Random Effects</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Core Problem</div>
                    <div class="env-body">
                        <p>To estimate the fixed effects \\(\\boldsymbol{\\beta}\\) and variance components \\(\\boldsymbol{\\psi}\\) in a GLMM, we need the marginal likelihood. This requires integrating out the random effects, which is straightforward in LMMs (because Gaussian integrals have closed-form solutions) but intractable in GLMMs.</p>
                        <p>Consider the logistic random intercept model. The marginal probability of observing the data for cluster \\(i\\) is:</p>
                        \\[
                            L_i(\\boldsymbol{\\beta}, \\sigma^2_b) = \\int_{-\\infty}^{\\infty} \\prod_{j=1}^{n_i} \\frac{\\exp(y_{ij} \\eta_{ij})}{1 + \\exp(\\eta_{ij})} \\cdot \\frac{1}{\\sqrt{2\\pi\\sigma^2_b}} \\exp\\left(-\\frac{b_i^2}{2\\sigma^2_b}\\right) db_i,
                        \\]
                        <p>where \\(\\eta_{ij} = \\mathbf{x}_{ij}^\\top \\boldsymbol{\\beta} + b_i\\). There is no analytic formula for this integral. All GLMM estimation methods are, at their core, strategies for evaluating or approximating this integral.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 12.2 (Marginal Log-Likelihood)</div>
                    <div class="env-body">
                        <p>The marginal log-likelihood for a GLMM with \\(m\\) independent clusters is</p>
                        \\[
                            \\ell(\\boldsymbol{\\beta}, \\boldsymbol{\\psi}, \\phi) = \\sum_{i=1}^{m} \\log \\int \\exp\\left\\{\\sum_{j=1}^{n_i} \\log f(y_{ij} \\mid \\boldsymbol{\\beta}, \\mathbf{b}_i, \\phi)\\right\\} f(\\mathbf{b}_i \\mid \\boldsymbol{\\psi}) \\, d\\mathbf{b}_i.
                        \\]
                        <p>Each summand involves a \\(q\\)-dimensional integral, where \\(q\\) is the dimension of \\(\\mathbf{b}_i\\).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 12.1 (Intractability of the Marginal Likelihood)</div>
                    <div class="env-body">
                        <p>For a GLMM with a non-identity link function and a non-Gaussian conditional distribution, the integral</p>
                        \\[
                            \\int \\left[\\prod_{j=1}^{n_i} f(y_{ij} \\mid \\boldsymbol{\\beta}, \\mathbf{b}_i, \\phi)\\right] f(\\mathbf{b}_i \\mid \\boldsymbol{\\psi}) \\, d\\mathbf{b}_i
                        \\]
                        <p>does not admit a closed-form expression in general. In particular, for binary and Poisson GLMMs with logit/log links and Gaussian random effects, no finite combination of elementary functions can represent this integral.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Sketch of Proof</div>
                    <div class="env-body">
                        <p>Consider the logistic-normal integral \\(\\int \\prod_{j=1}^n \\text{logistic}(\\alpha_j + b)^{y_j}[1 - \\text{logistic}(\\alpha_j + b)]^{1-y_j} \\phi(b;0,\\sigma^2) db\\). The integrand is a product of sigmoid functions times a Gaussian density. Unlike the probit link (where the convolution of a Gaussian CDF with a Gaussian density yields another Gaussian CDF), the logistic function does not admit such a conjugacy. The integral therefore requires numerical methods for evaluation.</p>
                        <div class="qed">∎</div>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Dimension of the Problem)</div>
                    <div class="env-body">
                        <p>The total dimension of integration across all clusters is \\(\\sum_{i=1}^{m} q_i\\), which can be very large. However, because clusters are independent, the \\(m\\)-dimensional integral factorizes into \\(m\\) separate \\(q\\)-dimensional integrals. This is crucial: the difficulty scales with the dimension \\(q\\) of each cluster's random effects, not with the total number of clusters. For random intercept models (\\(q = 1\\)), the integration is one-dimensional and relatively easy. For random intercept-and-slope models (\\(q = 2\\)), it is still manageable. When \\(q \\geq 3\\), the "curse of dimensionality" becomes a real concern.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 12.3 (Approaches to the Integral)</div>
                    <div class="env-body">
                        <p>The main strategies for handling the intractable integral are:</p>
                        <ol>
                            <li><strong>Numerical integration:</strong> Gauss-Hermite quadrature (Section 4) directly evaluates the integral using weighted sums over quadrature points.</li>
                            <li><strong>Analytic approximation to the integrand:</strong> Laplace approximation and penalized quasi-likelihood (Sections 4-5) replace the integrand with a tractable approximation.</li>
                            <li><strong>Stochastic methods:</strong> Monte Carlo EM, MCMC, and variational approximations use simulation to estimate the integral or bypass it entirely.</li>
                        </ol>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch12-integral-approx',
                    title: 'The Intractable Integral: Integrand Shape and Quadrature',
                    description: 'Visualize the integrand of the marginal likelihood for a logistic random intercept model. The integrand is the product of Bernoulli likelihoods times the Gaussian prior on the random effect. Adjust the data and see how quadrature points approximate the integral.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 600, height: 420, scale: 50, originX: 300, originY: 350 });

                        var sigma_b = 1.5;
                        var beta0 = 0.5;
                        var nQuad = 5;
                        // Fixed mini-dataset: outcomes within one cluster
                        var yVals = [1, 1, 0, 1, 0, 0, 1];

                        function logistic(x) { return 1 / (1 + Math.exp(-x)); }

                        function integrand(b, sb) {
                            var logLik = 0;
                            for (var j = 0; j < yVals.length; j++) {
                                var eta = beta0 + b;
                                var p = logistic(eta);
                                logLik += yVals[j] * Math.log(p + 1e-15) + (1 - yVals[j]) * Math.log(1 - p + 1e-15);
                            }
                            var logPrior = -0.5 * Math.log(2 * Math.PI * sb * sb) - b * b / (2 * sb * sb);
                            return Math.exp(logLik + logPrior);
                        }

                        // Gauss-Hermite nodes and weights (precomputed for small n)
                        function gaussHermite(n) {
                            // Precomputed for n = 1..11
                            var tables = {
                                1: { nodes: [0], weights: [1.7724538509] },
                                3: { nodes: [-1.2247448714, 0, 1.2247448714], weights: [0.2954089752, 1.1816359006, 0.2954089752] },
                                5: { nodes: [-2.0201828705, -0.9585724646, 0, 0.9585724646, 2.0201828705], weights: [0.0199532421, 0.3936193232, 0.9453087205, 0.3936193232, 0.0199532421] },
                                7: { nodes: [-2.6519613568, -1.6735516288, -0.8162878829, 0, 0.8162878829, 1.6735516288, 2.6519613568], weights: [0.0009717812, 0.0545155828, 0.4256072526, 0.8102646176, 0.4256072526, 0.0545155828, 0.0009717812] },
                                9: { nodes: [-3.1909932018, -2.2665805845, -1.4685532892, -0.7235510188, 0, 0.7235510188, 1.4685532892, 2.2665805845, 3.1909932018], weights: [0.0000248206, 0.0027780686, 0.0499164068, 0.2440975029, 0.4060142980, 0.2440975029, 0.0499164068, 0.0027780686, 0.0000248206] },
                                11: { nodes: [-3.6684708465, -2.7832900997, -2.0259480159, -1.3265570844, -0.6568095669, 0, 0.6568095669, 1.3265570844, 2.0259480159, 2.7832900997, 3.6684708465], weights: [0.0000007640, 0.0001343646, 0.0033874395, 0.0240138611, 0.0744647756, 0.1090172061, 0.0744647756, 0.0240138611, 0.0033874395, 0.0001343646, 0.0000007640] }
                            };
                            if (tables[n]) return tables[n];
                            return tables[5]; // fallback
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Compute integrand values
                            var bMin = -5;
                            var bMax = 5;
                            var maxVal = 0;
                            var steps = 200;
                            var pts = [];
                            for (var k = 0; k <= steps; k++) {
                                var b = bMin + (bMax - bMin) * k / steps;
                                var val = integrand(b, sigma_b);
                                pts.push({ b: b, val: val });
                                if (val > maxVal) maxVal = val;
                            }

                            var leftM = 70;
                            var rightM = 30;
                            var topM = 55;
                            var botM = 55;
                            var plotW = viz.width - leftM - rightM;
                            var plotH = viz.height - topM - botM;

                            function toPixelX(b) { return leftM + (b - bMin) / (bMax - bMin) * plotW; }
                            function toPixelY(v) { return topM + plotH - (v / (maxVal * 1.1)) * plotH; }

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Integrand: Product of Bernoulli Likelihoods x Gaussian Prior', viz.width / 2, 18);
                            ctx.font = '11px sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('sigma_b = ' + sigma_b.toFixed(1) + ',  Quadrature points = ' + nQuad, viz.width / 2, 36);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(leftM, topM);
                            ctx.lineTo(leftM, topM + plotH);
                            ctx.lineTo(leftM + plotW, topM + plotH);
                            ctx.stroke();

                            // X axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px sans-serif';
                            ctx.textAlign = 'center';
                            for (var t = -4; t <= 4; t += 2) {
                                var px = toPixelX(t);
                                ctx.fillText(t.toString(), px, topM + plotH + 16);
                                ctx.beginPath();
                                ctx.moveTo(px, topM + plotH);
                                ctx.lineTo(px, topM + plotH + 4);
                                ctx.stroke();
                            }
                            ctx.fillText('b (random effect)', leftM + plotW / 2, topM + plotH + 38);

                            // Y axis label
                            ctx.save();
                            ctx.translate(16, topM + plotH / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('Integrand value', 0, 0);
                            ctx.restore();

                            // Shade area under curve
                            ctx.fillStyle = 'rgba(88, 166, 255, 0.15)';
                            ctx.beginPath();
                            ctx.moveTo(toPixelX(pts[0].b), toPixelY(0));
                            for (var k = 0; k < pts.length; k++) {
                                ctx.lineTo(toPixelX(pts[k].b), toPixelY(pts[k].val));
                            }
                            ctx.lineTo(toPixelX(pts[pts.length - 1].b), toPixelY(0));
                            ctx.closePath();
                            ctx.fill();

                            // Draw integrand curve
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var k = 0; k < pts.length; k++) {
                                var px = toPixelX(pts[k].b);
                                var py = toPixelY(pts[k].val);
                                if (k === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Draw quadrature points
                            var gh = gaussHermite(nQuad);
                            var quadApprox = 0;
                            var trueIntegral = 0;

                            // True integral by dense summation
                            var db = (bMax - bMin) / steps;
                            for (var k = 0; k < pts.length; k++) {
                                trueIntegral += pts[k].val * db;
                            }

                            // Quadrature approximation (transforming from Gauss-Hermite to our integral)
                            for (var k = 0; k < gh.nodes.length; k++) {
                                var bk = Math.sqrt(2) * sigma_b * gh.nodes[k];
                                var wk = gh.weights[k];
                                var fval = 1;
                                for (var j = 0; j < yVals.length; j++) {
                                    var eta = beta0 + bk;
                                    var p = logistic(eta);
                                    fval *= yVals[j] === 1 ? p : (1 - p);
                                }
                                quadApprox += wk * fval / Math.sqrt(Math.PI);

                                // Draw quadrature point
                                var intVal = integrand(bk, sigma_b);
                                var qx = toPixelX(bk);
                                var qy = toPixelY(intVal);

                                // Vertical line from baseline
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 2;
                                ctx.setLineDash([4, 3]);
                                ctx.beginPath();
                                ctx.moveTo(qx, toPixelY(0));
                                ctx.lineTo(qx, qy);
                                ctx.stroke();
                                ctx.setLineDash([]);

                                // Point
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath();
                                ctx.arc(qx, qy, 5, 0, 2 * Math.PI);
                                ctx.fill();
                            }

                            // Display approximation quality
                            var relError = Math.abs(quadApprox - trueIntegral) / (trueIntegral + 1e-15);
                            ctx.fillStyle = viz.colors.green;
                            ctx.font = '11px sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Numerical integral: ' + trueIntegral.toFixed(6), leftM + 10, topM + 16);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('GH quadrature:     ' + quadApprox.toFixed(6), leftM + 10, topM + 32);
                            ctx.fillStyle = relError < 0.01 ? viz.colors.green : viz.colors.yellow;
                            ctx.fillText('Relative error:    ' + (relError * 100).toFixed(3) + '%', leftM + 10, topM + 48);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'sigma_b (RE std dev)', 0.3, 3.0, sigma_b, 0.1, function(v) {
                            sigma_b = v;
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Quadrature points', 1, 11, nQuad, 2, function(v) {
                            nQuad = Math.round(v);
                            if (nQuad % 2 === 0) nQuad += 1; // ensure odd
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Consider a logistic random intercept model with \\(m = 50\\) clusters and \\(q = 1\\) random effect per cluster. (a) What is the total dimension of the integral in the joint likelihood if we attempt to integrate over all random effects simultaneously? (b) Why is it computationally feasible to factorize this into \\(m\\) separate one-dimensional integrals? (c) Now suppose each cluster has a random intercept and random slope (\\(q = 2\\)). What changes?',
                    hint: 'The clusters are assumed independent conditional on the parameters.',
                    solution: '(a) The total dimension is \\(m \\times q = 50 \\times 1 = 50\\). Evaluating a 50-dimensional integral by quadrature is completely infeasible; with \\(k\\) quadrature points per dimension, we would need \\(k^{50}\\) evaluations. (b) Because \\(\\mathbf{b}_1, \\ldots, \\mathbf{b}_m\\) are independent and the observations in different clusters are conditionally independent given the random effects, the marginal likelihood factorizes: \\[L = \\prod_{i=1}^{m} \\int f(\\mathbf{y}_i \\mid \\boldsymbol{\\beta}, \\mathbf{b}_i, \\phi) f(\\mathbf{b}_i \\mid \\mathbf{D}) d\\mathbf{b}_i.\\] Each factor involves only a \\(q\\)-dimensional integral. For \\(q=1\\), we compute 50 one-dimensional integrals, each requiring only \\(k\\) evaluations, for a total of \\(50k\\) evaluations. (c) With \\(q=2\\), each integral becomes two-dimensional. Using \\(k\\) quadrature points per dimension requires \\(k^2\\) evaluations per cluster, or \\(50k^2\\) total. This is still feasible for moderate \\(k\\) (say \\(k=15\\), giving \\(50 \\times 225 = 11{,}250\\) evaluations), but it grows exponentially in \\(q\\).'
                },
                {
                    question: 'Explain why the probit link function \\(\\Phi^{-1}(\\mu)\\) leads to a simpler (though still not fully closed-form) integral compared to the logit link. Specifically, consider the integral \\(\\int \\Phi(\\alpha + b) \\phi(b; 0, \\sigma^2_b) db\\) where \\(\\Phi\\) is the standard normal CDF and \\(\\phi\\) is the normal density.',
                    hint: 'Recall the result that if \\(X \\sim N(\\mu, \\sigma^2)\\) and \\(Z \\sim N(0,1)\\) independently, then \\(P(Z \\leq a + bX) = \\Phi(a/\\sqrt{1+b^2\\sigma^2})\\).',
                    solution: 'For a single binary observation with the probit link, \\(P(Y=1 \\mid b) = \\Phi(\\alpha + b)\\) where \\(b \\sim N(0, \\sigma^2_b)\\). The marginal probability is: \\[P(Y=1) = \\int_{-\\infty}^{\\infty} \\Phi(\\alpha + b) \\cdot \\frac{1}{\\sigma_b}\\phi\\left(\\frac{b}{\\sigma_b}\\right) db.\\] We can write \\(\\Phi(\\alpha + b) = P(Z \\leq \\alpha + b)\\) for \\(Z \\sim N(0,1)\\) independent of \\(b\\). Then \\(P(Y=1) = P(Z - b \\leq \\alpha)\\). Since \\(Z\\) and \\(b\\) are both normal, \\(Z - b \\sim N(0, 1 + \\sigma^2_b)\\), so \\[P(Y=1) = \\Phi\\left(\\frac{\\alpha}{\\sqrt{1 + \\sigma^2_b}}\\right).\\] This is closed form for a single observation. However, for multiple observations within a cluster (each with different covariates), the integral involves a product of \\(\\Phi\\) terms, which no longer simplifies to a single \\(\\Phi\\). Nevertheless, the probit case admits semi-analytic results and faster numerical convergence because the integrand is smoother than the logistic-normal case.'
                }
            ]
        },

        // =====================================================================
        // SECTION 4: Adaptive Gauss-Hermite and Laplace
        // =====================================================================
        {
            id: 'ch12-sec04',
            title: 'Adaptive Gauss-Hermite and Laplace',
            content: `
                <h2>Adaptive Gauss-Hermite Quadrature and the Laplace Approximation</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Idea Behind Quadrature</div>
                    <div class="env-body">
                        <p>Gauss-Hermite quadrature approximates integrals of the form \\(\\int_{-\\infty}^{\\infty} g(t) e^{-t^2} dt \\approx \\sum_{k=1}^{K} w_k g(t_k)\\), where \\(\\{t_k, w_k\\}\\) are pre-tabulated nodes and weights. To apply this to GLMM integrals, we use the change of variable \\(b_i = \\sqrt{2} \\sigma_b t\\) to convert the Gaussian prior into the \\(e^{-t^2}\\) form. The key question is: how many quadrature points \\(K\\) do we need for acceptable accuracy?</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 12.4 (Standard Gauss-Hermite Quadrature)</div>
                    <div class="env-body">
                        <p>The <strong>Gauss-Hermite quadrature rule</strong> of order \\(K\\) approximates:</p>
                        \\[
                            \\int_{-\\infty}^{\\infty} h(b) \\frac{1}{\\sqrt{2\\pi}\\sigma} e^{-b^2/(2\\sigma^2)} db \\approx \\frac{1}{\\sqrt{\\pi}} \\sum_{k=1}^{K} w_k \\, h(\\sqrt{2}\\sigma \\, z_k),
                        \\]
                        <p>where \\(\\{z_k, w_k\\}_{k=1}^{K}\\) are the nodes and weights of the \\(K\\)-point Gauss-Hermite rule. This rule is exact when \\(h\\) is a polynomial of degree \\(\\leq 2K - 1\\).</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Problem: Standard GH Can Be Inefficient</div>
                    <div class="env-body">
                        <p>Standard Gauss-Hermite quadrature centers the nodes at 0 and spaces them according to the prior \\(N(0, \\sigma^2_b)\\). However, the posterior distribution of \\(b_i\\) given the data may be shifted and have a different spread. If the posterior is far from the prior (e.g., in clusters with many observations), many quadrature points fall in regions of low posterior density, wasting computational effort. This motivates <em>adaptive</em> quadrature.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 12.5 (Adaptive Gauss-Hermite Quadrature)</div>
                    <div class="env-body">
                        <p><strong>Adaptive Gauss-Hermite (AGH) quadrature</strong> centers and scales the quadrature nodes to match the posterior distribution of \\(\\mathbf{b}_i\\). Specifically:</p>
                        <ol>
                            <li>Find the posterior mode \\(\\hat{\\mathbf{b}}_i = \\arg\\max_{\\mathbf{b}_i} [\\ell_i(\\mathbf{b}_i) + \\log f(\\mathbf{b}_i)]\\), where \\(\\ell_i(\\mathbf{b}_i) = \\sum_j \\log f(y_{ij} \\mid \\boldsymbol{\\beta}, \\mathbf{b}_i)\\).</li>
                            <li>Compute the Hessian at the mode: \\(\\hat{\\mathbf{H}}_i = -\\frac{\\partial^2}{\\partial \\mathbf{b}_i \\partial \\mathbf{b}_i^\\top}[\\ell_i(\\mathbf{b}_i) + \\log f(\\mathbf{b}_i)]\\bigg|_{\\mathbf{b}_i = \\hat{\\mathbf{b}}_i}\\).</li>
                            <li>Transform the quadrature nodes: \\(\\mathbf{b}_i^{(k)} = \\hat{\\mathbf{b}}_i + \\hat{\\mathbf{H}}_i^{-1/2} \\mathbf{z}_k\\), where \\(\\mathbf{z}_k\\) are the standard nodes.</li>
                            <li>Apply the quadrature rule with the Jacobian correction.</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 12.2 (AGH Quadrature Formula)</div>
                    <div class="env-body">
                        <p>The AGH approximation to the cluster-\\(i\\) marginal likelihood contribution is:</p>
                        \\[
                            L_i \\approx |\\hat{\\mathbf{H}}_i|^{-1/2} \\frac{1}{\\pi^{q/2}} \\sum_{k=1}^{K^q} w_{k_1} \\cdots w_{k_q} \\exp\\!\\left[\\ell_i(\\mathbf{b}_i^{(k)}) + \\log f(\\mathbf{b}_i^{(k)}) + \\frac{1}{2}(\\mathbf{b}_i^{(k)} - \\hat{\\mathbf{b}}_i)^\\top \\hat{\\mathbf{H}}_i (\\mathbf{b}_i^{(k)} - \\hat{\\mathbf{b}}_i)\\right],
                        \\]
                        <p>where \\(\\mathbf{b}_i^{(k)} = \\hat{\\mathbf{b}}_i + \\sqrt{2}\\hat{\\mathbf{H}}_i^{-1/2} \\mathbf{z}_k\\) and the sum is over the product grid of one-dimensional quadrature nodes.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 12.6 (Laplace Approximation)</div>
                    <div class="env-body">
                        <p>The <strong>Laplace approximation</strong> to the integral is the limiting case of AGH quadrature with \\(K = 1\\) (a single quadrature point at the mode). It approximates the log-integrand by a second-order Taylor expansion around the posterior mode \\(\\hat{\\mathbf{b}}_i\\):</p>
                        \\[
                            \\log L_i \\approx \\ell_i(\\hat{\\mathbf{b}}_i) + \\log f(\\hat{\\mathbf{b}}_i) - \\frac{1}{2} \\log |\\hat{\\mathbf{H}}_i| + \\frac{q}{2} \\log(2\\pi).
                        \\]
                        <p>This is equivalent to replacing the exact posterior of \\(\\mathbf{b}_i\\) by a Gaussian approximation centered at the mode with covariance \\(\\hat{\\mathbf{H}}_i^{-1}\\).</p>
                    </div>
                </div>

                <div class="env-block proposition">
                    <div class="env-title">Proposition 12.1 (Laplace Approximation Error)</div>
                    <div class="env-body">
                        <p>The error of the Laplace approximation is \\(O(n_i^{-1})\\) as the cluster size \\(n_i \\to \\infty\\). Specifically, for the marginal log-likelihood:</p>
                        \\[
                            \\log L_i - \\log \\hat{L}_i^{\\text{Lap}} = O(n_i^{-1}).
                        \\]
                        <p>This means the Laplace approximation improves as cluster sizes grow but can be poor for small clusters (e.g., binary data with \\(n_i \\leq 5\\)).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Practical Guidance)</div>
                    <div class="env-body">
                        <p>In practice:</p>
                        <ul>
                            <li><strong>Laplace (AGH-1)</strong>: Fast, scales to large \\(q\\), but can be biased for binary data with small \\(n_i\\). Used by default in <code>lme4::glmer</code>.</li>
                            <li><strong>AGH with \\(K \\geq 7\\)</strong>: More accurate, but cost grows as \\(K^q\\). Practical for \\(q \\leq 2\\). This is the gold standard for scalar random effects.</li>
                            <li><strong>AGH-1 = Laplace</strong>: For crossed random effects or complex models with many random effect dimensions, Laplace may be the only feasible option.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 12.5 (Laplace vs AGH in Practice)</div>
                    <div class="env-body">
                        <p>Consider a logistic random intercept model fitted to data from 30 clinics, each with 5 patients (binary outcome). Using Laplace approximation, the estimated random-effect variance is \\(\\hat{\\sigma}^2_b = 1.82\\). Using AGH with \\(K = 15\\) points, the estimate is \\(\\hat{\\sigma}^2_b = 2.14\\). The Laplace estimate is biased downward by about 15%. This bias is typical for binary data with small cluster sizes. With \\(n_i = 50\\) patients per clinic, the two methods agree to within 1%.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Explain why Gauss-Hermite quadrature with \\(K\\) points is exact for integrands of the form \\(h(b) \\cdot \\phi(b)\\) when \\(h\\) is a polynomial of degree \\(\\leq 2K-1\\). Why is the integrand in a logistic GLMM not polynomial, and what does this imply about the required number of quadrature points?',
                    hint: 'Gauss-Hermite quadrature is constructed so that the weighted sum exactly integrates polynomial functions against the Gaussian kernel. Think about what the logistic function looks like as a function of \\(b\\).',
                    solution: 'Gauss-Hermite quadrature of order \\(K\\) is constructed by choosing nodes \\(z_1, \\ldots, z_K\\) (roots of the \\(K\\)-th Hermite polynomial) and weights \\(w_1, \\ldots, w_K\\) such that \\(\\int p(t) e^{-t^2} dt = \\sum_{k=1}^{K} w_k p(t_k)\\) exactly for any polynomial \\(p\\) of degree \\(\\leq 2K-1\\). This follows from the theory of orthogonal polynomials: the \\(2K\\) free parameters (\\(K\\) nodes + \\(K\\) weights) can match the \\(2K\\) moment conditions. In a logistic GLMM, the integrand \\(h(b) = \\prod_j \\text{logistic}(\\alpha_j + b)^{y_j}[1 - \\text{logistic}(\\alpha_j + b)]^{1-y_j}\\) is a product of sigmoid functions, which are infinitely differentiable but not polynomial (they have a non-trivial Taylor series with infinitely many terms). The approximation error decreases as \\(K\\) increases, but convergence can be slow if the integrand is highly peaked or skewed. Typically, \\(K = 7\\) to \\(K = 25\\) points suffice for logistic random intercept models; adaptive centering dramatically reduces the required \\(K\\).'
                },
                {
                    question: 'Derive the Laplace approximation for the one-dimensional integral \\(I = \\int_{-\\infty}^{\\infty} \\exp[n \\cdot g(b)] db\\), where \\(g(b)\\) has a unique maximum at \\(\\hat{b}\\) with \\(g\'\'(\\hat{b}) < 0\\). Show that \\(I \\approx \\exp[n \\cdot g(\\hat{b})] \\sqrt{2\\pi / [-n \\cdot g\'\'(\\hat{b})]}\\).',
                    hint: 'Expand \\(g(b)\\) to second order around \\(\\hat{b}\\) and recognize the resulting Gaussian integral.',
                    solution: 'Taylor-expand \\(g(b)\\) around the maximum \\(\\hat{b}\\): \\[g(b) \\approx g(\\hat{b}) + \\underbrace{g\'(\\hat{b})}_{=0}(b - \\hat{b}) + \\frac{1}{2}g\'\'(\\hat{b})(b - \\hat{b})^2.\\] Then: \\[I \\approx \\int_{-\\infty}^{\\infty} \\exp\\left[n g(\\hat{b}) + \\frac{n}{2}g\'\'(\\hat{b})(b-\\hat{b})^2\\right] db = \\exp[n g(\\hat{b})] \\int_{-\\infty}^{\\infty} \\exp\\left[-\\frac{|n g\'\'(\\hat{b})|}{2}(b-\\hat{b})^2\\right] db.\\] The integral is a Gaussian integral with variance \\(\\sigma^2 = 1/|n g\'\'(\\hat{b})|\\): \\[\\int_{-\\infty}^{\\infty} \\exp\\left[-\\frac{(b-\\hat{b})^2}{2\\sigma^2}\\right] db = \\sigma \\sqrt{2\\pi} = \\sqrt{\\frac{2\\pi}{|n g\'\'(\\hat{b})|}}.\\] Therefore: \\[I \\approx \\exp[n g(\\hat{b})] \\cdot \\sqrt{\\frac{2\\pi}{-n g\'\'(\\hat{b})}}.\\] The approximation is better when the integrand is well-approximated by a Gaussian, i.e., when \\(n\\) is large (making the peak sharper and the Gaussian approximation more accurate). The error is \\(O(n^{-1})\\) in the log scale.'
                },
                {
                    question: 'A GLMM has random intercepts, random slopes, and random quadratic effects per cluster (\\(q = 3\\)). If you use AGH quadrature with \\(K = 10\\) points per dimension, how many integrand evaluations are needed per cluster? If there are \\(m = 200\\) clusters, what is the total number of evaluations? Discuss when AGH becomes impractical.',
                    hint: 'For a product grid in \\(q\\) dimensions, the total number of nodes is \\(K^q\\).',
                    solution: 'With \\(q = 3\\) dimensions and \\(K = 10\\) points per dimension, the product grid has \\(K^q = 10^3 = 1{,}000\\) nodes per cluster. For \\(m = 200\\) clusters, the total number of evaluations is \\(200 \\times 1{,}000 = 200{,}000\\). Each evaluation requires computing the conditional likelihood (product over all observations in the cluster) and the random effects density, which involves exponentiation and matrix operations. This is still feasible but becomes increasingly expensive in the inner loop of an optimization algorithm that must evaluate the marginal likelihood many times. For \\(q = 5\\), the grid has \\(10^5 = 100{,}000\\) nodes per cluster (\\(200 \\times 100{,}000 = 20{,}000{,}000\\) total), which is at the edge of practicality. For \\(q = 10\\), the grid has \\(10^{10}\\) nodes per cluster, which is completely infeasible. In general, AGH with product grids is practical only for \\(q \\leq 3\\) or \\(q \\leq 4\\) with sparse grids. For larger \\(q\\), the Laplace approximation (\\(K=1\\)) or Monte Carlo methods are necessary.'
                }
            ]
        },

        // =====================================================================
        // SECTION 5: PQL and Its Limitations
        // =====================================================================
        {
            id: 'ch12-sec05',
            title: 'PQL and Its Limitations',
            content: `
                <h2>Penalized Quasi-Likelihood and Its Limitations</h2>

                <div class="env-block intuition">
                    <div class="env-title">A Different Strategy: Avoid the Integral Entirely</div>
                    <div class="env-body">
                        <p>Instead of evaluating or approximating the marginal likelihood integral, <strong>penalized quasi-likelihood (PQL)</strong> takes a fundamentally different approach. It approximates the GLMM by a working linear mixed model at each iteration, sidestepping the integral altogether. This makes PQL computationally very fast, but the approximation can be quite poor in certain settings.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 12.7 (Penalized Quasi-Likelihood)</div>
                    <div class="env-body">
                        <p>The <strong>PQL</strong> estimating equations for a GLMM jointly estimate \\(\\boldsymbol{\\beta}\\) and \\(\\mathbf{b}\\) by maximizing the penalized log quasi-likelihood:</p>
                        \\[
                            Q(\\boldsymbol{\\beta}, \\mathbf{b}) = \\sum_{i=1}^{m} \\sum_{j=1}^{n_i} q(y_{ij}; \\mu_{ij}) - \\frac{1}{2} \\sum_{i=1}^{m} \\mathbf{b}_i^\\top \\mathbf{D}^{-1} \\mathbf{b}_i,
                        \\]
                        <p>where \\(q(y; \\mu) = \\int_y^\\mu \\frac{y - t}{V(t) a(\\phi)} dt\\) is the quasi-log-likelihood, \\(\\mu_{ij} = g^{-1}(\\mathbf{x}_{ij}^\\top \\boldsymbol{\\beta} + \\mathbf{z}_{ij}^\\top \\mathbf{b}_i)\\), and \\(V(\\mu)\\) is the variance function. The penalty term \\(-\\frac{1}{2} \\mathbf{b}_i^\\top \\mathbf{D}^{-1} \\mathbf{b}_i\\) shrinks the random effects toward zero, just as in Henderson's mixed model equations.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 12.8 (PQL Algorithm)</div>
                    <div class="env-body">
                        <p>The PQL algorithm proceeds by iterating between two steps:</p>
                        <ol>
                            <li><strong>Linearize:</strong> Construct a working response and working weights. Given current estimates \\(\\hat{\\boldsymbol{\\beta}}\\) and \\(\\hat{\\mathbf{b}}\\), form the pseudo-data:
                            \\[
                                \\tilde{y}_{ij} = \\hat{\\eta}_{ij} + (y_{ij} - \\hat{\\mu}_{ij}) g'(\\hat{\\mu}_{ij}),
                            \\]
                            with working weights \\(w_{ij} = [V(\\hat{\\mu}_{ij}) \\{g'(\\hat{\\mu}_{ij})\\}^2]^{-1}\\).</li>
                            <li><strong>Fit an LMM:</strong> Fit the working linear mixed model \\(\\tilde{y}_{ij} = \\mathbf{x}_{ij}^\\top \\boldsymbol{\\beta} + \\mathbf{z}_{ij}^\\top \\mathbf{b}_i + \\varepsilon_{ij}\\) with \\(\\text{Var}(\\varepsilon_{ij}) = w_{ij}^{-1} a(\\phi)\\) and \\(\\mathbf{b}_i \\sim N(\\mathbf{0}, \\mathbf{D})\\).</li>
                        </ol>
                        <p>Iterate until convergence. This is sometimes called iteratively reweighted REML.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Connection to IRLS)</div>
                    <div class="env-body">
                        <p>PQL is the natural extension of IRLS (iteratively reweighted least squares) from GLMs to GLMMs. Just as IRLS linearizes a GLM around current parameter estimates and solves a weighted least squares problem, PQL linearizes the GLMM and solves a weighted linear mixed model at each step. The key difference is that each LMM fit also estimates the variance components \\(\\mathbf{D}\\) (typically via REML).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 12.3 (Bias of PQL)</div>
                    <div class="env-body">
                        <p>PQL does not maximize a proper likelihood. The estimator is consistent but can exhibit substantial finite-sample bias in the following settings:</p>
                        <ol>
                            <li><strong>Binary outcomes:</strong> PQL underestimates variance components \\(\\sigma^2_b\\) and can attenuate fixed effects \\(\\boldsymbol{\\beta}\\), especially when cluster sizes are small or the true \\(\\sigma^2_b\\) is large.</li>
                            <li><strong>Small cluster sizes:</strong> When \\(n_i \\leq 5\\), the linearization is poor because the working response is far from Gaussian.</li>
                            <li><strong>Large random-effect variance:</strong> When \\(\\sigma^2_b > 1\\) (on the logit scale), the Taylor approximation underlying PQL deteriorates.</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 12.6 (PQL Bias in Binary Data)</div>
                    <div class="env-body">
                        <p>Breslow and Clayton (1993) showed through simulation that for a logistic random intercept model with \\(\\sigma_b = 1\\), \\(m = 50\\) clusters of size \\(n_i = 4\\):</p>
                        <ul>
                            <li>PQL underestimates \\(\\sigma^2_b\\) by 30-40%.</li>
                            <li>Fixed effects are attenuated by 10-20%.</li>
                            <li>AGH quadrature with \\(K = 20\\) points gives nearly unbiased estimates.</li>
                        </ul>
                        <p>The bias worsens for larger \\(\\sigma_b\\) and smaller \\(n_i\\). For count data (Poisson GLMMs), PQL performs much better because the working response more closely resembles a Gaussian.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (When Is PQL Acceptable?)</div>
                    <div class="env-body">
                        <p>Despite its limitations, PQL remains useful in several scenarios:</p>
                        <ul>
                            <li><strong>Poisson and other count data GLMMs:</strong> The bias is typically small.</li>
                            <li><strong>Exploratory analyses:</strong> As a quick starting point before refining with AGH or MCMC.</li>
                            <li><strong>Complex random-effect structures:</strong> When \\(q\\) is large and AGH is infeasible, PQL may be the only practical option (though MCMC should be considered).</li>
                            <li><strong>Large cluster sizes:</strong> When \\(n_i \\geq 20\\), the linearization approximation is adequate even for binary data.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">PQL Does Not Produce a True Likelihood</div>
                    <div class="env-body">
                        <p>Because PQL does not maximize a proper likelihood, standard likelihood-based model comparison tools (AIC, BIC, likelihood ratio tests) are <strong>not valid</strong> for PQL fits. This is a major practical limitation. If you need to compare nested GLMMs, you should use a method that provides a proper (approximate) marginal likelihood, such as Laplace or AGH.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'In the PQL algorithm, derive the working response \\(\\tilde{y}_{ij}\\) and working weight \\(w_{ij}\\) for a logistic random intercept model. Start from the linearization \\(g(\\mu_{ij}) \\approx g(\\hat{\\mu}_{ij}) + g\'(\\hat{\\mu}_{ij})(\\mu_{ij} - \\hat{\\mu}_{ij})\\).',
                    hint: 'For the logit link, \\(g(\\mu) = \\log(\\mu/(1-\\mu))\\), so \\(g\'(\\mu) = 1/[\\mu(1-\\mu)]\\). The variance function is \\(V(\\mu) = \\mu(1-\\mu)\\).',
                    solution: 'The linearization gives: \\[\\text{logit}(\\mu_{ij}) \\approx \\text{logit}(\\hat{\\mu}_{ij}) + \\frac{1}{\\hat{\\mu}_{ij}(1-\\hat{\\mu}_{ij})}(\\mu_{ij} - \\hat{\\mu}_{ij}).\\] Since \\(\\text{logit}(\\mu_{ij}) = \\eta_{ij} = \\mathbf{x}_{ij}^\\top \\boldsymbol{\\beta} + b_i\\), we rearrange: \\[\\mu_{ij} \\approx \\hat{\\mu}_{ij} + \\hat{\\mu}_{ij}(1-\\hat{\\mu}_{ij})(\\eta_{ij} - \\hat{\\eta}_{ij}).\\] The working response is obtained by replacing \\(\\mu_{ij}\\) with \\(y_{ij}\\): \\[\\tilde{y}_{ij} = \\hat{\\eta}_{ij} + \\frac{y_{ij} - \\hat{\\mu}_{ij}}{\\hat{\\mu}_{ij}(1-\\hat{\\mu}_{ij})}.\\] Since \\(y_{ij} \\in \\{0,1\\}\\) and \\(\\hat{\\mu}_{ij} = \\hat{p}_{ij}\\), this simplifies to: if \\(y_{ij}=1\\), \\(\\tilde{y}_{ij} = \\hat{\\eta}_{ij} + 1/(\\hat{p}_{ij})\\cdot(1-\\hat{p}_{ij})/(1-\\hat{p}_{ij}) = \\hat{\\eta}_{ij} + (1-\\hat{p}_{ij})/[\\hat{p}_{ij}(1-\\hat{p}_{ij})] = \\hat{\\eta}_{ij} + 1/\\hat{p}_{ij}\\). Wait, more carefully: \\(\\tilde{y}_{ij} = \\hat{\\eta}_{ij} + (y_{ij} - \\hat{p}_{ij})/[\\hat{p}_{ij}(1-\\hat{p}_{ij})]\\). The working weight is: \\[w_{ij} = \\frac{1}{V(\\hat{\\mu}_{ij})[g\'(\\hat{\\mu}_{ij})]^2} = \\frac{1}{\\hat{p}_{ij}(1-\\hat{p}_{ij}) \\cdot [\\hat{p}_{ij}(1-\\hat{p}_{ij})]^{-2}} = \\hat{p}_{ij}(1-\\hat{p}_{ij}).\\] So the PQL working model treats \\(\\tilde{y}_{ij}\\) as approximately normal with mean \\(\\eta_{ij}\\) and variance \\(1/w_{ij} = 1/[\\hat{p}_{ij}(1-\\hat{p}_{ij})]\\).'
                },
                {
                    question: 'Explain intuitively why PQL bias is worse for binary data than for count data. Consider what happens to the working response \\(\\tilde{y}_{ij}\\) when \\(y_{ij} \\in \\{0,1\\}\\) and \\(\\hat{p}_{ij}\\) is near 0 or 1.',
                    hint: 'Think about how well a Gaussian approximation captures the behavior of binary vs. Poisson data. Also consider the range of possible working responses.',
                    solution: 'For binary data, the working response \\(\\tilde{y}_{ij} = \\hat{\\eta}_{ij} + (y_{ij} - \\hat{p}_{ij})/[\\hat{p}_{ij}(1-\\hat{p}_{ij})]\\) can take extreme values. When \\(\\hat{p}_{ij}\\) is close to 0 and \\(y_{ij} = 1\\), the adjustment term \\((1-\\hat{p}_{ij})/[\\hat{p}_{ij}(1-\\hat{p}_{ij})] = 1/\\hat{p}_{ij}\\) becomes very large. Similarly, when \\(\\hat{p}_{ij}\\) is close to 1 and \\(y_{ij} = 0\\), \\(\\tilde{y}_{ij}\\) becomes very negative. These extreme pseudo-observations violate the Gaussian assumption of the working LMM, making the linearization poor. Furthermore, binary data can only take two values (0 and 1), which is about as far from continuous/Gaussian as possible, so the first-order Taylor approximation loses accuracy. For Poisson count data, the working response \\(\\tilde{y}_{ij} = \\hat{\\eta}_{ij} + (y_{ij} - \\hat{\\mu}_{ij})/\\hat{\\mu}_{ij}\\) (with log link) is better behaved because: (1) counts can take many values, making the distribution more nearly continuous; (2) for moderate-to-large means \\(\\hat{\\mu}_{ij}\\), the Poisson distribution is approximately Gaussian by the CLT; and (3) the variance function \\(V(\\mu) = \\mu\\) grows with the mean, so the working weights are more stable. The net effect is that the linearization in PQL is a much better approximation for count data than for binary data.'
                }
            ]
        },

        // =====================================================================
        // SECTION 6: Subject-Specific vs Population-Averaged Effects
        // =====================================================================
        {
            id: 'ch12-sec06',
            title: 'Subject-Specific vs Population-Averaged Effects',
            content: `
                <h2>Subject-Specific vs Population-Averaged Effects</h2>

                <div class="env-block intuition">
                    <div class="env-title">Two Valid but Different Interpretations</div>
                    <div class="env-body">
                        <p>One of the most important conceptual distinctions in GLMMs is between <strong>subject-specific (conditional)</strong> and <strong>population-averaged (marginal)</strong> effects. In linear models these coincide, but in nonlinear models (like logistic regression) they are fundamentally different quantities, answering different scientific questions.</p>
                        <p>Consider asking: "What is the effect of a new drug on the probability of recovery?" This can mean:</p>
                        <ul>
                            <li><strong>Subject-specific:</strong> For a given patient (with a specific \\(b_i\\)), how does the drug change their probability of recovery?</li>
                            <li><strong>Population-averaged:</strong> Across the entire population of patients (averaging over all \\(b_i\\)), how does the drug change the average probability of recovery?</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 12.9 (Subject-Specific Effects)</div>
                    <div class="env-body">
                        <p>In a logistic GLMM \\(\\text{logit}(p_{ij}) = \\beta_0 + \\beta_1 x_{ij} + b_i\\), the <strong>subject-specific (conditional) effect</strong> of a one-unit increase in \\(x\\) is:</p>
                        \\[
                            \\log \\frac{p_{ij}(x+1) / [1-p_{ij}(x+1)]}{p_{ij}(x)/[1-p_{ij}(x)]} = \\beta_1,
                        \\]
                        <p>regardless of the value of \\(b_i\\). Thus \\(\\exp(\\beta_1)\\) is the <strong>conditional odds ratio</strong>, interpreted as the odds ratio for a specific subject (or within a specific cluster), holding the random effect constant.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 12.10 (Population-Averaged Effects)</div>
                    <div class="env-body">
                        <p>The <strong>population-averaged (marginal)</strong> probability is obtained by integrating over the random effects:</p>
                        \\[
                            \\bar{p}(x) = E_{b}[p(x, b)] = \\int \\text{logistic}(\\beta_0 + \\beta_1 x + b) \\, f(b) \\, db.
                        \\]
                        <p>The population-averaged effect of \\(x\\) is then the change in \\(\\bar{p}(x)\\), or equivalently the marginal log-odds ratio. This is what a <strong>marginal model</strong> (such as a GEE model) directly estimates.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 12.4 (Attenuation of Marginal Effects)</div>
                    <div class="env-body">
                        <p>For a logistic random intercept model with \\(b_i \\sim N(0, \\sigma^2_b)\\), the marginal coefficients are attenuated relative to the conditional coefficients:</p>
                        \\[
                            \\beta_k^{\\text{marg}} \\approx \\frac{\\beta_k}{\\sqrt{1 + c^2 \\sigma^2_b}},
                        \\]
                        <p>where \\(c = 16\\sqrt{3}/(15\\pi) \\approx 0.5880\\) for the logistic distribution. This approximation (due to Zeger, Liang, and Albert, 1988) arises from the fact that averaging a logistic curve over a Gaussian random effect produces a curve that is similar in shape but less steep.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Sketch of Proof</div>
                    <div class="env-body">
                        <p>The marginal probability is \\(\\bar{p}(x) = \\int \\text{logistic}(\\beta_0 + \\beta_1 x + b) \\phi(b; 0, \\sigma^2_b) db\\). For the probit link, this integral yields \\(\\Phi[(\\beta_0 + \\beta_1 x)/\\sqrt{1+\\sigma^2_b}]\\) exactly. For the logit link, we approximate \\(\\text{logistic}(u) \\approx \\Phi(cu)\\) where \\(c = 16\\sqrt{3}/(15\\pi)\\). Then:</p>
                        \\[
                            \\bar{p}(x) \\approx \\int \\Phi[c(\\beta_0 + \\beta_1 x + b)] \\phi(b; 0, \\sigma^2_b) db = \\Phi\\left[\\frac{c(\\beta_0 + \\beta_1 x)}{\\sqrt{1 + c^2\\sigma^2_b}}\\right] \\approx \\text{logistic}\\left(\\frac{\\beta_0 + \\beta_1 x}{\\sqrt{1 + c^2\\sigma^2_b}}\\right).
                        \\]
                        <p>Thus the marginal logistic curve has coefficients \\(\\beta_k^{\\text{marg}} \\approx \\beta_k / \\sqrt{1 + c^2 \\sigma^2_b}\\), which are strictly smaller in magnitude than the conditional coefficients.</p>
                        <div class="qed">∎</div>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 12.7 (Numerical Illustration)</div>
                    <div class="env-body">
                        <p>Suppose a logistic random intercept model yields \\(\\hat{\\beta}_1 = 1.5\\) (conditional log-odds ratio) and \\(\\hat{\\sigma}_b = 1.2\\). The conditional odds ratio is \\(\\exp(1.5) = 4.48\\). The approximate marginal coefficient is:</p>
                        \\[
                            \\beta_1^{\\text{marg}} \\approx \\frac{1.5}{\\sqrt{1 + 0.5880^2 \\times 1.44}} = \\frac{1.5}{\\sqrt{1.498}} = \\frac{1.5}{1.224} \\approx 1.225.
                        \\]
                        <p>The marginal odds ratio is \\(\\exp(1.225) = 3.40\\), notably smaller than the conditional odds ratio of 4.48. This is not a contradiction: the two quantities answer different questions. The conditional effect says "for a specific cluster, a one-unit increase in \\(x\\) multiplies the odds by 4.48." The marginal effect says "across all clusters, a one-unit increase in \\(x\\) multiplies the average odds by about 3.40."</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Why the Difference?)</div>
                    <div class="env-body">
                        <p>The attenuation arises because the logistic function is <strong>concave</strong> for \\(p > 0.5\\) and <strong>convex</strong> for \\(p < 0.5\\). By Jensen's inequality, averaging a nonlinear function over a distribution of random effects does not yield the function evaluated at the average. In linear models, \\(E[X\\beta + Zb] = X\\beta\\) (since \\(E[b] = 0\\)), so conditional and marginal effects coincide. The nonlinearity of the link function is what drives the wedge between them.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Which to Report?)</div>
                    <div class="env-body">
                        <p>The choice depends on the scientific question:</p>
                        <ul>
                            <li><strong>Subject-specific effects</strong> are appropriate when the interest is in how a treatment affects a particular individual or cluster (e.g., "How much does Drug A improve this patient's odds of recovery?").</li>
                            <li><strong>Population-averaged effects</strong> are appropriate for policy or public health questions about the average effect across the population (e.g., "How much would a nationwide vaccination program reduce infection rates?").</li>
                        </ul>
                        <p>GLMMs provide subject-specific estimates directly; marginal effects can be derived by numerical integration or the approximation above. GEE models (generalized estimating equations) directly provide population-averaged estimates but do not model the random effects distribution.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch12-conditional-vs-marginal',
                    title: 'Conditional vs Marginal Logistic Curves',
                    description: 'Compare subject-specific (conditional) logistic curves for different clusters with the population-averaged (marginal) curve. As between-cluster variance increases, the marginal curve becomes flatter (attenuated) while each conditional curve remains steep.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 600, height: 420, scale: 1, originX: 0, originY: 0 });

                        var beta0 = 0.0;
                        var beta1 = 1.5;
                        var sigmaB = 1.0;

                        function logistic(x) { return 1 / (1 + Math.exp(-x)); }

                        function draw() {
                            var ctx = viz.ctx;
                            viz.clear();

                            var leftM = 65;
                            var rightM = 25;
                            var topM = 45;
                            var botM = 55;
                            var plotW = viz.width - leftM - rightM;
                            var plotH = viz.height - topM - botM;

                            var xMin = -5;
                            var xMax = 5;
                            var steps = 200;

                            function toX(val) { return leftM + (val - xMin) / (xMax - xMin) * plotW; }
                            function toY(p) { return topM + plotH - p * plotH; }

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Conditional vs Marginal Logistic Curves', viz.width / 2, 18);
                            ctx.font = '11px sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            var c = 16 * Math.sqrt(3) / (15 * Math.PI);
                            var attFactor = 1 / Math.sqrt(1 + c * c * sigmaB * sigmaB);
                            ctx.fillText('beta1 = ' + beta1.toFixed(1) + ',  sigma_b = ' + sigmaB.toFixed(1) + ',  attenuation factor = ' + attFactor.toFixed(3), viz.width / 2, 36);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(leftM, topM);
                            ctx.lineTo(leftM, topM + plotH);
                            ctx.lineTo(leftM + plotW, topM + plotH);
                            ctx.stroke();

                            // X axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px sans-serif';
                            ctx.textAlign = 'center';
                            for (var t = -4; t <= 4; t += 2) {
                                var px = toX(t);
                                ctx.fillText(t.toString(), px, topM + plotH + 16);
                                ctx.beginPath();
                                ctx.moveTo(px, topM + plotH);
                                ctx.lineTo(px, topM + plotH + 4);
                                ctx.stroke();
                            }
                            ctx.fillText('x (covariate)', leftM + plotW / 2, topM + plotH + 38);

                            // Y axis labels
                            ctx.textAlign = 'right';
                            for (var p = 0; p <= 1.01; p += 0.25) {
                                var py = toY(p);
                                ctx.fillText(p.toFixed(2), leftM - 8, py + 4);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(leftM, py);
                                ctx.lineTo(leftM + plotW, py);
                                ctx.stroke();
                            }

                            // Y axis label
                            ctx.save();
                            ctx.translate(14, topM + plotH / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.textAlign = 'center';
                            ctx.fillText('P(Y=1)', 0, 0);
                            ctx.restore();

                            // Draw conditional curves for several random effect values
                            var bValues = [-2, -1, -0.5, 0, 0.5, 1, 2];
                            var clusterColors = ['rgba(88,166,255,0.25)', 'rgba(88,166,255,0.35)', 'rgba(88,166,255,0.45)', 'rgba(88,166,255,0.7)', 'rgba(88,166,255,0.45)', 'rgba(88,166,255,0.35)', 'rgba(88,166,255,0.25)'];

                            for (var ci = 0; ci < bValues.length; ci++) {
                                var bi = bValues[ci] * sigmaB;
                                ctx.strokeStyle = clusterColors[ci];
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (var s = 0; s <= steps; s++) {
                                    var x = xMin + (xMax - xMin) * s / steps;
                                    var p = logistic(beta0 + beta1 * x + bi);
                                    var px = toX(x);
                                    var py = toY(p);
                                    if (s === 0) ctx.moveTo(px, py);
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            }

                            // Compute and draw marginal curve (numerical integration)
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            var nQuad = 51;
                            for (var s = 0; s <= steps; s++) {
                                var x = xMin + (xMax - xMin) * s / steps;
                                // Numerical integration over b
                                var pMarg = 0;
                                var bLow = -4 * sigmaB;
                                var bHigh = 4 * sigmaB;
                                if (sigmaB < 0.01) {
                                    pMarg = logistic(beta0 + beta1 * x);
                                } else {
                                    var dbStep = (bHigh - bLow) / nQuad;
                                    for (var k = 0; k <= nQuad; k++) {
                                        var bk = bLow + k * dbStep;
                                        var wt = (k === 0 || k === nQuad) ? 0.5 : 1.0;
                                        pMarg += wt * logistic(beta0 + beta1 * x + bk) * VizEngine.normalPDF(bk, 0, sigmaB) * dbStep;
                                    }
                                }
                                var px = toX(x);
                                var py = toY(pMarg);
                                if (s === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Draw the approximate marginal curve (Zeger et al)
                            var margBeta0 = beta0 * attFactor;
                            var margBeta1 = beta1 * attFactor;
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            for (var s = 0; s <= steps; s++) {
                                var x = xMin + (xMax - xMin) * s / steps;
                                var p = logistic(margBeta0 + margBeta1 * x);
                                var px = toX(x);
                                var py = toY(p);
                                if (s === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Legend
                            var legX = leftM + plotW - 190;
                            var legY = topM + 10;

                            ctx.fillStyle = 'rgba(12,12,32,0.85)';
                            ctx.fillRect(legX - 5, legY - 5, 195, 68);

                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(legX, legY + 8);
                            ctx.lineTo(legX + 25, legY + 8);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '11px sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Conditional curves (each b_i)', legX + 30, legY + 12);

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(legX, legY + 28);
                            ctx.lineTo(legX + 25, legY + 28);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('Marginal (exact integration)', legX + 30, legY + 32);

                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(legX, legY + 48);
                            ctx.lineTo(legX + 25, legY + 48);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('Marginal (Zeger approx)', legX + 30, legY + 52);
                        }

                        draw();

                        VizEngine.createSlider(controls, 'beta_1 (conditional slope)', 0.5, 3.0, beta1, 0.1, function(v) {
                            beta1 = v;
                            draw();
                        });

                        VizEngine.createSlider(controls, 'sigma_b (between-cluster SD)', 0.0, 3.0, sigmaB, 0.1, function(v) {
                            sigmaB = v;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A logistic random intercept model for hospital readmission yields \\(\\hat{\\beta}_1 = 0.80\\) (log-odds ratio for a treatment indicator) and \\(\\hat{\\sigma}_b = 1.5\\). (a) Compute the conditional odds ratio. (b) Compute the approximate marginal coefficient using the Zeger-Liang-Albert formula and the corresponding marginal odds ratio. (c) Interpret both quantities in context.',
                    hint: 'Use \\(c = 16\\sqrt{3}/(15\\pi) \\approx 0.5880\\) and the formula \\(\\beta_1^{\\text{marg}} \\approx \\beta_1/\\sqrt{1 + c^2 \\sigma^2_b}\\).',
                    solution: '(a) The conditional odds ratio is \\(\\exp(0.80) = 2.226\\). (b) \\(c^2 \\sigma^2_b = 0.5880^2 \\times 2.25 = 0.3457 \\times 2.25 = 0.778\\). So \\(\\beta_1^{\\text{marg}} \\approx 0.80/\\sqrt{1 + 0.778} = 0.80/\\sqrt{1.778} = 0.80/1.333 = 0.600\\). The marginal odds ratio is \\(\\exp(0.600) = 1.822\\). (c) The conditional odds ratio of 2.23 means: within a given hospital, patients receiving the treatment have 2.23 times the odds of readmission compared to untreated patients. The marginal odds ratio of 1.82 means: across the entire population of hospitals, the average odds of readmission for treated patients is 1.82 times that of untreated patients. The marginal effect is smaller because averaging the nonlinear logistic curve over the hospital-level heterogeneity flattens the curve, attenuating the coefficient.'
                },
                {
                    question: 'Prove that in a linear mixed model \\(Y_{ij} = \\beta_0 + \\beta_1 x_{ij} + b_i + \\varepsilon_{ij}\\), the conditional and marginal effects of \\(x\\) are identical. That is, show that \\(E(Y_{ij} \\mid x_{ij}, b_i)/\\partial x_{ij} = \\partial E(Y_{ij} \\mid x_{ij})/\\partial x_{ij}\\).',
                    hint: 'Use the linearity of expectation and the fact that \\(E(b_i) = 0\\).',
                    solution: 'The conditional mean is: \\[E(Y_{ij} \\mid x_{ij}, b_i) = \\beta_0 + \\beta_1 x_{ij} + b_i.\\] So \\(\\partial E(Y_{ij} \\mid x_{ij}, b_i)/\\partial x_{ij} = \\beta_1\\). The marginal mean is: \\[E(Y_{ij} \\mid x_{ij}) = E_{b_i}[E(Y_{ij} \\mid x_{ij}, b_i)] = E_{b_i}[\\beta_0 + \\beta_1 x_{ij} + b_i] = \\beta_0 + \\beta_1 x_{ij} + E(b_i) = \\beta_0 + \\beta_1 x_{ij}.\\] So \\(\\partial E(Y_{ij} \\mid x_{ij})/\\partial x_{ij} = \\beta_1\\). Both derivatives equal \\(\\beta_1\\), confirming that conditional and marginal effects coincide. This is a direct consequence of the linearity of the model: the identity link function is linear, so \\(E[g^{-1}(\\eta + b)] = g^{-1}(\\eta + E[b]) = g^{-1}(\\eta)\\) when \\(g^{-1}\\) is the identity and \\(E[b] = 0\\). For nonlinear links (logit, log), Jensen\'s inequality implies \\(E[g^{-1}(\\eta + b)] \\neq g^{-1}(\\eta)\\), creating the wedge between conditional and marginal effects.'
                }
            ]
        }
    ]
});
