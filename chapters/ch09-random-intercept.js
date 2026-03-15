window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch09',
    number: 9,
    title: 'Random Intercept Models',
    subtitle: 'Introduction to Mixed Effects',
    sections: [
        // ===== Section 1: Why Mixed Effects? =====
        {
            id: 'ch09-sec01',
            title: 'Why Mixed Effects? Clustered and Longitudinal Data',
            content: `
                <div class="env-block roadmap">
                    <div class="env-title">Chapter Overview</div>
                    <div class="env-body">
                        <p>In many real-world studies, observations are not independent. Students are nested within schools, patients within hospitals, repeated measurements within subjects. Standard linear models assume independent errors, and violating this assumption leads to incorrect standard errors and misleading inference. <strong>Mixed effects models</strong> provide a principled framework for handling such dependence by introducing random effects that capture unobserved heterogeneity at the group level.</p>
                        <p>This chapter introduces the random intercept model, the simplest and most widely used mixed effects model. We cover estimation via ML and REML, the concept of shrinkage through Best Linear Unbiased Predictors (BLUPs), the intraclass correlation coefficient (ICC), and diagnostics for assessing model fit.</p>
                    </div>
                </div>

                <h2>Why Mixed Effects? Clustered and Longitudinal Data</h2>

                <p>Consider a study measuring reading scores of students across multiple schools. Each school has its own culture, resources, and teaching quality. If we fit a standard linear regression ignoring school membership, we implicitly assume that all variation in scores is at the individual level. But students within the same school are likely more similar to each other than students from different schools. This within-group correlation violates the independence assumption of ordinary least squares.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 9.1 (Clustered Data)</div>
                    <div class="env-body">
                        <p>Data are said to be <strong>clustered</strong> (or <strong>hierarchical</strong>) when observations are grouped into units such that observations within the same group are correlated. Examples include:</p>
                        <ul>
                            <li>Students within schools (educational research)</li>
                            <li>Patients within hospitals (clinical trials)</li>
                            <li>Employees within firms (organizational studies)</li>
                            <li>Measurements within subjects over time (longitudinal studies)</li>
                        </ul>
                        <p>Let \\(y_{ij}\\) denote the \\(j\\)-th observation in group \\(i\\), where \\(i = 1, \\ldots, m\\) and \\(j = 1, \\ldots, n_i\\). The total sample size is \\(N = \\sum_{i=1}^m n_i\\).</p>
                    </div>
                </div>

                <h3>The Problem with Ignoring Clustering</h3>

                <p>When we ignore clustering and fit a pooled OLS model, two problems arise:</p>

                <p><strong>1. Underestimated standard errors.</strong> If within-group correlation is positive (as it usually is), the effective sample size is smaller than \\(N\\). Pooled OLS treats all \\(N\\) observations as independent, leading to standard errors that are too small and confidence intervals that are too narrow. This inflates Type I error rates.</p>

                <p><strong>2. Inability to separate variance components.</strong> Total variation in the outcome has two sources: between-group variation (differences across group means) and within-group variation (differences among individuals within the same group). Pooled OLS conflates these two sources, preventing us from understanding the multilevel structure of the data.</p>

                <div class="env-block example">
                    <div class="env-title">Example 9.1 (Ignoring School Effects)</div>
                    <div class="env-body">
                        <p>Suppose we regress student reading scores on a treatment indicator (new curriculum vs. standard). If the treatment was assigned at the school level (some schools adopted the new curriculum, others did not), then the effective units of analysis are schools, not students. With 10 schools and 30 students per school, OLS sees \\(N = 300\\) observations. But the actual information about the treatment effect comes from comparing 10 school-level averages. OLS standard errors based on \\(N = 300\\) dramatically understate uncertainty.</p>
                    </div>
                </div>

                <h3>Three Approaches to Clustered Data</h3>

                <p>Before introducing mixed effects models, it is useful to contrast three common strategies:</p>

                <div class="env-block remark">
                    <div class="env-title">Remark 9.1 (Complete Pooling, No Pooling, Partial Pooling)</div>
                    <div class="env-body">
                        <p><strong>Complete pooling</strong>: Fit a single regression ignoring groups. This is efficient but biased if group effects exist, and inference is invalid due to correlated residuals.</p>
                        <p><strong>No pooling</strong>: Fit separate regressions for each group, or include group indicator (dummy) variables as fixed effects. This captures group heterogeneity but is wasteful for groups with small sample sizes (noisy estimates), cannot generalize to new groups, and consumes many degrees of freedom.</p>
                        <p><strong>Partial pooling (mixed effects)</strong>: Model group effects as random variables drawn from a distribution. Group-level estimates are "shrunk" toward the grand mean, with the degree of shrinkage depending on group sample size and the relative magnitudes of within-group and between-group variance. This borrows strength across groups and provides more stable estimates, especially for small groups.</p>
                    </div>
                </div>

                <h3>Between-Group and Within-Group Variation</h3>

                <p>The visualization below shows simulated longitudinal data. Each colored line represents one subject's trajectory over time. Notice how the lines vary in their vertical position (between-subject variation in intercepts) while also showing variation around each subject's trajectory (within-subject variation). A mixed effects model decomposes total variation into these two components.</p>
            `,
            visualizations: [
                {
                    id: 'ch09-spaghetti-plot',
                    title: 'Spaghetti Plot: Within-Group and Between-Group Variation',
                    description: 'Simulated longitudinal data showing individual trajectories. Adjust between-group variance to see how group means spread apart, and within-group variance to see how noisy each trajectory becomes.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400,
                            scale: 50, originX: 70, originY: 350
                        });

                        var nGroups = 8;
                        var nPerGroup = 6;
                        var sigmaB = 1.5;
                        var sigmaW = 0.6;
                        var beta0 = 2.0;
                        var beta1 = 0.5;
                        var groupColors = [
                            viz.colors.blue, viz.colors.teal, viz.colors.orange,
                            viz.colors.green, viz.colors.purple, viz.colors.red,
                            viz.colors.yellow, viz.colors.pink
                        ];

                        // Generate seeded random data
                        function seededRandom(seed) {
                            var x = Math.sin(seed) * 10000;
                            return x - Math.floor(x);
                        }

                        function generateData(sB, sW) {
                            var data = [];
                            for (var i = 0; i < nGroups; i++) {
                                var u_i = (seededRandom(i * 137 + 42) - 0.5) * 2 * sB * 1.5;
                                var groupData = [];
                                for (var j = 0; j < nPerGroup; j++) {
                                    var t = j * (8 / (nPerGroup - 1));
                                    var noise = (seededRandom(i * 1000 + j * 17 + 7) - 0.5) * 2 * sW * 1.2;
                                    var y = beta0 + u_i + beta1 * t + noise;
                                    groupData.push({ t: t, y: y });
                                }
                                data.push({ intercept: u_i, points: groupData });
                            }
                            return data;
                        }

                        function draw(sB, sW) {
                            viz.clear();

                            // Custom axes
                            var ctx = viz.ctx;
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            // x-axis
                            var xAxisScreenY = viz.originY;
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, xAxisScreenY);
                            ctx.lineTo(viz.width - 20, xAxisScreenY);
                            ctx.stroke();
                            // y-axis
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, 20);
                            ctx.lineTo(viz.originX, viz.originY);
                            ctx.stroke();

                            // Tick marks on x-axis
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var tx = 0; tx <= 8; tx += 2) {
                                var sxTick = viz.toScreen(tx, 0);
                                ctx.fillText(tx.toString(), sxTick[0], sxTick[1] + 4);
                            }
                            // Tick marks on y-axis
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var ty = 0; ty <= 6; ty += 1) {
                                var syTick = viz.toScreen(0, ty);
                                ctx.fillText(ty.toString(), syTick[0] - 6, syTick[1]);
                            }

                            // Axis labels
                            viz.screenText('Time', viz.width / 2, viz.height - 5, viz.colors.text, 13, 'center', 'bottom');
                            ctx.save();
                            ctx.translate(15, viz.height / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Response', 0, 0);
                            ctx.restore();

                            var data = generateData(sB, sW);

                            // Grand mean line
                            viz.drawSegment(0, beta0, 8, beta0 + beta1 * 8, viz.colors.white, 2, true);

                            // Draw each group
                            for (var i = 0; i < nGroups; i++) {
                                var group = data[i];
                                var col = groupColors[i];
                                // Connect points with lines
                                for (var j = 0; j < group.points.length - 1; j++) {
                                    var p1 = group.points[j];
                                    var p2 = group.points[j + 1];
                                    viz.drawSegment(p1.t, p1.y, p2.t, p2.y, col, 1.5);
                                }
                                // Draw points
                                for (var j = 0; j < group.points.length; j++) {
                                    var p = group.points[j];
                                    viz.drawPoint(p.t, p.y, col, null, 3);
                                }
                            }

                            // Legend
                            viz.screenText('--- Grand mean', viz.width - 100, 25, viz.colors.white, 11, 'center');
                            viz.screenText('Between-group var: ' + sB.toFixed(1), viz.width - 100, 42, viz.colors.teal, 11, 'center');
                            viz.screenText('Within-group var: ' + sW.toFixed(1), viz.width - 100, 57, viz.colors.orange, 11, 'center');
                        }

                        draw(sigmaB, sigmaW);

                        VizEngine.createSlider(controls, 'Between-group SD', 0.1, 3.0, sigmaB, 0.1, function(val) {
                            sigmaB = val;
                            draw(sigmaB, sigmaW);
                        });

                        VizEngine.createSlider(controls, 'Within-group SD', 0.1, 2.0, sigmaW, 0.1, function(val) {
                            sigmaW = val;
                            draw(sigmaB, sigmaW);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A researcher studies the effect of a professional development program on teacher effectiveness scores. The program was implemented at the district level: 15 districts adopted the program and 15 did not. Within each district, 20 teachers were observed. The researcher runs a pooled OLS regression of effectiveness on a program indicator, obtaining a highly significant p-value (p < 0.001). Explain why this result may be misleading, and describe what would be a more appropriate analysis.',
                    hint: 'Think about what the effective sample size is when treatment is assigned at the district level.',
                    solution: 'The treatment was assigned at the district level, so teachers within the same district share the treatment status. With positive intra-district correlation, the effective sample size for assessing the treatment effect is closer to 30 (the number of districts) than 600 (the number of teachers). Pooled OLS treats all 600 observations as independent, dramatically underestimating the standard error of the treatment coefficient. The p-value is therefore anti-conservative, potentially leading to a false positive. A more appropriate analysis would use a mixed effects model with random district intercepts, or alternatively, aggregate the data to district-level means and perform a two-sample t-test comparing the 15 treatment districts to the 15 control districts. The mixed effects approach is preferred because it can also include teacher-level covariates and handles unequal cluster sizes naturally.'
                },
                {
                    question: 'Consider longitudinal data where \\(y_{ij}\\) is the blood pressure of patient \\(i\\) at visit \\(j\\), for \\(i = 1, \\ldots, 50\\) patients and \\(j = 1, \\ldots, 4\\) quarterly visits. Explain what "between-patient variation" and "within-patient variation" mean in this context, and give a clinical interpretation of each.',
                    hint: 'Between-patient variation captures how different patients are from each other on average; within-patient variation captures how much each patient fluctuates over time.',
                    solution: 'Between-patient variation (\\(\\sigma_u^2\\)) reflects the spread of patients\' average blood pressure levels across the population. Clinically, this captures the fact that different patients have different baseline blood pressures due to genetics, lifestyle, chronic conditions, and other stable individual characteristics. If \\(\\sigma_u^2\\) is large, patients are quite heterogeneous in their typical blood pressure levels. Within-patient variation (\\(\\sigma_e^2\\)) reflects how much an individual patient\'s blood pressure fluctuates from visit to visit around their own mean. Clinically, this captures transient factors such as daily stress, diet, physical activity before measurement, measurement error, and acute illness. If \\(\\sigma_e^2\\) is large relative to \\(\\sigma_u^2\\), then a single blood pressure reading is a noisy indicator of a patient\'s long-run average, and repeated measurements are especially valuable for reliable assessment.'
                }
            ]
        },

        // ===== Section 2: The Random Intercept Model =====
        {
            id: 'ch09-sec02',
            title: 'The Random Intercept Model',
            content: `
                <h2>The Random Intercept Model</h2>

                <p>The random intercept model is the foundational mixed effects model. It allows each group to have its own intercept, modeled as a random variable drawn from a normal distribution.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 9.2 (Random Intercept Model)</div>
                    <div class="env-body">
                        <p>The <strong>random intercept model</strong> for clustered data is:</p>
                        \\[
                        y_{ij} = \\beta_0 + \\mathbf{x}_{ij}^\\top \\boldsymbol{\\beta} + u_i + e_{ij}
                        \\]
                        <p>where:</p>
                        <ul>
                            <li>\\(y_{ij}\\) is the response for observation \\(j\\) in group \\(i\\)</li>
                            <li>\\(\\beta_0\\) is the overall (fixed) intercept</li>
                            <li>\\(\\mathbf{x}_{ij}^\\top \\boldsymbol{\\beta}\\) captures the fixed-effect covariates</li>
                            <li>\\(u_i \\sim N(0, \\sigma_u^2)\\) is the random intercept for group \\(i\\)</li>
                            <li>\\(e_{ij} \\sim N(0, \\sigma_e^2)\\) is the within-group (residual) error</li>
                            <li>\\(u_i\\) and \\(e_{ij}\\) are mutually independent</li>
                        </ul>
                        <p>The group-specific intercept is \\(\\beta_0 + u_i\\), so each group's regression line is shifted vertically by \\(u_i\\).</p>
                    </div>
                </div>

                <h3>Matrix Formulation</h3>

                <p>For group \\(i\\) with \\(n_i\\) observations, let \\(\\mathbf{y}_i = (y_{i1}, \\ldots, y_{in_i})^\\top\\), \\(\\mathbf{X}_i\\) be the \\(n_i \\times p\\) design matrix of fixed effects (including a column of ones for the intercept), and \\(\\mathbf{Z}_i = \\mathbf{1}_{n_i}\\) be the \\(n_i \\times 1\\) design matrix for the random intercept. Then:</p>

                \\[
                \\mathbf{y}_i = \\mathbf{X}_i \\boldsymbol{\\beta} + \\mathbf{Z}_i u_i + \\mathbf{e}_i
                \\]

                <p>where \\(\\mathbf{e}_i \\sim N(\\mathbf{0}, \\sigma_e^2 \\mathbf{I}_{n_i})\\).</p>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 9.1 (Marginal Distribution of the Random Intercept Model)</div>
                    <div class="env-body">
                        <p>Integrating out the random effect \\(u_i\\), the marginal distribution of \\(\\mathbf{y}_i\\) is:</p>
                        \\[
                        \\mathbf{y}_i \\sim N\\bigl(\\mathbf{X}_i \\boldsymbol{\\beta},\\; \\mathbf{V}_i\\bigr)
                        \\]
                        <p>where the marginal covariance matrix is:</p>
                        \\[
                        \\mathbf{V}_i = \\sigma_u^2 \\mathbf{1}_{n_i} \\mathbf{1}_{n_i}^\\top + \\sigma_e^2 \\mathbf{I}_{n_i}
                        \\]
                        <p>This is a compound symmetry structure: all diagonal entries are \\(\\sigma_u^2 + \\sigma_e^2\\) and all off-diagonal entries are \\(\\sigma_u^2\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Since \\(u_i\\) and \\(\\mathbf{e}_i\\) are independent normal random variables:</p>
                        \\[
                        E[\\mathbf{y}_i] = \\mathbf{X}_i \\boldsymbol{\\beta} + \\mathbf{Z}_i E[u_i] + E[\\mathbf{e}_i] = \\mathbf{X}_i \\boldsymbol{\\beta}
                        \\]
                        \\[
                        \\text{Var}(\\mathbf{y}_i) = \\mathbf{Z}_i \\text{Var}(u_i) \\mathbf{Z}_i^\\top + \\text{Var}(\\mathbf{e}_i) = \\sigma_u^2 \\mathbf{1}_{n_i} \\mathbf{1}_{n_i}^\\top + \\sigma_e^2 \\mathbf{I}_{n_i}
                        \\]
                        <p>The marginal normality follows from the fact that a linear transformation of jointly normal random variables is normal.</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block corollary">
                    <div class="env-title">Corollary 9.1 (Marginal Correlation Structure)</div>
                    <div class="env-body">
                        <p>Under the random intercept model, the marginal correlation between any two observations in the same group is:</p>
                        \\[
                        \\text{Corr}(y_{ij}, y_{ik}) = \\frac{\\sigma_u^2}{\\sigma_u^2 + \\sigma_e^2} \\quad \\text{for } j \\neq k
                        \\]
                        <p>This is the <strong>intraclass correlation coefficient</strong> (ICC), denoted \\(\\rho\\). Observations in different groups are marginally uncorrelated.</p>
                    </div>
                </div>

                <h3>Fixed Effects vs. Random Effects</h3>

                <div class="env-block remark">
                    <div class="env-title">Remark 9.2 (When to Use Random vs. Fixed Effects)</div>
                    <div class="env-body">
                        <p>The choice between fixed and random effects depends on the research question and the nature of the grouping variable:</p>
                        <ul>
                            <li><strong>Random effects</strong> are appropriate when groups are sampled from a larger population and you want to make inferences about that population. For example, schools in a national study, patients in a clinical trial.</li>
                            <li><strong>Fixed effects</strong> are appropriate when the groups exhaust the population of interest (e.g., the 50 U.S. states), or when you want to control for group-level confounders without assuming a distributional form.</li>
                            <li>Random effects assume that \\(u_i\\) is uncorrelated with the covariates \\(\\mathbf{x}_{ij}\\). If this assumption is violated (endogeneity), fixed effects or correlated random effects models may be preferred.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 9.2 (Random Intercept for Hospital Data)</div>
                    <div class="env-body">
                        <p>Suppose we model patient recovery time \\(y_{ij}\\) (in days) as a function of age (\\(x_{ij}\\)), with a random intercept for hospital \\(i\\):</p>
                        \\[
                        y_{ij} = \\beta_0 + \\beta_1 x_{ij} + u_i + e_{ij}
                        \\]
                        <p>Here \\(\\beta_0 + u_i\\) is the baseline recovery time for hospital \\(i\\). If \\(\\sigma_u^2 = 4\\) and \\(\\sigma_e^2 = 9\\), then:</p>
                        <ul>
                            <li>Total variance: \\(\\sigma_u^2 + \\sigma_e^2 = 13\\)</li>
                            <li>ICC: \\(\\rho = 4/13 \\approx 0.31\\), meaning about 31% of the variation in recovery time is explained by hospital-level differences</li>
                            <li>The standard deviation of random intercepts is \\(\\sigma_u = 2\\) days, so hospitals typically differ by about \\(\\pm 4\\) days (roughly \\(\\pm 2\\sigma_u\\)) in baseline recovery time</li>
                        </ul>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Write out the marginal covariance matrix \\(\\mathbf{V}_i\\) explicitly for a group with \\(n_i = 3\\) observations. Verify that the diagonal elements equal \\(\\sigma_u^2 + \\sigma_e^2\\) and the off-diagonal elements equal \\(\\sigma_u^2\\).',
                    hint: 'Use the formula \\(\\mathbf{V}_i = \\sigma_u^2 \\mathbf{1}_3 \\mathbf{1}_3^\\top + \\sigma_e^2 \\mathbf{I}_3\\).',
                    solution: 'We compute \\(\\mathbf{V}_i = \\sigma_u^2 \\mathbf{1}_3 \\mathbf{1}_3^\\top + \\sigma_e^2 \\mathbf{I}_3\\). The matrix \\(\\mathbf{1}_3 \\mathbf{1}_3^\\top\\) is a \\(3 \\times 3\\) matrix of all ones. Therefore: \\[\\mathbf{V}_i = \\sigma_u^2 \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 1 & 1 \\\\ 1 & 1 & 1 \\end{pmatrix} + \\sigma_e^2 \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix} = \\begin{pmatrix} \\sigma_u^2 + \\sigma_e^2 & \\sigma_u^2 & \\sigma_u^2 \\\\ \\sigma_u^2 & \\sigma_u^2 + \\sigma_e^2 & \\sigma_u^2 \\\\ \\sigma_u^2 & \\sigma_u^2 & \\sigma_u^2 + \\sigma_e^2 \\end{pmatrix}\\] The diagonal entries are \\(\\text{Var}(y_{ij}) = \\sigma_u^2 + \\sigma_e^2\\) (total variance), and the off-diagonal entries are \\(\\text{Cov}(y_{ij}, y_{ik}) = \\sigma_u^2\\) for \\(j \\neq k\\) (the covariance due to the shared random intercept). The correlation between two observations in the same group is \\(\\rho = \\sigma_u^2 / (\\sigma_u^2 + \\sigma_e^2)\\), confirming the ICC.'
                },
                {
                    question: 'In a random intercept model, suppose the random effect \\(u_i\\) is correlated with one of the covariates \\(x_{ij}\\). For concreteness, suppose more experienced teachers tend to work at higher-performing schools. What problem does this create, and how might you address it?',
                    hint: 'Think about the analogy with omitted variable bias in standard regression. The random effects assumption requires \\(E[u_i \\mid \\mathbf{x}_{ij}] = 0\\).',
                    solution: 'If \\(u_i\\) is correlated with \\(x_{ij}\\) (teacher experience), then the random effects estimator is inconsistent for \\(\\boldsymbol{\\beta}\\). This is because the random effects estimator uses both within-group and between-group variation to estimate \\(\\boldsymbol{\\beta}\\), and the between-group variation is confounded by the correlation between \\(u_i\\) and \\(\\bar{x}_i\\). This is analogous to omitted variable bias. To address this, one can: (1) Use a fixed effects model, which eliminates \\(u_i\\) by within-group demeaning, removing the correlation problem. The fixed effects estimator uses only within-group variation and is consistent even when \\(u_i\\) is correlated with \\(x_{ij}\\). (2) Use the Hausman test to compare fixed and random effects estimates; a significant difference suggests that the random effects assumption is violated. (3) Use a correlated random effects model (Mundlak approach) by adding the group means \\(\\bar{x}_i\\) as an additional covariate, effectively controlling for the between-group confounding.'
                },
                {
                    question: 'Show that the inverse of the marginal covariance matrix for balanced groups (\\(n_i = n\\) for all \\(i\\)) is: \\[\\mathbf{V}_i^{-1} = \\frac{1}{\\sigma_e^2} \\left( \\mathbf{I}_n - \\frac{\\sigma_u^2}{\\sigma_e^2 + n \\sigma_u^2} \\mathbf{1}_n \\mathbf{1}_n^\\top \\right)\\]',
                    hint: 'Use the Woodbury matrix identity (or Sherman-Morrison formula) to invert \\(\\sigma_e^2 \\mathbf{I}_n + \\sigma_u^2 \\mathbf{1}_n \\mathbf{1}_n^\\top\\).',
                    solution: 'We need to invert \\(\\mathbf{V}_i = \\sigma_e^2 \\mathbf{I}_n + \\sigma_u^2 \\mathbf{1}_n \\mathbf{1}_n^\\top\\). By the Sherman-Morrison formula, for an invertible matrix \\(\\mathbf{A}\\) and vectors \\(\\mathbf{u}, \\mathbf{v}\\): \\[(\\mathbf{A} + \\mathbf{u} \\mathbf{v}^\\top)^{-1} = \\mathbf{A}^{-1} - \\frac{\\mathbf{A}^{-1} \\mathbf{u} \\mathbf{v}^\\top \\mathbf{A}^{-1}}{1 + \\mathbf{v}^\\top \\mathbf{A}^{-1} \\mathbf{u}}\\] Setting \\(\\mathbf{A} = \\sigma_e^2 \\mathbf{I}_n\\), \\(\\mathbf{u} = \\sigma_u \\mathbf{1}_n\\), \\(\\mathbf{v} = \\sigma_u \\mathbf{1}_n\\): \\[\\mathbf{A}^{-1} = \\frac{1}{\\sigma_e^2} \\mathbf{I}_n, \\quad \\mathbf{A}^{-1} \\mathbf{u} = \\frac{\\sigma_u}{\\sigma_e^2} \\mathbf{1}_n, \\quad \\mathbf{v}^\\top \\mathbf{A}^{-1} \\mathbf{u} = \\frac{n \\sigma_u^2}{\\sigma_e^2}\\] Substituting: \\[\\mathbf{V}_i^{-1} = \\frac{1}{\\sigma_e^2} \\mathbf{I}_n - \\frac{\\sigma_u^2 / \\sigma_e^4}{1 + n \\sigma_u^2 / \\sigma_e^2} \\mathbf{1}_n \\mathbf{1}_n^\\top = \\frac{1}{\\sigma_e^2} \\left( \\mathbf{I}_n - \\frac{\\sigma_u^2}{\\sigma_e^2 + n \\sigma_u^2} \\mathbf{1}_n \\mathbf{1}_n^\\top \\right)\\] This result is key for deriving the GLS estimator and the BLUP.'
                }
            ]
        },

        // ===== Section 3: ML and REML Estimation =====
        {
            id: 'ch09-sec03',
            title: 'ML and REML Estimation',
            content: `
                <h2>ML and REML Estimation</h2>

                <p>The random intercept model has two types of parameters: fixed effects \\(\\boldsymbol{\\beta}\\) and variance components \\(\\boldsymbol{\\theta} = (\\sigma_u^2, \\sigma_e^2)\\). Estimation proceeds by maximizing the marginal (or restricted) log-likelihood with respect to these parameters.</p>

                <h3>Maximum Likelihood (ML)</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 9.3 (Marginal Log-Likelihood)</div>
                    <div class="env-body">
                        <p>The marginal log-likelihood is obtained by integrating out the random effects. For independent groups \\(i = 1, \\ldots, m\\):</p>
                        \\[
                        \\ell(\\boldsymbol{\\beta}, \\boldsymbol{\\theta}) = -\\frac{N}{2} \\log(2\\pi) - \\frac{1}{2} \\sum_{i=1}^m \\left[ \\log |\\mathbf{V}_i| + (\\mathbf{y}_i - \\mathbf{X}_i \\boldsymbol{\\beta})^\\top \\mathbf{V}_i^{-1} (\\mathbf{y}_i - \\mathbf{X}_i \\boldsymbol{\\beta}) \\right]
                        \\]
                        <p>where \\(\\mathbf{V}_i = \\sigma_u^2 \\mathbf{1}_{n_i} \\mathbf{1}_{n_i}^\\top + \\sigma_e^2 \\mathbf{I}_{n_i}\\) depends on \\(\\boldsymbol{\\theta}\\).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 9.2 (ML Estimator of Fixed Effects)</div>
                    <div class="env-body">
                        <p>For fixed \\(\\boldsymbol{\\theta}\\), the ML estimator of \\(\\boldsymbol{\\beta}\\) is the generalized least squares (GLS) estimator:</p>
                        \\[
                        \\hat{\\boldsymbol{\\beta}}(\\boldsymbol{\\theta}) = \\left( \\sum_{i=1}^m \\mathbf{X}_i^\\top \\mathbf{V}_i^{-1} \\mathbf{X}_i \\right)^{-1} \\sum_{i=1}^m \\mathbf{X}_i^\\top \\mathbf{V}_i^{-1} \\mathbf{y}_i
                        \\]
                        <p>This is a weighted least squares estimator where the weights account for the within-group correlation.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Differentiating \\(\\ell\\) with respect to \\(\\boldsymbol{\\beta}\\) and setting to zero:</p>
                        \\[
                        \\frac{\\partial \\ell}{\\partial \\boldsymbol{\\beta}} = \\sum_{i=1}^m \\mathbf{X}_i^\\top \\mathbf{V}_i^{-1} (\\mathbf{y}_i - \\mathbf{X}_i \\boldsymbol{\\beta}) = \\mathbf{0}
                        \\]
                        <p>Solving for \\(\\boldsymbol{\\beta}\\) gives the stated GLS estimator. The second derivative is \\(-\\sum_i \\mathbf{X}_i^\\top \\mathbf{V}_i^{-1} \\mathbf{X}_i\\), which is negative definite, confirming a maximum.</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <p>In practice, \\(\\boldsymbol{\\theta}\\) is unknown and must be estimated simultaneously. The profile log-likelihood, obtained by substituting \\(\\hat{\\boldsymbol{\\beta}}(\\boldsymbol{\\theta})\\) back into \\(\\ell\\), is maximized numerically over \\(\\boldsymbol{\\theta}\\) using optimization algorithms (Newton-Raphson, Fisher scoring, or EM algorithm).</p>

                <h3>Restricted Maximum Likelihood (REML)</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 9.4 (REML)</div>
                    <div class="env-body">
                        <p><strong>Restricted Maximum Likelihood</strong> (REML) adjusts the likelihood to account for the loss of degrees of freedom from estimating fixed effects. The REML log-likelihood is:</p>
                        \\[
                        \\ell_R(\\boldsymbol{\\theta}) = -\\frac{N - p}{2} \\log(2\\pi) - \\frac{1}{2} \\sum_{i=1}^m \\log |\\mathbf{V}_i| - \\frac{1}{2} \\log \\left| \\sum_{i=1}^m \\mathbf{X}_i^\\top \\mathbf{V}_i^{-1} \\mathbf{X}_i \\right| - \\frac{1}{2} \\sum_{i=1}^m \\mathbf{r}_i^\\top \\mathbf{V}_i^{-1} \\mathbf{r}_i
                        \\]
                        <p>where \\(\\mathbf{r}_i = \\mathbf{y}_i - \\mathbf{X}_i \\hat{\\boldsymbol{\\beta}}(\\boldsymbol{\\theta})\\) and \\(p\\) is the number of fixed-effect parameters.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 9.3 (ML vs. REML)</div>
                    <div class="env-body">
                        <p>Key differences between ML and REML:</p>
                        <ul>
                            <li><strong>Bias:</strong> ML tends to underestimate variance components because it does not account for the degrees of freedom used to estimate \\(\\boldsymbol{\\beta}\\). REML produces unbiased (or less biased) estimates, analogous to dividing by \\(n-p\\) instead of \\(n\\) in ordinary sample variance.</li>
                            <li><strong>Model comparison:</strong> ML-based likelihoods can be used to compare models with different fixed effects (using likelihood ratio tests or AIC/BIC). REML likelihoods can only be used to compare models with the same fixed effects but different random effects structures, since the REML likelihood depends on the fixed effects specification.</li>
                            <li>For large \\(m\\) (many groups), the difference between ML and REML is negligible.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 9.3 (ML vs. REML for Small \\(m\\))</div>
                    <div class="env-body">
                        <p>Consider \\(m = 5\\) groups, each with \\(n_i = 4\\) observations, and a model with an intercept and one covariate (\\(p = 2\\)). The ML estimate of \\(\\sigma_u^2\\) divides the between-group sum of squares by \\(m\\), while REML effectively divides by \\(m - 1\\) (after a correction for the fixed effects). With only 5 groups, this difference is substantial: ML underestimates \\(\\sigma_u^2\\) by roughly 20%. For \\(m = 50\\) groups, the difference shrinks to about 2%.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch09-loglik-surface',
                    title: 'Log-Likelihood Surface for Variance Components',
                    description: 'Visualize how the profile log-likelihood varies as a function of the between-group variance and within-group variance. The surface shows the ML optimum.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400,
                            scale: 1, originX: 0, originY: 0
                        });

                        // Generate some simple clustered data
                        var trueSigmaU = 1.5;
                        var trueSigmaE = 1.0;
                        var m = 10;
                        var n = 5;
                        var dataClusters = [];

                        function seededRand(seed) {
                            var x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
                            return x - Math.floor(x);
                        }

                        function seededNormal(seed) {
                            var u1 = seededRand(seed);
                            var u2 = seededRand(seed + 0.5);
                            if (u1 < 0.001) u1 = 0.001;
                            return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                        }

                        // Generate data
                        var grandMean = 5;
                        for (var i = 0; i < m; i++) {
                            var ui = seededNormal(i * 13 + 7) * trueSigmaU;
                            var obs = [];
                            for (var j = 0; j < n; j++) {
                                var eij = seededNormal(i * 1000 + j * 37 + 3) * trueSigmaE;
                                obs.push(grandMean + ui + eij);
                            }
                            dataClusters.push(obs);
                        }

                        // Compute group means and overall mean
                        var groupMeans = dataClusters.map(function(g) {
                            return g.reduce(function(a, b) { return a + b; }, 0) / g.length;
                        });
                        var overallMean = groupMeans.reduce(function(a, b) { return a + b; }, 0) / groupMeans.length;

                        // Compute profile log-likelihood (intercept-only model)
                        function profileLogLik(su2, se2) {
                            if (su2 < 0.01 || se2 < 0.01) return -Infinity;
                            var ll = 0;
                            for (var i = 0; i < m; i++) {
                                var vi = su2 + se2 / n; // variance of group mean
                                var totalVar = su2 + se2; // marginal variance of individual obs
                                // Log-likelihood contribution from group i
                                // Using the decomposition: between and within
                                var ybar = groupMeans[i];
                                var ssw = 0;
                                for (var j = 0; j < n; j++) {
                                    ssw += (dataClusters[i][j] - ybar) * (dataClusters[i][j] - ybar);
                                }
                                // Within-group: n-1 terms with variance se2
                                ll += -0.5 * (n - 1) * Math.log(2 * Math.PI * se2) - 0.5 * ssw / se2;
                                // Between-group: 1 term with variance su2 + se2/n
                                ll += -0.5 * Math.log(2 * Math.PI * vi) - 0.5 * (ybar - overallMean) * (ybar - overallMean) / vi;
                            }
                            return ll;
                        }

                        // Find the maximum for normalization
                        var bestLL = -Infinity;
                        var bestSu2 = 1;
                        var bestSe2 = 1;
                        for (var su2 = 0.1; su2 <= 5.0; su2 += 0.1) {
                            for (var se2 = 0.1; se2 <= 5.0; se2 += 0.1) {
                                var ll = profileLogLik(su2, se2);
                                if (ll > bestLL) {
                                    bestLL = ll;
                                    bestSu2 = su2;
                                    bestSe2 = se2;
                                }
                            }
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var w = viz.width;
                            var h = viz.height;
                            var padL = 70;
                            var padR = 80;
                            var padT = 40;
                            var padB = 55;
                            var plotW = w - padL - padR;
                            var plotH = h - padT - padB;

                            var su2Min = 0.1, su2Max = 5.0;
                            var se2Min = 0.1, se2Max = 5.0;
                            var nGrid = 80;

                            // Compute log-likelihood on grid
                            var llGrid = [];
                            var llMin = Infinity, llMax = -Infinity;
                            for (var ix = 0; ix < nGrid; ix++) {
                                llGrid[ix] = [];
                                for (var iy = 0; iy < nGrid; iy++) {
                                    var su2 = su2Min + (su2Max - su2Min) * ix / (nGrid - 1);
                                    var se2 = se2Min + (se2Max - se2Min) * iy / (nGrid - 1);
                                    var ll = profileLogLik(su2, se2);
                                    llGrid[ix][iy] = ll;
                                    if (ll > llMax) llMax = ll;
                                    if (ll < llMin && isFinite(ll)) llMin = ll;
                                }
                            }

                            // Draw as heatmap
                            var cellW = plotW / nGrid;
                            var cellH = plotH / nGrid;
                            for (var ix = 0; ix < nGrid; ix++) {
                                for (var iy = 0; iy < nGrid; iy++) {
                                    var ll = llGrid[ix][iy];
                                    // Normalize relative to max
                                    var diff = llMax - ll;
                                    // Use contour-like coloring
                                    var t = Math.max(0, Math.min(1, diff / 30));
                                    var r = Math.round(12 + (1 - t) * 70);
                                    var g = Math.round(12 + (1 - t) * 130);
                                    var b = Math.round(32 + (1 - t) * 223);
                                    ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
                                    var px = padL + ix * cellW;
                                    var py = padT + (nGrid - 1 - iy) * cellH;
                                    ctx.fillRect(px, py, cellW + 1, cellH + 1);
                                }
                            }

                            // Draw contour lines
                            var contourLevels = [1, 2, 5, 10, 15, 20];
                            ctx.strokeStyle = 'rgba(255,255,255,0.3)';
                            ctx.lineWidth = 0.8;
                            for (var ci = 0; ci < contourLevels.length; ci++) {
                                var level = llMax - contourLevels[ci];
                                // Simple marching squares
                                for (var ix = 0; ix < nGrid - 1; ix++) {
                                    for (var iy = 0; iy < nGrid - 1; iy++) {
                                        var v00 = llGrid[ix][iy] - level;
                                        var v10 = llGrid[ix + 1][iy] - level;
                                        var v01 = llGrid[ix][iy + 1] - level;
                                        var v11 = llGrid[ix + 1][iy + 1] - level;
                                        // Check if contour crosses this cell
                                        var signs = (v00 > 0 ? 1 : 0) + (v10 > 0 ? 2 : 0) + (v01 > 0 ? 4 : 0) + (v11 > 0 ? 8 : 0);
                                        if (signs === 0 || signs === 15) continue;
                                        // Draw a simple line through the cell
                                        var px0 = padL + ix * cellW;
                                        var py0 = padT + (nGrid - 1 - iy) * cellH;
                                        ctx.beginPath();
                                        var edges = [];
                                        if ((v00 > 0) !== (v10 > 0)) {
                                            var frac = v00 / (v00 - v10);
                                            edges.push([px0 + frac * cellW, py0 + cellH]);
                                        }
                                        if ((v10 > 0) !== (v11 > 0)) {
                                            var frac = v10 / (v10 - v11);
                                            edges.push([px0 + cellW, py0 + cellH - frac * cellH]);
                                        }
                                        if ((v01 > 0) !== (v11 > 0)) {
                                            var frac = v01 / (v01 - v11);
                                            edges.push([px0 + frac * cellW, py0]);
                                        }
                                        if ((v00 > 0) !== (v01 > 0)) {
                                            var frac = v00 / (v00 - v01);
                                            edges.push([px0, py0 + cellH - frac * cellH]);
                                        }
                                        if (edges.length >= 2) {
                                            ctx.moveTo(edges[0][0], edges[0][1]);
                                            ctx.lineTo(edges[1][0], edges[1][1]);
                                            ctx.stroke();
                                        }
                                    }
                                }
                            }

                            // Mark the ML optimum
                            var optPx = padL + (bestSu2 - su2Min) / (su2Max - su2Min) * plotW;
                            var optPy = padT + (1 - (bestSe2 - se2Min) / (se2Max - se2Min)) * plotH;
                            ctx.beginPath();
                            ctx.arc(optPx, optPy, 6, 0, Math.PI * 2);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fill();
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.stroke();

                            // Mark truth
                            var truPx = padL + (trueSigmaU * trueSigmaU - su2Min) / (su2Max - su2Min) * plotW;
                            var truPy = padT + (1 - (trueSigmaE * trueSigmaE - se2Min) / (se2Max - se2Min)) * plotH;
                            ctx.beginPath();
                            ctx.arc(truPx, truPy, 6, 0, Math.PI * 2);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fill();
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.stroke();

                            // Axes labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = 0; t <= 5; t++) {
                                var px = padL + (t - su2Min) / (su2Max - su2Min) * plotW;
                                ctx.fillText(t.toFixed(0), px, padT + plotH + 5);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var t = 0; t <= 5; t++) {
                                var py = padT + (1 - (t - se2Min) / (se2Max - se2Min)) * plotH;
                                ctx.fillText(t.toFixed(0), padL - 8, py);
                            }

                            // Axis titles
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('Between-group variance (sigma_u^2)', padL + plotW / 2, padT + plotH + 25);
                            ctx.save();
                            ctx.translate(18, padT + plotH / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('Within-group variance (sigma_e^2)', 0, 0);
                            ctx.restore();

                            // Title
                            viz.screenText('Profile Log-Likelihood Surface', w / 2, 18, viz.colors.white, 14, 'center');

                            // Legend
                            ctx.beginPath();
                            ctx.arc(w - 65, padT + 15, 5, 0, Math.PI * 2);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fill();
                            viz.screenText('ML estimate', w - 40, padT + 15, viz.colors.text, 11, 'left');

                            ctx.beginPath();
                            ctx.arc(w - 65, padT + 35, 5, 0, Math.PI * 2);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fill();
                            viz.screenText('True value', w - 40, padT + 35, viz.colors.text, 11, 'left');

                            // Color bar
                            var barX = w - 30;
                            var barW = 12;
                            var barTop = padT + 60;
                            var barH = plotH - 80;
                            for (var bi = 0; bi < barH; bi++) {
                                var t = bi / barH;
                                var r = Math.round(12 + (1 - t) * 70);
                                var g = Math.round(12 + (1 - t) * 130);
                                var b = Math.round(32 + (1 - t) * 223);
                                ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
                                ctx.fillRect(barX, barTop + bi, barW, 1);
                            }
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('High', barX + barW + 3, barTop + 5);
                            ctx.fillText('Low', barX + barW + 3, barTop + barH - 5);
                        }

                        draw();

                        VizEngine.createButton(controls, 'Regenerate Data', function() {
                            // Regenerate with new random seed
                            var offset = Math.floor(Math.random() * 10000);
                            dataClusters = [];
                            for (var i = 0; i < m; i++) {
                                var ui = VizEngine.randomNormal(0, trueSigmaU);
                                var obs = [];
                                for (var j = 0; j < n; j++) {
                                    var eij = VizEngine.randomNormal(0, trueSigmaE);
                                    obs.push(grandMean + ui + eij);
                                }
                                dataClusters.push(obs);
                            }
                            groupMeans = dataClusters.map(function(g) {
                                return g.reduce(function(a, b) { return a + b; }, 0) / g.length;
                            });
                            overallMean = groupMeans.reduce(function(a, b) { return a + b; }, 0) / groupMeans.length;

                            bestLL = -Infinity;
                            for (var su2 = 0.1; su2 <= 5.0; su2 += 0.1) {
                                for (var se2 = 0.1; se2 <= 5.0; se2 += 0.1) {
                                    var ll = profileLogLik(su2, se2);
                                    if (ll > bestLL) {
                                        bestLL = ll;
                                        bestSu2 = su2;
                                        bestSe2 = se2;
                                    }
                                }
                            }
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Explain intuitively why ML underestimates variance components. Draw an analogy with the sample variance formula in simple settings.',
                    hint: 'Think about why we divide by \\(n-1\\) instead of \\(n\\) when computing sample variance.',
                    solution: 'In simple settings, the ML estimator of the population variance is \\(\\hat{\\sigma}^2_{ML} = \\frac{1}{n} \\sum (x_i - \\bar{x})^2\\), which divides by \\(n\\). This is biased downward because the residuals \\(x_i - \\bar{x}\\) are computed using the estimated mean \\(\\bar{x}\\) rather than the true mean \\(\\mu\\). Since \\(\\bar{x}\\) minimizes the sum of squared deviations, the deviations from \\(\\bar{x}\\) are systematically smaller than the deviations from \\(\\mu\\). Dividing by \\(n - 1\\) corrects for this one "lost" degree of freedom. In a mixed model, the same principle applies at a more complex level: ML estimates the variance components while treating the fixed effects \\(\\boldsymbol{\\beta}\\) as known, but in fact \\(\\boldsymbol{\\beta}\\) is estimated from the data, consuming \\(p\\) degrees of freedom. The residuals used to estimate the variance components are smaller than they would be if \\(\\boldsymbol{\\beta}\\) were known, leading to downward bias. REML corrects for this by working with the likelihood of "error contrasts" that are invariant to \\(\\boldsymbol{\\beta}\\), effectively accounting for the \\(p\\) degrees of freedom used in estimating the fixed effects.'
                },
                {
                    question: 'A researcher fits two random intercept models to the same data. Model A includes covariates age and sex; Model B includes age, sex, and BMI. Both use REML estimation. The researcher wants to test whether BMI is a significant predictor using a likelihood ratio test. Is this valid? If not, what should the researcher do?',
                    hint: 'REML likelihoods are not comparable when the fixed effects differ between models.',
                    solution: 'This is not valid. The REML log-likelihood depends on the fixed effects specification through the transformation used to eliminate \\(\\boldsymbol{\\beta}\\). When two models have different fixed effects (Model A has \\(p = 3\\) parameters, Model B has \\(p = 4\\)), their REML log-likelihoods are not comparable because they are computed on different transformed data. Comparing REML log-likelihoods across models with different fixed effects leads to invalid inference. To properly test whether BMI is a significant predictor, the researcher should: (1) Refit both models using ML estimation (not REML), then conduct a likelihood ratio test comparing the ML log-likelihoods. The test statistic is \\(\\Lambda = -2(\\ell_{ML,A} - \\ell_{ML,B}) \\sim \\chi^2_1\\) under the null that the BMI coefficient is zero. (2) Alternatively, use a Wald test based on the estimated BMI coefficient and its standard error from Model B (either ML or REML), computing \\(z = \\hat{\\beta}_{BMI} / \\text{SE}(\\hat{\\beta}_{BMI})\\). REML is still appropriate for the final chosen model to get better variance component estimates.'
                }
            ]
        },

        // ===== Section 4: BLUPs and Shrinkage Estimation =====
        {
            id: 'ch09-sec04',
            title: 'BLUPs and Shrinkage Estimation',
            content: `
                <h2>BLUPs and Shrinkage Estimation</h2>

                <p>One of the most powerful features of mixed effects models is the ability to estimate group-specific effects. Since the random effects \\(u_i\\) are unobserved random variables (not fixed parameters), we predict rather than estimate them. The Best Linear Unbiased Predictor (BLUP) provides the optimal prediction of \\(u_i\\) given the data.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 9.5 (Best Linear Unbiased Predictor)</div>
                    <div class="env-body">
                        <p>The <strong>BLUP</strong> of the random intercept \\(u_i\\) is the conditional expectation of \\(u_i\\) given the observed data, evaluated at the estimated parameters:</p>
                        \\[
                        \\hat{u}_i = E[u_i \\mid \\mathbf{y}_i] = \\sigma_u^2 \\mathbf{1}_{n_i}^\\top \\mathbf{V}_i^{-1} (\\mathbf{y}_i - \\mathbf{X}_i \\hat{\\boldsymbol{\\beta}})
                        \\]
                        <p>The term "best" means it minimizes the mean squared prediction error \\(E[(u_i - \\tilde{u}_i)^2]\\) among all linear unbiased predictors.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 9.3 (Shrinkage Form of the BLUP)</div>
                    <div class="env-body">
                        <p>For the random intercept model with balanced groups (\\(n_i = n\\)), the BLUP simplifies to:</p>
                        \\[
                        \\hat{u}_i = \\frac{n \\sigma_u^2}{n \\sigma_u^2 + \\sigma_e^2} \\left( \\bar{y}_i - \\mathbf{\\bar{x}}_i^\\top \\hat{\\boldsymbol{\\beta}} \\right)
                        \\]
                        <p>where \\(\\bar{y}_i = \\frac{1}{n} \\sum_j y_{ij}\\) is the group mean and \\(\\mathbf{\\bar{x}}_i = \\frac{1}{n} \\sum_j \\mathbf{x}_{ij}\\). The factor</p>
                        \\[
                        \\lambda_i = \\frac{n \\sigma_u^2}{n \\sigma_u^2 + \\sigma_e^2}
                        \\]
                        <p>is the <strong>shrinkage factor</strong>, satisfying \\(0 < \\lambda_i < 1\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>Using the inverse formula from Corollary 9.1 (via Sherman-Morrison), we have:</p>
                        \\[
                        \\mathbf{V}_i^{-1} = \\frac{1}{\\sigma_e^2} \\left( \\mathbf{I}_n - \\frac{\\sigma_u^2}{\\sigma_e^2 + n \\sigma_u^2} \\mathbf{1}_n \\mathbf{1}_n^\\top \\right)
                        \\]
                        <p>Then:</p>
                        \\[
                        \\sigma_u^2 \\mathbf{1}_n^\\top \\mathbf{V}_i^{-1} = \\frac{\\sigma_u^2}{\\sigma_e^2} \\left( \\mathbf{1}_n^\\top - \\frac{n \\sigma_u^2}{\\sigma_e^2 + n \\sigma_u^2} \\mathbf{1}_n^\\top \\right) = \\frac{\\sigma_u^2}{\\sigma_e^2 + n \\sigma_u^2} \\mathbf{1}_n^\\top
                        \\]
                        <p>Applying this to \\(\\mathbf{y}_i - \\mathbf{X}_i \\hat{\\boldsymbol{\\beta}}\\) and noting that \\(\\mathbf{1}_n^\\top (\\mathbf{y}_i - \\mathbf{X}_i \\hat{\\boldsymbol{\\beta}}) = n(\\bar{y}_i - \\bar{\\mathbf{x}}_i^\\top \\hat{\\boldsymbol{\\beta}})\\), we obtain the stated formula.</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <h3>The Shrinkage Phenomenon</h3>

                <p>The BLUP reveals a fundamental property of mixed effects models: <strong>shrinkage toward the grand mean</strong>. The group-specific predicted intercept is:</p>

                \\[
                \\hat{\\beta}_0 + \\hat{u}_i = \\hat{\\beta}_0 + \\lambda_i (\\bar{y}_i - \\bar{\\mathbf{x}}_i^\\top \\hat{\\boldsymbol{\\beta}})
                \\]

                <p>This is a weighted average of the overall fixed-effect prediction and the group-specific residual. The shrinkage factor \\(\\lambda_i\\) controls the balance:</p>

                <ul>
                    <li>When \\(n_i\\) is large, \\(\\lambda_i \\to 1\\): the BLUP trusts the group-specific data (minimal shrinkage).</li>
                    <li>When \\(n_i\\) is small, \\(\\lambda_i \\to 0\\): the BLUP shrinks toward the grand mean (heavy shrinkage).</li>
                    <li>When \\(\\sigma_u^2\\) is large relative to \\(\\sigma_e^2\\), groups are genuinely different, so \\(\\lambda_i\\) is larger (less shrinkage needed).</li>
                    <li>When \\(\\sigma_u^2\\) is small relative to \\(\\sigma_e^2\\), most variation is within-group noise, so \\(\\lambda_i\\) is smaller (more shrinkage).</li>
                </ul>

                <div class="env-block example">
                    <div class="env-title">Example 9.4 (Shrinkage in Hospital Performance)</div>
                    <div class="env-body">
                        <p>Consider estimating hospital-specific mortality rates. A small rural hospital with 20 surgeries and 3 deaths has a raw mortality rate of 15%, well above the national average of 5%. But with only 20 observations, this estimate is highly noisy. The BLUP shrinks this extreme estimate toward the grand mean, producing a predicted rate much closer to 5%. A large urban hospital with 2000 surgeries and a 7% mortality rate has its BLUP barely shrunk, since 2000 observations provide a very reliable estimate.</p>
                        <p>This shrinkage is not merely a statistical artifact; it is the optimal (in MSE sense) prediction under the model. The small hospital's true underlying rate is more likely close to average than 15%, and the BLUP reflects this prior information.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 9.4 (Connection to Empirical Bayes)</div>
                    <div class="env-body">
                        <p>The BLUP has a Bayesian interpretation. If we view \\(u_i \\sim N(0, \\sigma_u^2)\\) as a prior and the data as providing the likelihood, then the BLUP is the posterior mean of \\(u_i\\). The shrinkage factor \\(\\lambda_i\\) arises from combining the prior precision \\(1/\\sigma_u^2\\) with the data precision \\(n_i/\\sigma_e^2\\). Since the hyperparameters \\(\\sigma_u^2\\) and \\(\\sigma_e^2\\) are estimated from the data (rather than specified a priori), this approach is called <strong>empirical Bayes</strong>.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch09-shrinkage-plot',
                    title: 'Shrinkage Plot: Group Means Pulled Toward Grand Mean',
                    description: 'Each point represents a group. The x-axis shows the raw group mean (no pooling), and the y-axis shows the BLUP (partial pooling). Points near the diagonal have little shrinkage; points pulled toward the horizontal line (grand mean) have heavy shrinkage. Adjust the ratio of between to within variance to see how shrinkage changes.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 420,
                            scale: 1, originX: 0, originY: 0
                        });

                        var nGroups = 15;
                        var groupSizes = [3, 5, 5, 8, 8, 10, 10, 15, 15, 20, 20, 30, 30, 50, 50];
                        var trueSigmaU = 2.0;
                        var trueSigmaE = 3.0;
                        var grandMean = 50;
                        var sigmaURatio = 0.67; // sigma_u / sigma_e

                        // Generate fixed group data
                        function seededNormal(seed) {
                            var u1 = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
                            u1 = u1 - Math.floor(u1);
                            var u2 = Math.sin(seed * 269.5 + 183.3) * 43758.5453;
                            u2 = u2 - Math.floor(u2);
                            if (u1 < 0.001) u1 = 0.001;
                            return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                        }

                        // Generate true random intercepts
                        var trueU = [];
                        for (var i = 0; i < nGroups; i++) {
                            trueU.push(seededNormal(i * 37 + 11) * trueSigmaU);
                        }

                        // Generate observations
                        var groupObsMeans = [];
                        for (var i = 0; i < nGroups; i++) {
                            var sum = 0;
                            var ni = groupSizes[i];
                            for (var j = 0; j < ni; j++) {
                                sum += grandMean + trueU[i] + seededNormal(i * 1000 + j * 13 + 7) * trueSigmaE;
                            }
                            groupObsMeans.push(sum / ni);
                        }
                        var overallMean = groupObsMeans.reduce(function(a, b) { return a + b; }, 0) / nGroups;

                        function draw(ratio) {
                            viz.clear();
                            var ctx = viz.ctx;
                            var w = viz.width;
                            var h = viz.height;
                            var padL = 70;
                            var padR = 30;
                            var padT = 40;
                            var padB = 55;
                            var plotW = w - padL - padR;
                            var plotH = h - padT - padB;

                            // Determine data range
                            var allMeans = groupObsMeans.slice();
                            var dataMin = Math.min.apply(null, allMeans) - 2;
                            var dataMax = Math.max.apply(null, allMeans) + 2;

                            // Functions to map data to pixels
                            function toPx(val) {
                                return padL + (val - dataMin) / (dataMax - dataMin) * plotW;
                            }
                            function toPy(val) {
                                return padT + plotH - (val - dataMin) / (dataMax - dataMin) * plotH;
                            }

                            // Draw plot area background
                            ctx.fillStyle = '#0f0f2a';
                            ctx.fillRect(padL, padT, plotW, plotH);

                            // Grid lines
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            var step = Math.ceil((dataMax - dataMin) / 8);
                            var gridStart = Math.ceil(dataMin / step) * step;
                            for (var g = gridStart; g <= dataMax; g += step) {
                                var px = toPx(g);
                                var py = toPy(g);
                                ctx.beginPath(); ctx.moveTo(px, padT); ctx.lineTo(px, padT + plotH); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(padL, py); ctx.lineTo(padL + plotW, py); ctx.stroke();
                            }

                            // Diagonal line (no shrinkage reference)
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.moveTo(toPx(dataMin), toPy(dataMin));
                            ctx.lineTo(toPx(dataMax), toPy(dataMax));
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Grand mean horizontal line
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 3]);
                            ctx.beginPath();
                            ctx.moveTo(padL, toPy(overallMean));
                            ctx.lineTo(padL + plotW, toPy(overallMean));
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Compute and draw BLUPs
                            var sigU2 = (ratio * trueSigmaE) * (ratio * trueSigmaE);
                            var sigE2 = trueSigmaE * trueSigmaE;

                            var colors = [
                                viz.colors.blue, viz.colors.teal, viz.colors.green,
                                viz.colors.purple, viz.colors.pink, viz.colors.yellow,
                                viz.colors.red, viz.colors.orange
                            ];

                            for (var i = 0; i < nGroups; i++) {
                                var ni = groupSizes[i];
                                var lambda = ni * sigU2 / (ni * sigU2 + sigE2);
                                var blup = overallMean + lambda * (groupObsMeans[i] - overallMean);

                                var col = colors[i % colors.length];

                                // Draw arrow from raw to BLUP
                                var rawPx = toPx(groupObsMeans[i]);
                                var rawPy = toPy(groupObsMeans[i]);
                                var blupPx = toPx(groupObsMeans[i]); // same x
                                var blupPy = toPy(blup);

                                ctx.strokeStyle = col + '55';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(rawPx, rawPy);
                                ctx.lineTo(rawPx, blupPy);
                                ctx.stroke();

                                // Raw mean on diagonal
                                ctx.fillStyle = col + '66';
                                ctx.beginPath();
                                ctx.arc(rawPx, rawPy, 4, 0, Math.PI * 2);
                                ctx.fill();

                                // BLUP point
                                var radius = 3 + Math.sqrt(ni) * 0.8;
                                ctx.fillStyle = col;
                                ctx.beginPath();
                                ctx.arc(rawPx, blupPy, radius, 0, Math.PI * 2);
                                ctx.fill();

                                // Label with n_i
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '9px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.textBaseline = 'middle';
                                ctx.fillText('n=' + ni, rawPx + radius + 3, blupPy);
                            }

                            // Axes labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var g = gridStart; g <= dataMax; g += step) {
                                ctx.fillText(g.toFixed(0), toPx(g), padT + plotH + 5);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var g = gridStart; g <= dataMax; g += step) {
                                ctx.fillText(g.toFixed(0), padL - 5, toPy(g));
                            }

                            // Axis titles
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Raw Group Mean (No Pooling)', padL + plotW / 2, padT + plotH + 28);
                            ctx.save();
                            ctx.translate(18, padT + plotH / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('BLUP (Partial Pooling)', 0, 0);
                            ctx.restore();

                            // Title
                            viz.screenText('Shrinkage: BLUPs vs. Raw Group Means', w / 2, 15, viz.colors.white, 14, 'center');

                            // Legend
                            viz.screenText('--- Grand mean', w - 85, padT + 12, viz.colors.orange, 10, 'center');
                            viz.screenText('- - No shrinkage', w - 85, padT + 26, viz.colors.axis, 10, 'center');
                            viz.screenText('Point size ~ n_i', w - 85, padT + 40, viz.colors.text, 10, 'center');
                        }

                        draw(sigmaURatio);

                        VizEngine.createSlider(controls, 'sigma_u / sigma_e', 0.1, 3.0, sigmaURatio, 0.1, function(val) {
                            sigmaURatio = val;
                            draw(sigmaURatio);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'In a random intercept model with \\(\\hat{\\sigma}_u^2 = 4\\) and \\(\\hat{\\sigma}_e^2 = 16\\), compute the shrinkage factor \\(\\lambda_i\\) for groups with \\(n_i = 2, 5, 20, 100\\). Interpret the results.',
                    hint: 'Use \\(\\lambda_i = n_i \\sigma_u^2 / (n_i \\sigma_u^2 + \\sigma_e^2)\\).',
                    solution: 'Using \\(\\lambda_i = n_i \\sigma_u^2 / (n_i \\sigma_u^2 + \\sigma_e^2)\\) with \\(\\sigma_u^2 = 4\\) and \\(\\sigma_e^2 = 16\\): For \\(n_i = 2\\): \\(\\lambda = 2 \\times 4 / (2 \\times 4 + 16) = 8/24 = 0.333\\). The BLUP is 1/3 of the way from the grand mean to the raw group mean. For \\(n_i = 5\\): \\(\\lambda = 20/36 = 0.556\\). The BLUP is about halfway between the grand mean and the raw mean. For \\(n_i = 20\\): \\(\\lambda = 80/96 = 0.833\\). The BLUP stays close to the raw group mean, with only modest shrinkage. For \\(n_i = 100\\): \\(\\lambda = 400/416 = 0.962\\). Almost no shrinkage; the group has enough data that its raw mean is reliable. Interpretation: Groups with very few observations (\\(n_i = 2\\)) have their estimates heavily regularized toward the population mean, protecting against overfitting to noise. As sample size grows, the BLUP converges to the raw group mean, reflecting our increasing confidence in the group-specific data. The ratio \\(\\sigma_e^2/\\sigma_u^2 = 4\\) means we need about 4 observations per group before the BLUP trusts the group data more than the population mean.'
                },
                {
                    question: 'Prove that the BLUP minimizes the mean squared prediction error among all linear predictors \\(\\tilde{u}_i = \\mathbf{c}^\\top \\mathbf{y}_i\\) that are unbiased in the sense that \\(E[\\tilde{u}_i] = 0\\).',
                    hint: 'Write \\(\\tilde{u}_i = \\mathbf{c}^\\top \\mathbf{y}_i\\) and minimize \\(E[(u_i - \\mathbf{c}^\\top \\mathbf{y}_i)^2]\\) subject to the unbiasedness constraint. Use the conditional mean and variance of a multivariate normal.',
                    solution: 'We want to find \\(\\mathbf{c}\\) minimizing \\(\\text{MSPE} = E[(u_i - \\mathbf{c}^\\top \\mathbf{y}_i)^2]\\). First, note that by the joint normality of \\((u_i, \\mathbf{y}_i)\\), the conditional distribution of \\(u_i \\mid \\mathbf{y}_i\\) is normal with mean \\(E[u_i \\mid \\mathbf{y}_i] = \\text{Cov}(u_i, \\mathbf{y}_i) \\text{Var}(\\mathbf{y}_i)^{-1} (\\mathbf{y}_i - \\mathbf{X}_i \\boldsymbol{\\beta})\\). Now \\(\\text{Cov}(u_i, \\mathbf{y}_i) = E[u_i \\mathbf{y}_i^\\top] = E[u_i (\\mathbf{X}_i \\boldsymbol{\\beta} + \\mathbf{1} u_i + \\mathbf{e}_i)^\\top] = \\sigma_u^2 \\mathbf{1}_{n_i}^\\top\\). Therefore \\(E[u_i \\mid \\mathbf{y}_i] = \\sigma_u^2 \\mathbf{1}_{n_i}^\\top \\mathbf{V}_i^{-1}(\\mathbf{y}_i - \\mathbf{X}_i \\boldsymbol{\\beta})\\), which is the BLUP. For any linear predictor \\(\\tilde{u}_i = \\mathbf{c}^\\top \\mathbf{y}_i\\), we can decompose: \\(E[(u_i - \\mathbf{c}^\\top \\mathbf{y}_i)^2] = E[(u_i - \\hat{u}_i + \\hat{u}_i - \\mathbf{c}^\\top \\mathbf{y}_i)^2] = E[(u_i - \\hat{u}_i)^2] + E[(\\hat{u}_i - \\mathbf{c}^\\top \\mathbf{y}_i)^2] + 2E[(u_i - \\hat{u}_i)(\\hat{u}_i - \\mathbf{c}^\\top \\mathbf{y}_i)]\\). The cross term vanishes because \\(u_i - \\hat{u}_i = u_i - E[u_i \\mid \\mathbf{y}_i]\\) is uncorrelated with any function of \\(\\mathbf{y}_i\\) (by the projection property of conditional expectation). Thus MSPE = \\(E[(u_i - \\hat{u}_i)^2] + E[(\\hat{u}_i - \\mathbf{c}^\\top \\mathbf{y}_i)^2] \\geq E[(u_i - \\hat{u}_i)^2]\\), with equality when \\(\\mathbf{c}^\\top \\mathbf{y}_i = \\hat{u}_i\\), i.e., the BLUP.'
                },
                {
                    question: 'A study has 20 clinics, but one clinic has only 2 patients while the rest have 30-50 patients. The raw mean outcome for the small clinic is 3 standard deviations above the grand mean. What would you expect the BLUP for this clinic to look like, and why is this beneficial rather than problematic?',
                    hint: 'With only 2 patients, the shrinkage factor will be very small. Consider what this means for the predicted clinic effect.',
                    solution: 'With only \\(n_i = 2\\) patients and the other clinics having 30-50 patients, the within-group variance \\(\\sigma_e^2\\) will dominate for this small clinic. The shrinkage factor \\(\\lambda_i = 2\\sigma_u^2 / (2\\sigma_u^2 + \\sigma_e^2)\\) will be much smaller than for the other clinics. If, for example, \\(\\sigma_u^2 = 1\\) and \\(\\sigma_e^2 = 9\\), then \\(\\lambda = 2/11 \\approx 0.18\\). The raw residual of 3 SDs would be shrunk to about \\(0.18 \\times 3 = 0.54\\) SDs from the grand mean. This heavy shrinkage is beneficial for several reasons: (1) With only 2 patients, the raw mean is extremely unreliable; the observed 3 SD deviation is likely dominated by sampling noise. (2) The BLUP reflects the prior information that most clinics are not extreme outliers. (3) If we used the raw mean for, say, hospital ranking or pay-for-performance evaluation, the small clinic would be unfairly penalized or rewarded based on noise. The BLUP provides a more honest assessment: we simply do not have enough information to conclude this clinic is truly exceptional. As more patients are observed, the shrinkage factor increases and the BLUP will more closely reflect the clinic-specific data.'
                }
            ]
        },

        // ===== Section 5: Intraclass Correlation Coefficient =====
        {
            id: 'ch09-sec05',
            title: 'Intraclass Correlation Coefficient',
            content: `
                <h2>Intraclass Correlation Coefficient</h2>

                <p>The Intraclass Correlation Coefficient (ICC) is a fundamental quantity in multilevel modeling. It quantifies the proportion of total variation attributable to between-group differences and directly measures the degree of within-group similarity.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition 9.6 (Intraclass Correlation Coefficient)</div>
                    <div class="env-body">
                        <p>The <strong>ICC</strong> for the random intercept model is defined as:</p>
                        \\[
                        \\rho = \\frac{\\sigma_u^2}{\\sigma_u^2 + \\sigma_e^2}
                        \\]
                        <p>Equivalently, \\(\\rho\\) is the correlation between any two observations in the same group:</p>
                        \\[
                        \\rho = \\text{Corr}(y_{ij}, y_{ik}) \\quad \\text{for } j \\neq k
                        \\]
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 9.4 (Properties of the ICC)</div>
                    <div class="env-body">
                        <p>The ICC satisfies the following properties:</p>
                        <ol>
                            <li>\\(0 \\leq \\rho < 1\\) (it equals 0 when \\(\\sigma_u^2 = 0\\), i.e., no group effect)</li>
                            <li>\\(\\rho \\to 1\\) as \\(\\sigma_u^2 / \\sigma_e^2 \\to \\infty\\) (groups are perfectly homogeneous internally)</li>
                            <li>\\(\\rho\\) equals the proportion of total variance explained by the grouping structure</li>
                            <li>The effective sample size for estimating the population mean is approximately \\(N / [1 + (\\bar{n} - 1)\\rho]\\), where \\(\\bar{n}\\) is the average group size</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof (Effective Sample Size)</div>
                    <div class="env-body">
                        <p>For balanced groups (\\(n_i = n\\) for all \\(i\\)), the variance of the overall sample mean \\(\\bar{y}\\) is:</p>
                        \\[
                        \\text{Var}(\\bar{y}) = \\frac{\\sigma_u^2 + \\sigma_e^2}{N} \\cdot [1 + (n - 1)\\rho]
                        \\]
                        <p>If observations were truly independent, this variance would be \\((\\sigma_u^2 + \\sigma_e^2)/N\\). The factor \\(D = 1 + (n-1)\\rho\\) is called the <strong>design effect</strong>. The effective sample size is \\(N_{\\text{eff}} = N/D\\).</p>
                        <p>To derive this, write \\(\\bar{y} = \\frac{1}{m} \\sum_i \\bar{y}_i\\) where \\(\\bar{y}_i = \\frac{1}{n} \\sum_j y_{ij}\\). Then \\(\\text{Var}(\\bar{y}_i) = \\sigma_u^2 + \\sigma_e^2/n\\) and the \\(\\bar{y}_i\\) are independent across groups, so:</p>
                        \\[
                        \\text{Var}(\\bar{y}) = \\frac{1}{m}\\left(\\sigma_u^2 + \\frac{\\sigma_e^2}{n}\\right) = \\frac{\\sigma_u^2 + \\sigma_e^2}{mn} \\cdot \\frac{n\\sigma_u^2 + \\sigma_e^2}{\\sigma_u^2 + \\sigma_e^2}
                        \\]
                        <p>Some algebra shows this equals \\(\\frac{\\sigma_u^2 + \\sigma_e^2}{N}[1 + (n-1)\\rho]\\).</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <h3>Practical Significance of the ICC</h3>

                <div class="env-block example">
                    <div class="env-title">Example 9.5 (Design Effect in Cluster-Randomized Trials)</div>
                    <div class="env-body">
                        <p>Consider a cluster-randomized trial with 20 schools and 25 students per school (\\(N = 500\\)). If the ICC for the outcome is \\(\\rho = 0.05\\) (typical for educational outcomes):</p>
                        <ul>
                            <li>Design effect: \\(D = 1 + (25 - 1)(0.05) = 2.2\\)</li>
                            <li>Effective sample size: \\(N_{\\text{eff}} = 500/2.2 \\approx 227\\)</li>
                        </ul>
                        <p>Even with an ICC of only 0.05, the effective sample size is less than half the nominal size. If the ICC were 0.20 (typical for health outcomes within hospitals):</p>
                        <ul>
                            <li>Design effect: \\(D = 1 + 24 \\times 0.20 = 5.8\\)</li>
                            <li>Effective sample size: \\(N_{\\text{eff}} = 500/5.8 \\approx 86\\)</li>
                        </ul>
                        <p>This dramatic reduction underscores why sample size calculations for clustered designs must account for the ICC.</p>
                    </div>
                </div>

                <h3>Estimation of the ICC</h3>

                <p>The ICC is estimated by plugging in the estimated variance components:</p>
                \\[
                \\hat{\\rho} = \\frac{\\hat{\\sigma}_u^2}{\\hat{\\sigma}_u^2 + \\hat{\\sigma}_e^2}
                \\]

                <p>Confidence intervals for the ICC can be obtained via parametric bootstrap or profile likelihood methods. For small \\(m\\), the point estimate of \\(\\rho\\) can be imprecise, and it may be estimated as zero when the true value is small but positive (boundary problem).</p>

                <div class="env-block remark">
                    <div class="env-title">Remark 9.5 (ANOVA-Based ICC Estimation)</div>
                    <div class="env-body">
                        <p>For balanced one-way random effects models, the ICC can also be estimated using the ANOVA method. Let MSB be the between-group mean square and MSW the within-group mean square from a one-way ANOVA. Then:</p>
                        \\[
                        \\hat{\\sigma}_e^2 = MSW, \\quad \\hat{\\sigma}_u^2 = \\frac{MSB - MSW}{n}
                        \\]
                        \\[
                        \\hat{\\rho} = \\frac{MSB - MSW}{MSB + (n-1) \\cdot MSW}
                        \\]
                        <p>This can yield negative estimates when the true ICC is near zero, which is typically truncated to zero. The REML estimator avoids this issue by constraining \\(\\hat{\\sigma}_u^2 \\geq 0\\).</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'A healthcare researcher plans a study with patients nested within 30 primary care practices. Each practice will contribute approximately 40 patients. Previous studies suggest the ICC for blood pressure outcomes is about 0.08. (a) Calculate the design effect and effective sample size. (b) How many total patients would be needed to achieve an effective sample size of 400?',
                    hint: 'Use the design effect formula \\(D = 1 + (n-1)\\rho\\) and solve \\(N/D = 400\\) for part (b).',
                    solution: '(a) With \\(n = 40\\) patients per practice and \\(\\rho = 0.08\\): Design effect: \\(D = 1 + (40 - 1)(0.08) = 1 + 3.12 = 4.12\\). Total patients: \\(N = 30 \\times 40 = 1200\\). Effective sample size: \\(N_{\\text{eff}} = 1200 / 4.12 \\approx 291\\). (b) We need \\(N / D = 400\\), where \\(D = 1 + (n-1)(0.08)\\). If we keep \\(n = 40\\), then \\(N = 400 \\times 4.12 = 1648\\), requiring \\(\\lceil 1648/40 \\rceil = 42\\) practices. Alternatively, we could use more practices with fewer patients each. With \\(n = 20\\): \\(D = 1 + 19 \\times 0.08 = 2.52\\), so \\(N = 400 \\times 2.52 = 1008\\), requiring 51 practices. With \\(n = 10\\): \\(D = 1 + 9 \\times 0.08 = 1.72\\), so \\(N = 688\\), requiring 69 practices. In general, for a fixed total cost, it is more efficient to sample more clusters with fewer observations each when the ICC is substantial, because additional observations within a cluster provide diminishing information.'
                },
                {
                    question: 'Show that for the random intercept model with balanced groups, the unconditional variance of the overall sample mean \\(\\bar{y}\\) can be decomposed as \\(\\text{Var}(\\bar{y}) = \\sigma_u^2/m + \\sigma_e^2/(mn)\\). Verify this equals \\((\\sigma_u^2 + \\sigma_e^2)[1 + (n-1)\\rho]/(mn)\\).',
                    hint: 'Use the law of total variance: \\(\\text{Var}(\\bar{y}) = E[\\text{Var}(\\bar{y} \\mid \\mathbf{u})] + \\text{Var}(E[\\bar{y} \\mid \\mathbf{u}])\\), where \\(\\mathbf{u} = (u_1, \\ldots, u_m)\\).',
                    solution: 'Write \\(\\bar{y} = \\frac{1}{m} \\sum_{i=1}^m \\bar{y}_i\\) where \\(\\bar{y}_i = \\frac{1}{n} \\sum_{j=1}^n y_{ij}\\). Since groups are independent: \\(\\text{Var}(\\bar{y}) = \\frac{1}{m^2} \\sum_{i=1}^m \\text{Var}(\\bar{y}_i) = \\frac{1}{m} \\text{Var}(\\bar{y}_i)\\). For any group: \\(\\bar{y}_i = \\beta_0 + \\bar{x}_i^\\top \\boldsymbol{\\beta} + u_i + \\bar{e}_i\\). So \\(\\text{Var}(\\bar{y}_i) = \\text{Var}(u_i) + \\text{Var}(\\bar{e}_i) = \\sigma_u^2 + \\sigma_e^2/n\\). Therefore: \\(\\text{Var}(\\bar{y}) = \\frac{1}{m}(\\sigma_u^2 + \\sigma_e^2/n) = \\frac{\\sigma_u^2}{m} + \\frac{\\sigma_e^2}{mn}\\). To verify the equivalence, substitute \\(\\rho = \\sigma_u^2/(\\sigma_u^2 + \\sigma_e^2)\\) into \\(\\frac{\\sigma_u^2 + \\sigma_e^2}{mn}[1 + (n-1)\\rho]\\): \\(= \\frac{\\sigma_u^2 + \\sigma_e^2}{mn} \\cdot \\frac{\\sigma_u^2 + \\sigma_e^2 + (n-1)\\sigma_u^2}{\\sigma_u^2 + \\sigma_e^2} = \\frac{n\\sigma_u^2 + \\sigma_e^2}{mn} = \\frac{\\sigma_u^2}{m} + \\frac{\\sigma_e^2}{mn}\\). This confirms the two expressions are identical.'
                }
            ]
        },

        // ===== Section 6: Diagnostics for Random Intercept Models =====
        {
            id: 'ch09-sec06',
            title: 'Diagnostics for Random Intercept Models',
            content: `
                <h2>Diagnostics for Random Intercept Models</h2>

                <p>As with any statistical model, fitting a random intercept model is only the beginning. We must verify that the model assumptions are reasonable and identify potential problems. Mixed effects models have more assumptions than standard regression, requiring diagnostics at multiple levels.</p>

                <h3>Types of Residuals</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 9.7 (Residuals in Mixed Effects Models)</div>
                    <div class="env-body">
                        <p>Several types of residuals arise in mixed effects models:</p>
                        <ul>
                            <li><strong>Marginal residuals:</strong> \\(\\hat{\\epsilon}_{ij}^{(m)} = y_{ij} - \\mathbf{x}_{ij}^\\top \\hat{\\boldsymbol{\\beta}}\\). These ignore the random effects and reflect total residual variation.</li>
                            <li><strong>Conditional residuals:</strong> \\(\\hat{e}_{ij} = y_{ij} - \\mathbf{x}_{ij}^\\top \\hat{\\boldsymbol{\\beta}} - \\hat{u}_i\\). These are the estimated within-group errors, obtained after accounting for the predicted random effects.</li>
                            <li><strong>Predicted random effects:</strong> \\(\\hat{u}_i\\) (the BLUPs). These should follow a normal distribution with mean 0 and variance \\(\\sigma_u^2\\).</li>
                        </ul>
                    </div>
                </div>

                <h3>Diagnostic Checks</h3>

                <p>The following diagnostics should be performed routinely:</p>

                <div class="env-block remark">
                    <div class="env-title">Remark 9.6 (Level-1 Diagnostics: Conditional Residuals)</div>
                    <div class="env-body">
                        <p>The conditional residuals \\(\\hat{e}_{ij}\\) should satisfy:</p>
                        <ol>
                            <li><strong>Normality:</strong> A Q-Q plot of \\(\\hat{e}_{ij}\\) should be approximately linear. Departures suggest the within-group error distribution is non-normal (heavy tails, skewness).</li>
                            <li><strong>Homoscedasticity:</strong> A plot of \\(\\hat{e}_{ij}\\) vs. fitted values \\(\\hat{y}_{ij}\\) should show constant spread. Fan-shaped patterns indicate heteroscedasticity, suggesting that the variance may depend on covariates or on the mean.</li>
                            <li><strong>Independence:</strong> For longitudinal data, plot \\(\\hat{e}_{ij}\\) against time or lag-1 residuals. Systematic patterns suggest serial correlation not captured by the random intercept alone.</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 9.7 (Level-2 Diagnostics: Random Effects)</div>
                    <div class="env-body">
                        <p>The predicted random effects \\(\\hat{u}_i\\) should satisfy:</p>
                        <ol>
                            <li><strong>Normality:</strong> A Q-Q plot of \\(\\hat{u}_i\\) against normal quantiles should be approximately linear. Note that with few groups (small \\(m\\)), this plot has low power to detect non-normality. Additionally, BLUPs are shrunk, so they may appear more normal than the true random effects.</li>
                            <li><strong>Independence from covariates:</strong> Plot \\(\\hat{u}_i\\) against group-level covariates or group means of individual-level covariates. A trend suggests the random effects assumption (\\(u_i \\perp \\mathbf{x}_{ij}\\)) is violated, potentially indicating endogeneity.</li>
                            <li><strong>Outlier detection:</strong> Groups with unusually large \\(|\\hat{u}_i|\\) may be outliers. Consider whether these reflect data errors, truly exceptional groups, or model misspecification.</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 9.5 (Variance of BLUPs Under the Model)</div>
                    <div class="env-body">
                        <p>Under the assumed model, the variance of the BLUP \\(\\hat{u}_i\\) is not \\(\\sigma_u^2\\) but rather:</p>
                        \\[
                        \\text{Var}(\\hat{u}_i) = \\sigma_u^2 \\cdot \\lambda_i = \\frac{n_i \\sigma_u^4}{n_i \\sigma_u^2 + \\sigma_e^2}
                        \\]
                        <p>This is always less than \\(\\sigma_u^2\\) because BLUPs are shrunk. For a proper Q-Q diagnostic, standardize by dividing \\(\\hat{u}_i\\) by \\(\\sqrt{\\text{Var}(\\hat{u}_i)}\\) rather than by \\(\\sigma_u\\).</p>
                    </div>
                </div>

                <h3>Model Adequacy and Extensions</h3>

                <div class="env-block example">
                    <div class="env-title">Example 9.6 (Diagnosing the Need for Random Slopes)</div>
                    <div class="env-body">
                        <p>A common extension of the random intercept model is the random slopes model, which allows the effect of a covariate to vary across groups. A simple diagnostic is to plot the group-specific OLS slope estimates against the group means. If there is substantial variation in slopes across groups, a random intercept model may be insufficient.</p>
                        <p>For example, if we model student test scores as a function of study hours with a random intercept for classrooms, but the effect of study hours varies markedly across classrooms (perhaps due to different teaching styles), then the conditional residuals may show heteroscedasticity or patterns when plotted against hours. Adding a random slope for hours would address this.</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning 9.1 (Common Pitfalls in Mixed Model Diagnostics)</div>
                    <div class="env-body">
                        <ol>
                            <li><strong>Confusing marginal and conditional residuals.</strong> Marginal residuals include the random effect signal, so they may appear non-normal or heteroscedastic even when the model is correct. Always use conditional residuals for level-1 diagnostics.</li>
                            <li><strong>Over-interpreting Q-Q plots of BLUPs.</strong> With small \\(m\\), the Q-Q plot of \\(\\hat{u}_i\\) has very low power. Moreover, BLUPs are shrunk toward zero, making them appear more normal than the true random effects. Non-normality of random effects is often not consequential for inference about fixed effects.</li>
                            <li><strong>Ignoring influential groups.</strong> A single outlier group can heavily influence variance component estimates. Always check for influential clusters using Cook's distance analogs or case-deletion diagnostics.</li>
                            <li><strong>Boundary estimates.</strong> If \\(\\hat{\\sigma}_u^2 = 0\\), the random intercept is unnecessary and the model reduces to ordinary regression. This may indicate truly zero group-level variation, or it may arise because the variance component estimate hit the boundary of the parameter space. Likelihood ratio tests for variance components at the boundary require special handling (the null distribution is a mixture of \\(\\chi^2\\) distributions).</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 9.8 (Testing \\(\\sigma_u^2 = 0\\))</div>
                    <div class="env-body">
                        <p>Testing \\(H_0: \\sigma_u^2 = 0\\) (no random intercept needed) against \\(H_1: \\sigma_u^2 > 0\\) is a boundary testing problem because the null hypothesis places the parameter on the boundary of the parameter space \\([0, \\infty)\\). The standard likelihood ratio test statistic \\(\\Lambda = -2(\\ell_0 - \\ell_1)\\) does not follow a \\(\\chi^2_1\\) distribution under \\(H_0\\). Instead, it follows a 50:50 mixture of \\(\\chi^2_0\\) (a point mass at 0) and \\(\\chi^2_1\\):</p>
                        \\[
                        P(\\Lambda > c) = \\frac{1}{2} P(\\chi^2_1 > c) \\quad \\text{for } c > 0
                        \\]
                        <p>This means the naive \\(\\chi^2_1\\) test is conservative (the true p-value is half the \\(\\chi^2_1\\) p-value). This result is due to Self and Liang (1987) and Stram and Lee (1994).</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'After fitting a random intercept model to data from 25 clinics, you observe that the Q-Q plot of the predicted random effects shows a clear S-shaped pattern (lighter tails than normal). Discuss (a) whether this is likely to affect inference about the fixed effects, and (b) what modifications you might consider.',
                    hint: 'The robustness of fixed effects inference to random effects distributional assumptions is a well-studied topic. Think about what drives the properties of the fixed effects estimator.',
                    solution: '(a) Non-normality of random effects generally has limited impact on inference about fixed effects. The fixed effects estimator \\(\\hat{\\boldsymbol{\\beta}}\\) is consistent under weaker conditions than normality of \\(u_i\\), and its asymptotic distribution (as \\(m \\to \\infty\\)) depends primarily on the first two moments of the random effects distribution, not its full shape. With 25 clinics, the central limit theorem provides reasonable coverage for fixed effects confidence intervals even if \\(u_i\\) is non-normal. Simulation studies (e.g., McCulloch and Neuhaus, 2011) confirm that fixed effects estimates and their standard errors are robust to moderate departures from normality of random effects. (b) However, if the non-normality is severe, or if inference about the random effects themselves is important (e.g., for prediction or ranking of clinics), modifications may be warranted: (i) Use a heavier-tailed distribution for the random effects, such as a t-distribution, which accommodates both heavier and lighter tails through the degrees of freedom parameter. (ii) Use a nonparametric mixing distribution (NPML), which places no parametric assumption on the distribution of \\(u_i\\). (iii) Use a bootstrap to construct confidence intervals for fixed effects, which is valid regardless of the random effects distribution. In this specific case, lighter tails (S-shape) may suggest that the clinics are more homogeneous than a normal distribution predicts, which is generally less problematic than heavy tails.'
                },
                {
                    question: 'A researcher fits a random intercept model and finds \\(\\hat{\\sigma}_u^2 = 0\\) (the estimate is on the boundary). The likelihood ratio test statistic comparing the mixed model to the standard linear model is \\(\\Lambda = 3.2\\). Using the correct boundary-adjusted null distribution, compute the p-value and state your conclusion at the 5% significance level.',
                    hint: 'Under \\(H_0: \\sigma_u^2 = 0\\), the LRT statistic follows a 50:50 mixture of \\(\\chi^2_0\\) and \\(\\chi^2_1\\). Recall that \\(P(\\chi^2_1 > 3.84) = 0.05\\).',
                    solution: 'Wait, there seems to be a contradiction. If \\(\\hat{\\sigma}_u^2 = 0\\), the mixed model reduces to the standard linear model, so the LRT statistic should be 0, not 3.2. Let me re-read the problem. The scenario must be that the researcher obtained \\(\\Lambda = 3.2\\) from comparing a model with random intercepts to one without, where the random intercept model has \\(\\hat{\\sigma}_u^2 > 0\\) (not exactly zero). The p-value calculation proceeds as follows: Under the boundary-adjusted null distribution, \\(P(\\Lambda > c) = \\frac{1}{2} P(\\chi^2_1 > c)\\) for \\(c > 0\\). For \\(\\Lambda = 3.2\\): \\(P(\\chi^2_1 > 3.2) \\approx 0.0736\\). Therefore the boundary-adjusted p-value is \\(\\frac{1}{2}(0.0736) = 0.0368\\). Since \\(0.0368 < 0.05\\), we reject \\(H_0\\) at the 5% significance level. There is statistically significant evidence of between-group variation, and the random intercept is warranted. Note that the naive \\(\\chi^2_1\\) p-value of 0.0736 would lead to a different conclusion (fail to reject), illustrating why the boundary correction matters.'
                }
            ]
        }
    ]
});
