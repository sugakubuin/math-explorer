import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SectionExteriorAlgebra() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §4.1 では次数 <InlineMath math="k" /> ごとに外積空間 <InlineMath math="\Lambda^k V" /> を作りました。テンソル代数 <InlineMath math="T(V)" />（§3.2）がテンソル積 <InlineMath math="V^{\otimes k}" /> を全次数まとめた代数だったように、外積空間を全次数まとめると、ウェッジ積を乗法とする代数になります。これが外積代数です。この節では、外積代数を <InlineMath math="T(V)" /> の剰余環として構成し、基底と次元を決定し、ウェッジ積の次数付き可換性を示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">外積代数の構成</h2>

            <p className="leading-relaxed">
                <InlineMath math="v \wedge v = 0" /> という規則を、テンソル代数の中で一度に課します。環論の言葉では、<InlineMath math="v \otimes v" /> で生成される両側イデアルで割ることになります（3-9 環論 の Definition 2.1-1、Definition 2.3-1）。
            </p>

            <ContentBox type="definition" title="Definition 4.2-1 (外積代数)">
                <p><InlineMath math="v \otimes v" />（<InlineMath math="v \in V" />）全体で生成される <InlineMath math="T(V)" /> の両側イデアルを <InlineMath math="I" /> とし、剰余環</p>
                <BlockMath math="\Lambda(V) = T(V) / I" />
                <p>を <InlineMath math="V" /> の<b>外積代数（exterior algebra）</b>または<b>グラスマン代数（Grassmann algebra）</b>という。<InlineMath math="\bigwedge V" />、<InlineMath math="\Lambda^{\bullet} V" /> とも書く。<InlineMath math="\Lambda(V)" /> の乗法を <InlineMath math="\wedge" /> で表し、ウェッジ積という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (2 次元の外積代数での計算)">
                <p><InlineMath math="\Lambda(K^2)" /> で <InlineMath math="1 + e_1" /> と <InlineMath math="e_2 + e_1 \wedge e_2" /> の積を計算する。分配法則で展開し、<InlineMath math="e_1 \wedge e_1 = 0" /> を使うと</p>
                <BlockMath math="\begin{aligned} &(1 + e_1) \wedge (e_2 + e_1 \wedge e_2) \\ &\quad = e_2 + e_1 \wedge e_2 + e_1 \wedge e_2 + e_1 \wedge e_1 \wedge e_2 \\ &\quad = e_2 + 2e_1 \wedge e_2 \end{aligned}" />
                <p>となる。次数 <InlineMath math="0, 1, 2" /> の成分が混ざった元どうしでも、分配法則で計算できる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                外積代数の各次数の部分が、§4.1 の <InlineMath math="\Lambda^k V" /> と一致することを確かめます。ポイントは、生成元 <InlineMath math="v \otimes v" /> が斉次（次数 <InlineMath math="2" />）であることです。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (次数への分解)">
                <p><InlineMath math="I \cap V^{\otimes k} = I^k" />（<InlineMath math="k \geq 2" />）、<InlineMath math="I \cap V^{\otimes k} = 0" />（<InlineMath math="k = 0, 1" />）であり、<InlineMath math="\displaystyle I = \bigoplus_k (I \cap V^{\otimes k})" /> が成り立つ。したがって</p>
                <BlockMath math="\Lambda(V) = \bigoplus_{k \geq 0} \Lambda^k V" />
                <p>であり、乗法は</p>
                <BlockMath math="\begin{aligned} &(v_1 \wedge \cdots \wedge v_k) \wedge (w_1 \wedge \cdots \wedge w_l) \\ &\quad = v_1 \wedge \cdots \wedge v_k \wedge w_1 \wedge \cdots \wedge w_l \end{aligned}" />
                <p>を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>両側イデアル <InlineMath math="I" /> は <InlineMath math="x \otimes v \otimes v \otimes y" />（<InlineMath math="x, y \in T(V)" />）の形の元で張られる。<InlineMath math="x, y" /> を純粋テンソルの和に展開すると、<InlineMath math="I" /> は</p>
                <BlockMath math="u_1 \otimes \cdots \otimes u_a \otimes v \otimes v \otimes u'_1 \otimes \cdots \otimes u'_b" />
                <p>の形の斉次元で張られることがわかる。斉次元で張られる部分空間は斉次成分の直和に分かれるので、<InlineMath math="\displaystyle I = \bigoplus_k (I \cap V^{\otimes k})" /> であり、<InlineMath math="I \cap V^{\otimes k}" /> は上の形の次数 <InlineMath math="k" /> の元で張られる。特に <InlineMath math="k \leq 1" /> では <InlineMath math="0" /> である。</p>
                <p className="mt-2">上の形の元は隣り合う <InlineMath math="2" /> 因子が等しい純粋テンソルなので <InlineMath math="I^k" /> に属し、<InlineMath math="I \cap V^{\otimes k} \subset I^k" /> である。逆向きの包含を示す。</p>
                <BlockMath math="\begin{aligned} &v \otimes w + w \otimes v \\ &\quad = (v + w) \otimes (v + w) - v \otimes v - w \otimes w \end{aligned}" />
                <p>は <InlineMath math="I" /> に属するので、<InlineMath math="I" /> を法として隣り合う <InlineMath math="2" /> 因子を入れ替えると符号が変わる。<InlineMath math="v_i = v_j" />（<InlineMath math="i < j" />）となる純粋テンソルは、隣り合う因子の入れ替えを繰り返して <InlineMath math="v_j" /> を <InlineMath math="v_i" /> の隣まで移すと、<InlineMath math="I" /> を法として <InlineMath math="\pm(\cdots \otimes v_i \otimes v_i \otimes \cdots) \in I" /> に等しくなる。よって <InlineMath math="I^k \subset I" /> であり、<InlineMath math="I \cap V^{\otimes k} = I^k" /> となる。</p>
                <p className="mt-2">以上から <InlineMath math="\displaystyle T(V)/I = \bigoplus_k V^{\otimes k}/I^k = \bigoplus_k \Lambda^k V" /> である。乗法の式は、<InlineMath math="T(V)" /> の積が純粋テンソルの連結であることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基底と次元</h2>

            <p className="leading-relaxed">
                <InlineMath math="\Lambda^k V" /> の基底を決めるには、ウェッジ積たちが一次独立であることを示す必要があります。そのために、行列式と同じ形の式で交代形式を作ります。
            </p>

            <ContentBox type="lemma" title="Lemma 4.2-1 (行列式型の交代形式)">
                <p><InlineMath math="\varphi^1, \ldots, \varphi^k \in V^*" /> に対し、</p>
                <BlockMath math="D(v_1, \ldots, v_k) = \sum_{\sigma \in S_k} \mathrm{sgn}(\sigma) \prod_{j = 1}^{k} \varphi^{\sigma(j)}(v_j)" />
                <p>で定まる <InlineMath math="D : V^k \to K" /> は交代 <InlineMath math="k" /> 重線形形式である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各項 <InlineMath math="\displaystyle \prod_j \varphi^{\sigma(j)}(v_j)" /> は、各 <InlineMath math="v_j" /> について線形な因子をちょうど一つ含むので多重線形であり、その和 <InlineMath math="D" /> も多重線形である。</p>
                <p className="mt-2"><InlineMath math="v_a = v_b" />（<InlineMath math="a < b" />）とし、<InlineMath math="\tau = (a\ b)" /> とおく。すべての <InlineMath math="j" /> で <InlineMath math="v_{\tau(j)} = v_j" /> なので、添字 <InlineMath math="j" /> を <InlineMath math="\tau(j)" /> に付け替えると</p>
                <BlockMath math="\begin{aligned} \prod_j \varphi^{\sigma\tau(j)}(v_j) &= \prod_j \varphi^{\sigma(j)}(v_{\tau(j)}) \\ &= \prod_j \varphi^{\sigma(j)}(v_j) \end{aligned}" />
                <p>となる。一方 <InlineMath math="\mathrm{sgn}(\sigma\tau) = -\mathrm{sgn}(\sigma)" /> である（2-8 群論I の Theorem 7.1-2）。<InlineMath math="\sigma \mapsto \sigma\tau" /> は偶置換全体 <InlineMath math="A_k" /> から奇置換全体への全単射なので、<InlineMath math="D" /> の項は <InlineMath math="\sigma \in A_k" /> の項と <InlineMath math="\sigma\tau" /> の項の組に分かれて打ち消し合い、<InlineMath math="D(v_1, \ldots, v_k) = 0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                以下、増加列 <InlineMath math="I = (i_1 < \cdots < i_k)" /> に対して <InlineMath math="e_I = e_{i_1} \wedge \cdots \wedge e_{i_k}" /> と書きます。Lemma 4.2-1 と普遍性（Theorem 4.1-1）を組み合わせると、<InlineMath math="e_I" /> が基底になることが示せます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (外積空間の基底と次元)">
                <p><InlineMath math="e_1, \ldots, e_n" /> を <InlineMath math="V" /> の基底とする。<InlineMath math="1 \leq i_1 < \cdots < i_k \leq n" /> を満たす増加列 <InlineMath math="I" /> 全体にわたる <InlineMath math="e_I" /> は <InlineMath math="\Lambda^k V" /> の基底である。したがって</p>
                <BlockMath math="\dim \Lambda^k V = \binom{n}{k}" />
                <p>であり、<InlineMath math="k > n" /> では <InlineMath math="\Lambda^k V = 0" />、また <InlineMath math="\dim \Lambda(V) = 2^n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>生成：<InlineMath math="\Lambda^k V" /> はウェッジ積 <InlineMath math="v_1 \wedge \cdots \wedge v_k" /> で張られる（Theorem 4.1-1 の証明）。各 <InlineMath math="v_j" /> を基底で展開すると、<InlineMath math="e_{j_1} \wedge \cdots \wedge e_{j_k}" /> の一次結合になる。添字が重なる項は <InlineMath math="0" /> であり、重ならない項は並べ替えると <InlineMath math="\pm e_I" /> になる（Proposition 4.1-2）。よって <InlineMath math="e_I" /> たちは <InlineMath math="\Lambda^k V" /> を張る。</p>
                <p className="mt-2">一次独立：増加列 <InlineMath math="I" /> に対し、Lemma 4.2-1 で <InlineMath math="\varphi^j = e^{i_j}" /> とした交代形式を <InlineMath math="D_I" /> とし、Theorem 4.1-1 により線形形式 <InlineMath math="\tilde{D}_I : \Lambda^k V \to K" /> を得る。増加列 <InlineMath math="J = (j_1 < \cdots < j_k)" /> について</p>
                <BlockMath math="\tilde{D}_I(e_J) = \sum_{\sigma \in S_k} \mathrm{sgn}(\sigma) \prod_{l = 1}^{k} \delta^{i_{\sigma(l)}}_{j_l}" />
                <p>である。<InlineMath math="\sigma" /> の項が <InlineMath math="0" /> でないのは、すべての <InlineMath math="l" /> で <InlineMath math="i_{\sigma(l)} = j_l" /> のときに限る。このとき集合 <InlineMath math="\{i_l\}" /> と <InlineMath math="\{j_l\}" /> が一致し、どちらも増加列なので <InlineMath math="I = J" />、<InlineMath math="\sigma = \mathrm{id}" /> となる。よって <InlineMath math="\tilde{D}_I(e_J) = \delta_{IJ}" /> である。<InlineMath math="\displaystyle \sum_J c_J e_J = 0" /> に <InlineMath math="\tilde{D}_I" /> を施すと <InlineMath math="c_I = 0" /> を得る。</p>
                <p className="mt-2">次元：増加列 <InlineMath math="I" /> は <InlineMath math="\{1, \ldots, n\}" /> の <InlineMath math="k" /> 元部分集合と一対一に対応するので <InlineMath math="\binom{n}{k}" /> 個あり、<InlineMath math="k > n" /> では存在しない。Proposition 4.2-1 と二項定理から</p>
                <BlockMath math="\dim \Lambda(V) = \sum_{k = 0}^{n} \binom{n}{k} = 2^n" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="3" /> 次元の場合に、基底を書き並べてみます。
            </p>

            <ContentBox type="example" title={<span>Example 4.2-2 (<InlineMath math="\Lambda(\mathbb{R}^3)" /> の基底)</span>}>
                <p><InlineMath math="\Lambda(\mathbb{R}^3)" /> の基底は、次数ごとに次のとおりである。</p>
                <BlockMath math="\begin{aligned} \Lambda^0 &: 1 \\ \Lambda^1 &: e_1,\ e_2,\ e_3 \\ \Lambda^2 &: e_1 \wedge e_2,\ e_1 \wedge e_3,\ e_2 \wedge e_3 \\ \Lambda^3 &: e_1 \wedge e_2 \wedge e_3 \end{aligned}" />
                <p>個数は <InlineMath math="1 + 3 + 3 + 1 = 8 = 2^3" /> であり、<InlineMath math="\Lambda^k(\mathbb{R}^3) = 0" />（<InlineMath math="k \geq 4" />）である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-3 (2 次の小行列式としての係数)">
                <p><InlineMath math="\displaystyle v = \sum_i v_i e_i" />、<InlineMath math="\displaystyle w = \sum_j w_j e_j \in K^3" /> のとき、展開して <InlineMath math="e_j \wedge e_i = -e_i \wedge e_j" /> でまとめると</p>
                <BlockMath math="v \wedge w = \sum_{i < j} (v_i w_j - v_j w_i)\, e_i \wedge e_j" />
                <p>となり、係数は <InlineMath math="2" /> 次の小行列式である。<InlineMath math="v = (1, 2, 0)" />、<InlineMath math="w = (0, 1, 3)" /> では</p>
                <BlockMath math="v \wedge w = e_1 \wedge e_2 + 3e_1 \wedge e_3 + 6e_2 \wedge e_3" />
                <p>である（係数は <InlineMath math="1 \cdot 1 - 2 \cdot 0" />、<InlineMath math="1 \cdot 3 - 0 \cdot 0" />、<InlineMath math="2 \cdot 3 - 0 \cdot 1" />）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">次数付き可換性</h2>

            <p className="leading-relaxed">
                外積代数は可換ではありませんが、次数によって決まる符号を除けば可換です。この性質は、微分形式の計算で頻繁に使われます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-2 (次数付き可換性)">
                <p><InlineMath math="\omega \in \Lambda^k V" />、<InlineMath math="\eta \in \Lambda^l V" /> について</p>
                <BlockMath math="\omega \wedge \eta = (-1)^{kl}\, \eta \wedge \omega" />
                <p>が成り立つ。また、<InlineMath math="k" /> が奇数ならば <InlineMath math="\omega \wedge \omega = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>両辺は <InlineMath math="(\omega, \eta)" /> について双線形なので、<InlineMath math="\omega = v_1 \wedge \cdots \wedge v_k" />、<InlineMath math="\eta = w_1 \wedge \cdots \wedge w_l" /> の場合に示せばよい。<InlineMath math="\eta \wedge \omega" /> で <InlineMath math="w_l" /> を <InlineMath math="v_1, \ldots, v_k" /> の右へ移すには隣り合う因子の入れ替えが <InlineMath math="k" /> 回要り、<InlineMath math="w_{l - 1}, \ldots, w_1" /> についても同様である。合計 <InlineMath math="kl" /> 回の入れ替えで <InlineMath math="\omega \wedge \eta" /> になり、各回で符号が変わる（Proposition 4.1-2）。</p>
                <p className="mt-2"><InlineMath math="k" /> が奇数のとき、<InlineMath math="\displaystyle \omega = \sum_I c_I e_I" /> と展開すると</p>
                <BlockMath math="\begin{aligned} \omega \wedge \omega &= \sum_I c_I^2\, e_I \wedge e_I \\ &\quad + \sum_{I < J} c_I c_J (e_I \wedge e_J + e_J \wedge e_I) \end{aligned}" />
                <p>である（<InlineMath math="I < J" /> は増加列に任意の全順序を入れたもの）。<InlineMath math="e_I \wedge e_I" /> は等しい因子を含むので <InlineMath math="0" /> であり、前半より <InlineMath math="e_J \wedge e_I = (-1)^{k^2} e_I \wedge e_J = -e_I \wedge e_J" /> なので後半も <InlineMath math="0" /> である。この議論は標数によらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                偶数次の元については <InlineMath math="\omega \wedge \omega = 0" /> とは限りません。
            </p>

            <ContentBox type="example" title="Example 4.2-4 (偶数次の元の 2 乗)">
                <p><InlineMath math="\omega = e_1 \wedge e_2 + e_3 \wedge e_4 \in \Lambda^2 K^4" /> とする。<InlineMath math="e_1 \wedge e_2 \wedge e_1 \wedge e_2 = 0" /> などに注意して展開すると</p>
                <BlockMath math="\begin{aligned} \omega \wedge \omega &= e_1 \wedge e_2 \wedge e_3 \wedge e_4 + e_3 \wedge e_4 \wedge e_1 \wedge e_2 \\ &= 2e_1 \wedge e_2 \wedge e_3 \wedge e_4 \end{aligned}" />
                <p>となる。<InlineMath math="e_3 \wedge e_4" /> と <InlineMath math="e_1 \wedge e_2" /> はともに次数 <InlineMath math="2" /> なので、Proposition 4.2-2 により符号を変えずに入れ替えられる。<InlineMath math="\mathrm{char}\, K \neq 2" /> なら <InlineMath math="\omega \wedge \omega \neq 0" /> であり、<InlineMath math="\omega" /> は <InlineMath math="v \wedge w" /> の形に書けないことがわかる（<InlineMath math="v \wedge w \wedge v \wedge w = 0" /> だから）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                外積代数には、§3.3 の交代テンソルを使う別の実現方法があります。
            </p>

            <ContentBox type="remark" title="交代テンソルとの関係とグラスマン変数">
                <p>標数 <InlineMath math="0" /> では、交代化 <InlineMath math="\mathrm{Alt} : V^{\otimes k} \to A^k(V)" />（§3.3）は <InlineMath math="I^k" /> を <InlineMath math="0" /> に送り、同型 <InlineMath math="\Lambda^k V \cong A^k(V)" /> を誘導します。実際、<InlineMath math="v_i = v_j" /> となる純粋テンソル <InlineMath math="x" /> は互換 <InlineMath math="(i\ j)" /> で不変なので <InlineMath math="\mathrm{Alt}(x) = -\mathrm{Alt}(x)" />、すなわち <InlineMath math="\mathrm{Alt}(x) = 0" /> です。そのため、外積代数を交代テンソルの空間として実現し、ウェッジ積を <InlineMath math="\mathrm{Alt}(\omega \otimes \eta)" /> の定数倍で定義する流儀もあります（定数の取り方は文献により異なります）。本書の商空間による定義は、標数によらず使え、定数の問題も生じません。また物理学では、<InlineMath math="\theta_i \theta_j = -\theta_j \theta_i" /> を満たすグラスマン変数としてフェルミ粒子の記述に外積代数が現れます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「外積代数<InlineMath math="\wedge(V)" />」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §4.3 では「行列式と外積」を扱います。
            </p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>外積代数 <InlineMath math="\Lambda(V) = T(V)/I" /> は、<InlineMath math="v \otimes v" /> で生成される両側イデアルによる剰余環で、<InlineMath math="\displaystyle \Lambda(V) = \bigoplus_k \Lambda^k V" /> と次数に分解する。</li>
                    <li>基底 <InlineMath math="e_1, \ldots, e_n" /> に対し、<InlineMath math="e_{i_1} \wedge \cdots \wedge e_{i_k}" />（<InlineMath math="i_1 < \cdots < i_k" />）が <InlineMath math="\Lambda^k V" /> の基底で、<InlineMath math="\dim \Lambda^k V = \binom{n}{k}" />、<InlineMath math="\dim \Lambda(V) = 2^n" />。</li>
                    <li><InlineMath math="v \wedge w" /> の係数は <InlineMath math="2" /> 次の小行列式である。</li>
                    <li>次数付き可換性 <InlineMath math="\omega \wedge \eta = (-1)^{kl} \eta \wedge \omega" />。奇数次の元の <InlineMath math="2" /> 乗は <InlineMath math="0" /> だが、偶数次では <InlineMath math="0" /> とは限らない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
