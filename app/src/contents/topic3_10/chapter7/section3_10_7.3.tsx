import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GaloisSolvabilityTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この節では、「方程式が冪根で解ける」ことを体の拡大の言葉で定義し、それがガロア群の可解性と同値であるというガロアの定理を証明します。証明の道具は 2 つの補題です。1 の冪根を添加する拡大と、1 の冪根を含む体に冪根を添加する拡大（クンマー拡大）は、どちらもガロア群がアーベル群になります。これにより、冪根の添加の列が、ガロア群の可解列と対応します。この節では、基礎体の標数を主に <InlineMath math="0" /> とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">冪根拡大と 2 つの補題</h2>

            <p className="leading-relaxed">
                解の公式で根を表すとは、係数から出発して四則演算と冪根を取る操作を繰り返し、根に到達することです。これを体の塔として定式化します。
            </p>

            <ContentBox type="definition" title="Definition 7.3-1 (冪根拡大)">
                <p>体の拡大の列</p>
                <BlockMath math="F = K_0 \subset K_1 \subset \cdots \subset K_m" />
                <p>で、各 <InlineMath math="i" /> について <InlineMath math="K_i = K_{i-1}(a_i)" />、<InlineMath math="a_i^{n_i} \in K_{i-1}" />（<InlineMath math="n_i \geq 1" />）となるものを<b>冪根拡大の塔</b>といい、<InlineMath math="K_m/F" /> を<b>冪根拡大（radical extension）</b>という。<InlineMath math="f \in F[x]" /> の分解体が <InlineMath math="F" /> のある冪根拡大に含まれるとき、<InlineMath math="f" /> は<b>冪根で解ける（solvable by radicals）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (冪根で解ける方程式)">
                <p>(1) <InlineMath math="\mathrm{char}\,F \neq 2" /> とし、<InlineMath math="f = x^2 + bx + c \in F[x]" /> とする。根は <InlineMath math="(-b \pm a)/2" />（<InlineMath math="a^2 = b^2 - 4c" />）なので、分解体は <InlineMath math="F(a)" /> で、<InlineMath math="F \subset F(a)" /> は冪根拡大の塔である。これが 2 次方程式の解の公式の内容である。</p>
                <p className="mt-2">(2) <InlineMath math="x^3 - 2 \in \mathbb{Q}[x]" /> の分解体 <InlineMath math="\mathbb{Q}(\omega, \sqrt[3]{2})" /> について、</p>
                <BlockMath math="\mathbb{Q} \subset \mathbb{Q}(\omega) \subset \mathbb{Q}(\omega, \sqrt[3]{2})" />
                <p>は <InlineMath math="\omega^3 = 1 \in \mathbb{Q}" />、<InlineMath math="(\sqrt[3]{2})^3 = 2 \in \mathbb{Q}(\omega)" /> なので冪根拡大の塔である。よって <InlineMath math="x^3 - 2" /> は冪根で解ける。</p>
            </ContentBox>

            <p className="leading-relaxed">
                1 つ目の補題は、1 の冪根の添加についてです。第 6 章の円分体の議論を、一般の基礎体で行います。
            </p>

            <ContentBox type="lemma" title="Lemma 7.3-1 (1 の冪根の添加)">
                <p><InlineMath math="\mathrm{char}\,F \nmid n" /> とし、<InlineMath math="\zeta" /> を <InlineMath math="F" /> のある拡大体における 1 の原始 <InlineMath math="n" /> 乗根とする。このとき <InlineMath math="F(\zeta)/F" /> はガロア拡大であり、<InlineMath math="\mathrm{Gal}(F(\zeta)/F)" /> は <InlineMath math="(\mathbb{Z}/n\mathbb{Z})^\times" /> の部分群と同型である。特にアーベル群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x^n - 1" /> の微分 <InlineMath math="nx^{n-1}" /> は、<InlineMath math="n \neq 0" />（<InlineMath math="F" /> の中で）なので <InlineMath math="x^n - 1" /> と共通根をもたず、<InlineMath math="x^n - 1" /> は重根をもたない（Theorem 2.1-1）。その根は <InlineMath math="1, \zeta, \ldots, \zeta^{n-1}" /> であり、すべて <InlineMath math="F(\zeta)" /> に属するので、<InlineMath math="F(\zeta)" /> は分離多項式 <InlineMath math="x^n - 1" /> の分解体で、<InlineMath math="F(\zeta)/F" /> はガロア拡大である（Proposition 5.1-2）。</p>
                <p className="mt-2"><InlineMath math="\sigma \in \mathrm{Gal}(F(\zeta)/F)" /> について、<InlineMath math="\sigma(\zeta)" /> も 1 の原始 <InlineMath math="n" /> 乗根なので、<InlineMath math="\sigma(\zeta) = \zeta^{a_\sigma}" />（<InlineMath math="a_\sigma \in (\mathbb{Z}/n\mathbb{Z})^\times" />）と書ける。</p>
                <BlockMath math="\sigma\tau(\zeta) = \sigma(\zeta^{a_\tau}) = \zeta^{a_\sigma a_\tau}" />
                <p>より <InlineMath math="\sigma \mapsto a_\sigma" /> は準同型であり、<InlineMath math="\sigma" /> は <InlineMath math="\sigma(\zeta)" /> で決まるので単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ガロア群が <InlineMath math="(\mathbb{Z}/n\mathbb{Z})^\times" /> 全体になるとは限りません。2 つの例で比べます。
            </p>

            <ContentBox type="example" title="Example 7.3-2 (1 の 3 乗根の添加)">
                <p>(1) <InlineMath math="F = \mathbb{Q}" />、<InlineMath math="n = 3" /> のとき、<InlineMath math="\omega" /> の最小多項式は <InlineMath math="x^2 + x + 1" /> で、<InlineMath math="\mathrm{Gal}(\mathbb{Q}(\omega)/\mathbb{Q}) \cong \mathbb{Z}/2\mathbb{Z} \cong (\mathbb{Z}/3\mathbb{Z})^\times" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="F = \mathbb{F}_2" />、<InlineMath math="n = 3" /> のとき、<InlineMath math="x^2 + x + 1" /> は <InlineMath math="\mathbb{F}_2" /> に根をもたないので既約で、<InlineMath math="\mathbb{F}_2(\omega) = \mathbb{F}_4" /> である。ガロア群はフロベニウス写像 <InlineMath math="\omega \mapsto \omega^2" /> で生成される位数 2 の群で、やはり <InlineMath math="(\mathbb{Z}/3\mathbb{Z})^\times" /> と同型である。一方 <InlineMath math="F = \mathbb{F}_4" /> なら <InlineMath math="\omega \in F" /> で、ガロア群は自明な部分群になる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                2 つ目の補題は、1 の冪根を含む体の上で、冪根の添加と巡回拡大が対応することを述べます。逆向きの (2) の証明では、<b>ラグランジュの分解式</b>と呼ばれる元を、デデキントの補題を使って構成します。
            </p>

            <ContentBox type="lemma" title="Lemma 7.3-2 (クンマー拡大)">
                <p><InlineMath math="\mathrm{char}\,F \nmid n" /> とし、<InlineMath math="F" /> は 1 の原始 <InlineMath math="n" /> 乗根 <InlineMath math="\zeta" /> を含むとする。</p>
                <p className="mt-2">(1) <InlineMath math="a \in F^\times" /> とし、<InlineMath math="\alpha" /> を <InlineMath math="x^n - a" /> の根とする。このとき <InlineMath math="F(\alpha)/F" /> はガロア拡大で、ガロア群は位数が <InlineMath math="n" /> の約数の巡回群である。</p>
                <p className="mt-2">(2) <InlineMath math="K/F" /> がガロア拡大で、<InlineMath math="\mathrm{Gal}(K/F)" /> が位数 <InlineMath math="n" /> の巡回群なら、<InlineMath math="K = F(\beta)" />、<InlineMath math="\beta^n \in F" /> となる <InlineMath math="\beta" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\alpha \neq 0" /> なので、<InlineMath math="\zeta^k\alpha" />（<InlineMath math="k = 0, \ldots, n - 1" />）は相異なる <InlineMath math="n" /> 個の根で、すべて <InlineMath math="F(\alpha)" /> に属する。よって <InlineMath math="F(\alpha)" /> は分離多項式 <InlineMath math="x^n - a" /> の分解体で、<InlineMath math="F(\alpha)/F" /> はガロア拡大である。<InlineMath math="\sigma" /> をガロア群の元とすると <InlineMath math="\sigma(\alpha) = \zeta^{k_\sigma}\alpha" />（<InlineMath math="k_\sigma \in \mathbb{Z}/n\mathbb{Z}" />）と書け、<InlineMath math="\zeta \in F" /> は固定されるので</p>
                <BlockMath math="\sigma\tau(\alpha) = \sigma(\zeta^{k_\tau}\alpha) = \zeta^{k_\sigma + k_\tau}\alpha" />
                <p>である。よって <InlineMath math="\sigma \mapsto k_\sigma" /> は <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> への単射準同型であり、ガロア群は巡回群 <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の部分群、すなわち位数が <InlineMath math="n" /> の約数の巡回群である。</p>
                <p className="mt-2">(2) <InlineMath math="\sigma" /> を <InlineMath math="\mathrm{Gal}(K/F)" /> の生成元とする。<InlineMath math="\gamma \in K" /> に対し</p>
                <BlockMath math="\beta = \sum_{i=0}^{n-1} \zeta^{-i}\sigma^i(\gamma)" />
                <p>とおく（ラグランジュの分解式）。<InlineMath math="\mathrm{id}, \sigma, \ldots, \sigma^{n-1}" /> は相異なる準同型 <InlineMath math="K^\times \to K^\times" /> なので、デデキントの補題（Lemma 5.2-1）より、<InlineMath math="\beta \neq 0" /> となる <InlineMath math="\gamma" /> がとれる。<InlineMath math="\sigma(\zeta) = \zeta" />、<InlineMath math="\sigma^n = \mathrm{id}" />、<InlineMath math="\zeta^{-n} = 1" /> を使うと</p>
                <BlockMath math="\begin{aligned} \sigma(\beta) &= \sum_{i=0}^{n-1} \zeta^{-i}\sigma^{i+1}(\gamma) \\ &= \zeta\sum_{i=0}^{n-1} \zeta^{-(i+1)}\sigma^{i+1}(\gamma) = \zeta\beta \end{aligned}" />
                <p>である。よって <InlineMath math="\sigma^i(\beta) = \zeta^i\beta" /> で、これらは <InlineMath math="i = 0, \ldots, n - 1" /> で相異なるから、<InlineMath math="\beta" /> を固定するのは <InlineMath math="\mathrm{id}" /> だけである。ガロアの基本定理より <InlineMath math="F(\beta) = K^{\{\mathrm{id}\}} = K" /> である。また <InlineMath math="\sigma(\beta^n) = \zeta^n\beta^n = \beta^n" /> なので、<InlineMath math="\beta^n" /> はガロア群全体で固定され、<InlineMath math="\beta^n \in F" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                補題の (1) と (2) を、具体的な拡大で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.3-3 (クンマー拡大とラグランジュの分解式)">
                <p>(1) <InlineMath math="F = \mathbb{Q}(\omega)" />、<InlineMath math="n = 3" />、<InlineMath math="a = 2" /> とすると、<InlineMath math="F(\sqrt[3]{2})/F" /> は次数 3 のガロア拡大で（Example 5.1-4 より <InlineMath math="[\mathbb{Q}(\omega, \sqrt[3]{2}) : \mathbb{Q}(\omega)] = 3" />）、ガロア群は <InlineMath math="\sqrt[3]{2} \mapsto \omega\sqrt[3]{2}" /> で生成される位数 3 の巡回群である。</p>
                <p className="mt-2">(2) <InlineMath math="F = \mathbb{Q}" />、<InlineMath math="K = \mathbb{Q}(\sqrt{2})" />、<InlineMath math="n = 2" />、<InlineMath math="\zeta = -1" /> とし、<InlineMath math="\sigma" /> を <InlineMath math="\sqrt{2} \mapsto -\sqrt{2}" /> とする。<InlineMath math="\gamma = 1 + \sqrt{2}" /> とすると、分解式は</p>
                <BlockMath math="\beta = \gamma - \sigma(\gamma) = (1 + \sqrt{2}) - (1 - \sqrt{2}) = 2\sqrt{2}" />
                <p>で、<InlineMath math="K = \mathbb{Q}(\beta)" />、<InlineMath math="\beta^2 = 8 \in \mathbb{Q}" /> である。一方 <InlineMath math="\gamma = 1" /> とすると <InlineMath math="\beta = 0" /> となり、<InlineMath math="\gamma" /> の選び方が必要であることがわかる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガロアの可解性定理</h2>

            <p className="leading-relaxed">
                2 つの補題とガロアの基本定理を組み合わせると、この章の主定理が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (ガロアの可解性定理)">
                <p><InlineMath math="F" /> を標数 <InlineMath math="0" /> の体、<InlineMath math="f \in F[x]" /> を重根をもたない多項式とする。<InlineMath math="f" /> が冪根で解けるための必要十分条件は、<InlineMath math="\mathrm{Gal}(f)" /> が可解群であることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K" /> を <InlineMath math="f" /> の分解体、<InlineMath math="G = \mathrm{Gal}(K/F)" /> とする。標数 <InlineMath math="0" /> なので、Lemma 7.3-1 と 7.3-2 の条件 <InlineMath math="\mathrm{char}\,F \nmid n" /> は常に満たされ、どの多項式も既約因子は重根をもたない。</p>
                <p className="mt-4">（<InlineMath math="\Rightarrow" />）<InlineMath math="K \subset K_m" /> となる冪根拡大の塔 <InlineMath math="K_i = K_{i-1}(a_i)" />、<InlineMath math="a_i^{n_i} \in K_{i-1}" /> をとり、<InlineMath math="n = n_1 \cdots n_m" /> とする。</p>
                <p className="mt-2"><b>段階 1（塔をガロア拡大にする）</b> <InlineMath math="a_1, \ldots, a_m" /> の <InlineMath math="F" /> 上の最小多項式と <InlineMath math="x^n - 1" /> の積の分解体を <InlineMath math="N" /> とする（<InlineMath math="K_m" /> を含むようにとる）。<InlineMath math="N/F" /> はガロア拡大で、<InlineMath math="N" /> は 1 の原始 <InlineMath math="n" /> 乗根 <InlineMath math="\zeta" /> と、<InlineMath math="\tau(a_i)" />（<InlineMath math="\tau \in \mathrm{Gal}(N/F)" />）で生成される（最小多項式の根は <InlineMath math="\tau(a_i)" /> の形である。Proposition 5.5-1）。<InlineMath math="F(\zeta)" /> から出発して、<InlineMath math="i = 1, 2, \ldots, m" /> の順に元 <InlineMath math="\tau(a_i)" /> をすべて 1 つずつ添加する。<InlineMath math="\tau(a_i)^{n_i} = \tau(a_i^{n_i})" /> は <InlineMath math="F" /> と <InlineMath math="\tau(a_1), \ldots, \tau(a_{i-1})" /> で生成される体に属するので、その時点の体に属する。こうして冪根拡大の塔</p>
                <BlockMath math="F \subset F(\zeta) = N_0 \subset N_1 \subset \cdots \subset N_r = N" />
                <p>で、<InlineMath math="N_j = N_{j-1}(b_j)" />、<InlineMath math="b_j^{d_j} \in N_{j-1}" />、<InlineMath math="d_j \mid n" /> となるものが得られる。</p>
                <p className="mt-2"><b>段階 2（ガロア群の可解列）</b> <InlineMath math="N_{j-1}" /> は 1 の原始 <InlineMath math="d_j" /> 乗根 <InlineMath math="\zeta^{n/d_j}" /> を含むので、Lemma 7.3-2 (1) より <InlineMath math="N_j/N_{j-1}" /> は巡回群をガロア群とするガロア拡大である。また Lemma 7.3-1 より <InlineMath math="F(\zeta)/F" /> はアーベル群をガロア群とするガロア拡大である。<InlineMath math="H = \mathrm{Gal}(N/F)" />、<InlineMath math="H_j = \mathrm{Gal}(N/N_j)" /> とおく。<InlineMath math="N/N_{j-1}" /> はガロア拡大（Corollary 5.2-1）なので、Theorem 5.4-1 より <InlineMath math="H_j \trianglelefteq H_{j-1}" />、<InlineMath math="H_{j-1}/H_j \cong \mathrm{Gal}(N_j/N_{j-1})" /> はアーベル群である。同様に <InlineMath math="H_0 \trianglelefteq H" />、<InlineMath math="H/H_0 \cong \mathrm{Gal}(F(\zeta)/F)" /> もアーベル群である。よって</p>
                <BlockMath math="H \supset H_0 \supset H_1 \supset \cdots \supset H_r = \{\mathrm{id}\}" />
                <p>は可解列で、<InlineMath math="H" /> は可解である。<InlineMath math="K/F" /> はガロア拡大なので、Theorem 5.4-1 より <InlineMath math="G \cong H/\mathrm{Gal}(N/K)" /> であり、Proposition 7.1-1 (1) より <InlineMath math="G" /> は可解である。</p>
                <p className="mt-4">（<InlineMath math="\Leftarrow" />）<InlineMath math="G" /> が可解とし、<InlineMath math="n = |G|" />、<InlineMath math="\zeta" /> を <InlineMath math="K" /> のある拡大体における 1 の原始 <InlineMath math="n" /> 乗根とする。<InlineMath math="F' = F(\zeta)" />、<InlineMath math="K' = K(\zeta)" /> とおく。推進定理（Theorem 5.4-2）より <InlineMath math="K'/F'" /> はガロア拡大で、<InlineMath math="G' = \mathrm{Gal}(K'/F')" /> は <InlineMath math="G" /> の部分群と同型なので、可解で位数は <InlineMath math="n" /> の約数である。Proposition 7.1-1 (3) より、</p>
                <BlockMath math="G' = H_0 \supset H_1 \supset \cdots \supset H_r = \{\mathrm{id}\}" />
                <p>で、<InlineMath math="H_{i-1}/H_i" /> が素数 <InlineMath math="p_i" /> 位数の巡回群であるものがある。<InlineMath math="p_i" /> は <InlineMath math="|G'|" /> の約数なので <InlineMath math="n" /> の約数である。<InlineMath math="E_i = K'^{H_i}" /> とおくと、ガロアの基本定理より <InlineMath math="E_0 = F'" />、<InlineMath math="E_r = K'" /> であり、<InlineMath math="K'/E_{i-1}" /> のガロア群は <InlineMath math="H_{i-1}" /> である。Theorem 5.4-1 より <InlineMath math="E_i/E_{i-1}" /> はガロア群 <InlineMath math="H_{i-1}/H_i" />（位数 <InlineMath math="p_i" /> の巡回群）のガロア拡大である。<InlineMath math="E_{i-1}" /> は 1 の原始 <InlineMath math="p_i" /> 乗根 <InlineMath math="\zeta^{n/p_i}" /> を含むので、Lemma 7.3-2 (2) より <InlineMath math="E_i = E_{i-1}(b_i)" />、<InlineMath math="b_i^{p_i} \in E_{i-1}" /> と書ける。よって</p>
                <BlockMath math="F \subset F(\zeta) = E_0 \subset E_1 \subset \cdots \subset E_r = K'" />
                <p>は冪根拡大の塔（<InlineMath math="\zeta^n = 1 \in F" />）であり、<InlineMath math="K \subset K'" /> なので <InlineMath math="f" /> は冪根で解ける。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                定理を 2 つの方向で使ってみます。
            </p>

            <ContentBox type="example" title="Example 7.3-4 (可解性定理の応用)">
                <p>(1) 標数 <InlineMath math="0" /> の体上の、重根をもたない 4 次以下の多項式 <InlineMath math="f" /> について、<InlineMath math="\mathrm{Gal}(f)" /> は <InlineMath math="S_4" />（または <InlineMath math="S_3" />、<InlineMath math="S_2" />、<InlineMath math="S_1" />）の部分群である。<InlineMath math="S_4" /> は可解（Example 7.1-1）なので、Proposition 7.1-1 (1) より <InlineMath math="\mathrm{Gal}(f)" /> は可解であり、<InlineMath math="f" /> は冪根で解ける。これが 3 次・4 次方程式の解の公式（カルダノ、フェラーリ）の存在の理由である。</p>
                <p className="mt-2">(2) <InlineMath math="f = x^5 - 2 \in \mathbb{Q}[x]" /> の分解体は <InlineMath math="K = \mathbb{Q}(\zeta_5, \sqrt[5]{2})" /> である。<InlineMath math="[\mathbb{Q}(\zeta_5) : \mathbb{Q}] = 4" /> と <InlineMath math="[\mathbb{Q}(\sqrt[5]{2}) : \mathbb{Q}] = 5" />（アイゼンシュタインの判定法）はともに <InlineMath math="[K : \mathbb{Q}]" /> を割り、<InlineMath math="[K : \mathbb{Q}] \leq 4 \cdot 5" /> なので <InlineMath math="[K : \mathbb{Q}] = 20" /> である。<InlineMath math="\sigma \in \mathrm{Gal}(f)" /> は <InlineMath math="\zeta_5 \mapsto \zeta_5^{a}" />、<InlineMath math="\sqrt[5]{2} \mapsto \zeta_5^{b}\sqrt[5]{2}" />（<InlineMath math="a \in \mathbb{F}_5^\times" />、<InlineMath math="b \in \mathbb{F}_5" />）の形で、根 <InlineMath math="\zeta_5^k\sqrt[5]{2}" /> の添字には <InlineMath math="k \mapsto ak + b" /> と作用する。よって <InlineMath math="\mathrm{Gal}(f)" /> は Example 7.1-2 の位数 20 のアフィン群と同型で、可解である。実際 <InlineMath math="\mathbb{Q} \subset \mathbb{Q}(\zeta_5) \subset K" /> は冪根拡大の塔である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                標数 <InlineMath math="0" /> の仮定について補足します。
            </p>

            <ContentBox type="remark" title="正標数での可解性">
                <p>正標数 <InlineMath math="p" /> では、Lemma 7.3-2 が <InlineMath math="n = p" /> のとき使えません。実際、<InlineMath math="\mathbb{F}_p(t)" /> 上の <InlineMath math="x^p - x - t" /> の分解体は位数 <InlineMath math="p" /> の巡回拡大ですが、冪根の添加では得られません。標数 <InlineMath math="p" /> の次数 <InlineMath math="p" /> の巡回拡大は、このような <InlineMath math="x^p - x - a" /> の根の添加（<b>アルティン＝シュライアー拡大</b>）で記述されます。冪根拡大の定義にこの種の添加を加えると、正標数でもガロアの可解性定理が成り立ちます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>冪根の添加を繰り返して得られる拡大を冪根拡大といい、分解体が冪根拡大に含まれる方程式を、冪根で解けるという。</li>
                    <li>1 の冪根の添加はアーベル拡大であり、1 の冪根を含む体では、冪根の添加と巡回拡大が対応する（クンマー拡大）。</li>
                    <li>標数 <InlineMath math="0" /> では、方程式が冪根で解けることと、ガロア群が可解群であることは同値である（ガロアの可解性定理）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
