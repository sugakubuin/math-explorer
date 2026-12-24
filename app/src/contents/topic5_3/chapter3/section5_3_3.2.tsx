import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DeformationLemma() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、汎関数 <InlineMath math="I" /> の勾配に沿って動くための道具として、擬勾配ベクトル場を作りました。この節では、そのベクトル場の流れを使って、準位集合 <InlineMath math="I^{c-\varepsilon}" /> と <InlineMath math="I^{c+\varepsilon}" /> の間の「変形」を作ります。これが変形補題で、臨界点理論のほとんどの存在定理（峠の補題、鞍点定理、リンキング定理、リュステルニク＝シュニレルマン範疇（はんちゅう））の証明の土台になります。</p>

            <p className="leading-relaxed">直観は単純です。<InlineMath math="c" /> が臨界値でなければ、準位面 <InlineMath math="\{I = c\}" /> の近くでは勾配が 0 から離れているので、勾配と逆向きに流れれば、<InlineMath math="I^{c+\varepsilon}" /> の点をすべて <InlineMath math="I^{c-\varepsilon}" /> に押し込めます。流れが途中で止まったり、無限遠へ逃げたりしないために必要なのが、パレ＝スメイルの条件です。この節では、5-2 偏微分方程式 の Definition 5.5-2 の条件を、準位ごとに局所化して使います。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">(PS)<InlineMath math="_c" /> 条件</h2>

            <p className="leading-relaxed">5-2 偏微分方程式 では、<InlineMath math="I(u_n)" /> が有界で <InlineMath math="I'(u_n) \to 0" /> となる点列が収束する部分列をもつという条件を、パレ＝スメイルの条件として扱いました。変形補題の証明に必要なのは、準位 <InlineMath math="c" /> の近くでの性質だけなので、次のように局所化します。</p>

            <ContentBox type="definition" title={<span>Definition 3.2-1 ((PS)<InlineMath math="_c" /> 条件)</span>}>
                <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="I \in C^1(X, \mathbb{R})" />、<InlineMath math="c \in \mathbb{R}" /> とする。点列 <InlineMath math="\{u_n\} \subset X" /> が</p>
                <BlockMath math="I(u_n) \to c, \qquad I'(u_n) \to 0 \quad (X^*\text{ のノルムで})" />
                <p>を満たすならば、<InlineMath math="\{u_n\}" /> が収束する部分列をもつとき、<InlineMath math="I" /> は <b>(PS)<InlineMath math="_c" /> 条件</b>を満たすという。すべての <InlineMath math="c \in \mathbb{R}" /> について (PS)<InlineMath math="_c" /> 条件が成り立つとき、<InlineMath math="I" /> は <b>(PS) 条件</b>を満たす。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.2-1 (<InlineMath math="I(u) = e^u" /> は <InlineMath math="c = 0" /> で (PS)<InlineMath math="_c" /> を満たさない)</span>}>
                <p><InlineMath math="X = \mathbb{R}" />、<InlineMath math="I(u) = e^u" /> とする。<InlineMath math="I'(u) = e^u" /> である。<InlineMath math="u_n = -n" /> とおくと、<InlineMath math="I(u_n) = e^{-n} \to 0" />、<InlineMath math="I'(u_n) = e^{-n} \to 0" /> だが、<InlineMath math="\{u_n\}" /> は収束する部分列をもたない。よって (PS)<InlineMath math="_0" /> は成り立たない。</p>
                <p>一方、<InlineMath math="c \neq 0" /> なら、<InlineMath math="I(u_n) \to c" /> かつ <InlineMath math="I'(u_n) = I(u_n) \to 0" /> より <InlineMath math="c = 0" /> となるので、そのような点列自体が存在せず、(PS)<InlineMath math="_c" /> は（空虚に）成り立つ。<InlineMath math="I" /> は臨界点を 1 つももたない。</p>
            </ContentBox>

            <p className="leading-relaxed">臨界点集合 <InlineMath math="K_c = \{u \in X : I(u) = c,\ I'(u) = 0\}" /> は、(PS)<InlineMath math="_c" /> 条件のもとでコンパクトになります。また、<InlineMath math="K_c" /> から離れた準位 <InlineMath math="c" /> の近くでは、<InlineMath math="I'" /> の大きさが 0 から離れます。この 2 つが、変形補題の証明の出発点です。</p>

            <ContentBox type="lemma" title={<span>Lemma 3.2-1 ((PS)<InlineMath math="_c" /> のもとでの勾配の評価)</span>}>
                <p><InlineMath math="I \in C^1(X, \mathbb{R})" /> が (PS)<InlineMath math="_c" /> 条件を満たすとする。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="K_c" /> はコンパクトである（空でもよい）。</li>
                    <li><InlineMath math="\rho > 0" /> とする。<InlineMath math="K_c = \emptyset" /> のときは <InlineMath math="\rho" /> を気にしなくてよい。ある <InlineMath math="\varepsilon_0 > 0" /> と <InlineMath math="b > 0" /> が存在して、<InlineMath math="|I(u) - c| \le \varepsilon_0" /> かつ <InlineMath math="\operatorname{dist}(u, K_c) \ge \rho" /> を満たすすべての <InlineMath math="u" /> について、次が成り立つ。</li>
                </ul>
                <BlockMath math="\|I'(u)\| \ge b" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K_c" /> の点列 <InlineMath math="\{u_n\}" /> は、<InlineMath math="I(u_n) = c" />、<InlineMath math="I'(u_n) = 0" /> を満たすので、(PS)<InlineMath math="_c" /> から収束する部分列をもつ。よって <InlineMath math="K_c" /> は点列コンパクトで、距離空間としてコンパクトである。</p>
                <p>2 つ目は背理法で示す。主張が成り立たないとすると、各 <InlineMath math="n" /> について、<InlineMath math="|I(u_n) - c| \le 1/n" />、<InlineMath math="\operatorname{dist}(u_n, K_c) \ge \rho" />、<InlineMath math="\|I'(u_n)\| < 1/n" /> を満たす <InlineMath math="u_n" /> がある。このとき <InlineMath math="I(u_n) \to c" />、<InlineMath math="I'(u_n) \to 0" /> なので、(PS)<InlineMath math="_c" /> から、部分列が <InlineMath math="u" /> に収束する。<InlineMath math="I \in C^1" /> より <InlineMath math="I(u) = c" />、<InlineMath math="I'(u) = 0" /> で、<InlineMath math="u \in K_c" /> となる。一方で、<InlineMath math="\operatorname{dist}(u, K_c) = \lim \operatorname{dist}(u_n, K_c) \ge \rho" /> なので、<InlineMath math="u \in K_c" /> に矛盾する。<InlineMath math="K_c = \emptyset" /> のときも、同じ論法で、<InlineMath math="u \in K_c" /> となること自体が矛盾である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">変形補題</h2>

            <p className="leading-relaxed">準備が整ったので、変形補題を述べて証明します。証明は長いですが、手順は次の 4 段階です。(1) <InlineMath math="K_c" /> の近くを避けて、勾配が 0 から離れる領域 <InlineMath math="F" /> を決める。(2) <InlineMath math="F" /> の上で値が 1、<InlineMath math="F" /> の外で 0 となるカットオフ関数 <InlineMath math="g" /> を作る。(3) 擬勾配 <InlineMath math="V" /> から、有界な局所リプシッツ連続ベクトル場 <InlineMath math="W" /> を作る。(4) <InlineMath math="W" /> の流れ <InlineMath math="\eta" /> が、<InlineMath math="I" /> を一定の速さで減らすことを確かめる。以下、<InlineMath math="u \in X" /> と <InlineMath math="\rho > 0" /> に対して <InlineMath math="N_\rho = \{u \in X : \operatorname{dist}(u, K_c) < \rho\}" /> とおき、<InlineMath math="X" /> は可分なバナッハ空間とする（Lemma 3.1-1 の仮定）。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (変形補題)">
                <p><InlineMath math="X" /> を可分なバナッハ空間、<InlineMath math="I \in C^1(X, \mathbb{R})" /> とし、<InlineMath math="c \in \mathbb{R}" /> について <InlineMath math="I" /> が (PS)<InlineMath math="_c" /> 条件を満たすとする。<InlineMath math="\bar{\varepsilon} > 0" /> と、<InlineMath math="K_c" /> の任意の開近傍 <InlineMath math="N" /> が与えられたとき、ある <InlineMath math="\varepsilon \in (0, \bar{\varepsilon})" /> と連続写像 <InlineMath math="\eta: [0, 1] \times X \to X" /> が存在して、次が成り立つ。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>すべての <InlineMath math="u \in X" /> について、<InlineMath math="\eta(0, u) = u" /> である。</li>
                    <li><InlineMath math="I(u) \notin [c - \bar{\varepsilon}, c + \bar{\varepsilon}]" /> ならば、すべての <InlineMath math="t" /> について <InlineMath math="\eta(t, u) = u" /> である。</li>
                    <li>各 <InlineMath math="t" /> について <InlineMath math="\eta(t, \cdot)" /> は <InlineMath math="X" /> の同相写像で、<InlineMath math="t \mapsto I(\eta(t, u))" /> は非増加である。</li>
                    <li><InlineMath math="\eta(1, I^{c+\varepsilon} \setminus N) \subset I^{c-\varepsilon}" /> である。</li>
                    <li><InlineMath math="K_c = \emptyset" /> ならば、<InlineMath math="N = \emptyset" /> としてよく、<InlineMath math="\eta(1, I^{c+\varepsilon}) \subset I^{c-\varepsilon}" /> である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>(1) 定数の選び方。</b><InlineMath math="K_c \neq \emptyset" /> とする。<InlineMath math="K_c" /> はコンパクトで <InlineMath math="N" /> は開集合なので、<InlineMath math="X \setminus N \neq \emptyset" /> なら <InlineMath math="\operatorname{dist}(K_c, X \setminus N) > 0" /> である。そこで <InlineMath math="N_\rho \subset N" /> となる <InlineMath math="\rho > 0" /> を取る。Lemma 3.2-1 を <InlineMath math="\rho/4" /> に適用し、<InlineMath math="\varepsilon_0, b > 0" /> を取る。すなわち、<InlineMath math="|I(u) - c| \le \varepsilon_0" /> かつ <InlineMath math="\operatorname{dist}(u, K_c) \ge \rho/4" /> ならば <InlineMath math="\|I'(u)\| \ge b" /> である。<InlineMath math="\varepsilon > 0" /> を次の 3 つを満たすように取る。</p>
                <BlockMath math="\varepsilon \le \frac{\bar{\varepsilon}}{2}, \qquad \varepsilon \le \frac{\varepsilon_0}{2}, \qquad \varepsilon \le \frac{b\rho}{16}" />
                <p><InlineMath math="K_c = \emptyset" /> のときは、<InlineMath math="\rho" /> に関する条件を除き（<InlineMath math="\operatorname{dist}(u, \emptyset) = +\infty" /> と約束し）、<InlineMath math="\varepsilon \le \min\{\bar{\varepsilon}/2,\ \varepsilon_0/2\}" /> とする。</p>
                <p><b>(2) カットオフ関数。</b>2 つの閉集合を次のように定める。</p>
                <BlockMath math="\begin{aligned} A &= \{u : |I(u) - c| \le \varepsilon,\ \operatorname{dist}(u, K_c) \ge \rho/2\}, \\ B &= \{u : |I(u) - c| \ge 2\varepsilon\} \cup \{u : \operatorname{dist}(u, K_c) \le \rho/4\} \end{aligned}" />
                <p><InlineMath math="A \cap B = \emptyset" /> で、<InlineMath math="\operatorname{dist}(u, A) + \operatorname{dist}(u, B) > 0" /> がすべての <InlineMath math="u" /> で成り立つ。そこで、<InlineMath math="g(u) = \operatorname{dist}(u, B)/(\operatorname{dist}(u, A) + \operatorname{dist}(u, B))" /> とおく。<InlineMath math="g" /> は局所リプシッツ連続で、<InlineMath math="0 \le g \le 1" />、<InlineMath math="A" /> 上で <InlineMath math="g = 1" />、<InlineMath math="B" /> 上で <InlineMath math="g = 0" /> である。<InlineMath math="g" /> の台は、閉集合 <InlineMath math="F = \{u : |I(u) - c| \le 2\varepsilon,\ \operatorname{dist}(u, K_c) \ge \rho/4\}" /> に含まれる。<InlineMath math="F" /> の上では、<InlineMath math="2\varepsilon \le \varepsilon_0" /> より <InlineMath math="\|I'\| \ge b" /> なので、<InlineMath math="F \cap K = \emptyset" />（<InlineMath math="K" /> は <InlineMath math="I" /> の臨界点全体）である。</p>
                <p><b>(3) ベクトル場。</b><InlineMath math="\tilde{X} = \{u : I'(u) \neq 0\}" /> 上の擬勾配ベクトル場 <InlineMath math="V" /> を、Lemma 3.1-1 で取る。<InlineMath math="F \subset \tilde{X}" /> である。次のようにおく。</p>
                <BlockMath math="W(u) = \begin{cases} -\,g(u)\,\dfrac{V(u)}{\|V(u)\|^2} & (u \in \tilde{X}) \\[2mm] 0 & (u \notin \tilde{X}) \end{cases}" />
                <p><InlineMath math="\tilde{X}" /> 上では、<InlineMath math="V" /> が局所リプシッツ連続で <InlineMath math="V \neq 0" />、<InlineMath math="g" /> が局所リプシッツ連続なので、<InlineMath math="W" /> も局所リプシッツ連続である。<InlineMath math="u_0 \notin \tilde{X}" /> のときは、<InlineMath math="F" /> が閉集合で <InlineMath math="u_0 \notin F" /> なので、<InlineMath math="u_0" /> の近傍で <InlineMath math="g = 0" />、すなわち <InlineMath math="W = 0" /> である。よって <InlineMath math="W" /> は <InlineMath math="X" /> 全体で局所リプシッツ連続である。さらに、<InlineMath math="\|V\| \ge \langle I', V\rangle/\|I'\| \ge \|I'\|" /> より、<InlineMath math="F" /> の上で <InlineMath math="\|V\| \ge b" /> だから、<InlineMath math="\|W\| \le 1/b" /> である。</p>
                <p><b>(4) 流れ。</b><InlineMath math="\sigma' = 8\varepsilon W(\sigma)" />、<InlineMath math="\sigma(0) = u" /> の解を <InlineMath math="\sigma(t, u)" /> とする。右辺は有界で局所リプシッツ連続なので、解は一意に存在し、<InlineMath math="t \in \mathbb{R}" /> 全体で定義され、<InlineMath math="(t, u)" /> について連続である。各 <InlineMath math="t" /> について <InlineMath math="\sigma(t, \cdot)" /> は同相写像（逆写像は <InlineMath math="\sigma(-t, \cdot)" />）である。<InlineMath math="\eta = \sigma|_{[0,1] \times X}" /> とおく。</p>
                <p><b>(5) 性質の確認。</b><InlineMath math="I(u) \notin [c - \bar{\varepsilon}, c + \bar{\varepsilon}]" /> なら、<InlineMath math="|I(u) - c| > \bar{\varepsilon} \ge 2\varepsilon" /> なので <InlineMath math="u \in B" />、<InlineMath math="W(u) = 0" /> で、<InlineMath math="\sigma(t, u) = u" /> である。次に、<InlineMath math="V" /> について <InlineMath math="\|V\| \le 2\|I'\|" /> と <InlineMath math="\langle I', V\rangle \ge \|I'\|^2" /> が成り立つので、</p>
                <BlockMath math="\begin{aligned} \langle I'(u), W(u)\rangle &= -g(u)\frac{\langle I'(u), V(u)\rangle}{\|V(u)\|^2} \\ &\le -g(u)\frac{\|I'(u)\|^2}{4\|I'(u)\|^2} \\ &= -\frac{g(u)}{4} \end{aligned}" />
                <p>よって、<InlineMath math="\dfrac{d}{dt}I(\sigma(t, u)) = 8\varepsilon\langle I'(\sigma), W(\sigma)\rangle \le -2\varepsilon\,g(\sigma(t, u)) \le 0" /> である。<InlineMath math="I(\eta(t, u))" /> は非増加となる。</p>
                <p><b>(6) <InlineMath math="\eta(1, I^{c+\varepsilon} \setminus N) \subset I^{c-\varepsilon}" />。</b><InlineMath math="u \notin N" /> なら、<InlineMath math="N_\rho \subset N" /> より <InlineMath math="\operatorname{dist}(u, K_c) \ge \rho" /> である。<InlineMath math="I(u) \le c + \varepsilon" /> とし、<InlineMath math="I(\sigma(1, u)) > c - \varepsilon" /> と仮定する。<InlineMath math="I(\sigma(t, u))" /> が非増加なので、すべての <InlineMath math="t \in [0, 1]" /> について <InlineMath math="c - \varepsilon < I(\sigma(t, u)) \le c + \varepsilon" /> である。また、<InlineMath math="\|\sigma(t, u) - u\| \le 8\varepsilon t \cdot (1/b) \le 8\varepsilon/b \le \rho/2" /> より、<InlineMath math="\operatorname{dist}(\sigma(t, u), K_c) \ge \rho - \rho/2 = \rho/2" /> である。したがって <InlineMath math="\sigma(t, u) \in A" />、<InlineMath math="g(\sigma(t, u)) = 1" /> で、<InlineMath math="I(\sigma(1, u)) \le I(u) - 2\varepsilon \le c - \varepsilon" /> となり、仮定に矛盾する。</p>
                <p><InlineMath math="K_c = \emptyset" /> のときは、<InlineMath math="\operatorname{dist} = +\infty" /> の約束により距離の評価が不要で、同じ論法から <InlineMath math="\eta(1, I^{c+\varepsilon}) \subset I^{c-\varepsilon}" /> が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題が、(PS)<InlineMath math="_c" /> 条件なしでは成り立たないことを、先ほどの例で確かめましょう。</p>

            <ContentBox type="example" title={<span>Example 3.2-2 (<InlineMath math="I(u) = e^u" /> で変形補題が成り立たない)</span>}>
                <p><InlineMath math="I(u) = e^u" />、<InlineMath math="c = 0" /> とする。<InlineMath math="K_0 = \emptyset" /> だが、(PS)<InlineMath math="_0" /> は成り立たない（Example 3.2-1）。任意の <InlineMath math="\varepsilon > 0" /> について、<InlineMath math="I^{c+\varepsilon} = (-\infty, \ln\varepsilon]" /> は空でなく、<InlineMath math="I^{c-\varepsilon} = \{u : e^u \le -\varepsilon\} = \emptyset" /> である。したがって、<InlineMath math="\eta(1, I^{c+\varepsilon}) \subset I^{c-\varepsilon}" /> を満たす写像は存在しない。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、<InlineMath math="I" /> が偶関数のとき、変形を奇写像にできることを示します。これは、対称性をもつ問題（奇数個の解の存在）で、リュステルニク＝シュニレルマン範疇の議論に使います。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (変形補題の奇写像版)">
                <p>Theorem 3.2-1 の仮定に加えて、<InlineMath math="I" /> が偶関数（<InlineMath math="I(-u) = I(u)" />）で、<InlineMath math="N" /> が対称（<InlineMath math="-N = N" />）であるとする。このとき、Theorem 3.2-1 の <InlineMath math="\eta" /> を、すべての <InlineMath math="t" /> について奇写像（<InlineMath math="\eta(t, -u) = -\eta(t, u)" />）となるように取れる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I" /> が偶関数なので、<InlineMath math="I'(-u) = -I'(u)" /> が成り立ち、<InlineMath math="\|I'(-u)\| = \|I'(u)\|" /> である。<InlineMath math="\tilde{X}" /> は対称な集合である。Lemma 3.1-1 の擬勾配ベクトル場 <InlineMath math="V" /> に対して、<InlineMath math="\tilde{V}(u) = \tfrac12\bigl(V(u) - V(-u)\bigr)" /> とおく。<InlineMath math="\tilde{V}" /> は局所リプシッツ連続な奇写像で、次のように擬勾配の条件を満たす。まず、<InlineMath math="\|\tilde{V}(u)\| \le \tfrac12(\|V(u)\| + \|V(-u)\|) \le \tfrac12(2\|I'(u)\| + 2\|I'(-u)\|) = 2\|I'(u)\|" /> である。次に、<InlineMath math="\langle I'(-u), V(-u)\rangle = -\langle I'(u), V(-u)\rangle \ge \|I'(u)\|^2" /> なので、</p>
                <BlockMath math="\begin{aligned} \langle I'(u), \tilde{V}(u)\rangle &= \tfrac12\langle I'(u), V(u)\rangle \\ &\quad + \tfrac12\bigl(-\langle I'(u), V(-u)\rangle\bigr) \\ &\ge \|I'(u)\|^2 \end{aligned}" />
                <p>である。<InlineMath math="K_c" /> は対称で、<InlineMath math="N" /> が対称なら、<InlineMath math="\rho" /> を取る操作と <InlineMath math="\operatorname{dist}(\cdot, K_c)" /> が対称になり、Theorem 3.2-1 の証明の <InlineMath math="g" /> は偶関数になる。したがって、<InlineMath math="V" /> を <InlineMath math="\tilde{V}" /> に置き換えると、<InlineMath math="W" /> は奇写像になる。<InlineMath math="\sigma" /> を <InlineMath math="W" /> の流れとすると、<InlineMath math="u \mapsto -\sigma(t, -u)" /> も同じ方程式 <InlineMath math="\sigma' = 8\varepsilon W(\sigma)" /> と初期条件 <InlineMath math="\sigma(0) = u" /> の解になる。解の一意性から、<InlineMath math="\sigma(t, -u) = -\sigma(t, u)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">準位集合の位相の不変性</h2>

            <p className="leading-relaxed">変形補題の最も直接的な帰結は、臨界値のない区間では、準位集合の形が変わらないという事実です。</p>

            <ContentBox type="corollary" title="Corollary 3.2-1 (臨界値のない区間)">
                <p><InlineMath math="I \in C^1(X, \mathbb{R})" /> が (PS) 条件を満たし、<InlineMath math="a < b" /> で、閉区間 <InlineMath math="[a, b]" /> に <InlineMath math="I" /> の臨界値が含まれないとする。このとき、連続写像 <InlineMath math="\varphi: I^b \to I^a" /> で、<InlineMath math="\varphi(I^a) \subset I^a" /> を満たすものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="c \in [a, b]" /> は臨界値でないので <InlineMath math="K_c = \emptyset" /> である。Theorem 3.2-1 を <InlineMath math="N = \emptyset" />、<InlineMath math="\bar{\varepsilon} = 1" /> で適用して、<InlineMath math="\varepsilon_c > 0" /> と <InlineMath math="\eta_c" /> を得る。開区間 <InlineMath math="(c - \varepsilon_c, c + \varepsilon_c)" /> は <InlineMath math="[a, b]" /> を覆う。<InlineMath math="[a, b]" /> はコンパクトなので、ルベーグ数を用いて、分割 <InlineMath math="a = t_0 < t_1 < \cdots < t_m = b" /> と、各 <InlineMath math="j" /> について <InlineMath math="[t_{j-1}, t_j] \subset (c_j - \varepsilon_{c_j}, c_j + \varepsilon_{c_j})" /> となる <InlineMath math="c_j" /> を選べる。<InlineMath math="\varphi_j = \eta_{c_j}(1, \cdot)" /> とおくと、<InlineMath math="I^{t_j} \subset I^{c_j + \varepsilon_{c_j}}" /> より、<InlineMath math="\varphi_j(I^{t_j}) \subset I^{c_j - \varepsilon_{c_j}} \subset I^{t_{j-1}}" /> である。そこで <InlineMath math="\varphi = \varphi_1 \circ \varphi_2 \circ \cdots \circ \varphi_m" /> とすると、<InlineMath math="\varphi(I^b) \subset I^a" /> である。各 <InlineMath math="\varphi_j" /> は <InlineMath math="I" /> を増やさないので、<InlineMath math="I^a" /> は <InlineMath math="\varphi" /> で <InlineMath math="I^a" /> に写る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、最も簡単な例で確かめます。</p>

            <ContentBox type="example" title={<span>Example 3.2-3 (<InlineMath math="I(u) = |u|^2" /> の準位集合)</span>}>
                <p><InlineMath math="X = \mathbb{R}^n" />、<InlineMath math="I(u) = |u|^2" /> とする。<InlineMath math="I'(u) = 2u" /> で、臨界点は <InlineMath math="u = 0" />、臨界値は 0 だけである。<InlineMath math="I" /> は (PS) 条件を満たす（<InlineMath math="I'(u_n) \to 0" /> なら <InlineMath math="u_n \to 0" />）。<InlineMath math="[a, b] = [1, 4]" /> には臨界値が含まれない。<InlineMath math="I^4 = \{|u| \le 2\}" />、<InlineMath math="I^1 = \{|u| \le 1\}" /> で、<InlineMath math="\varphi(u) = u/2" /> とおくと、<InlineMath math="\varphi" /> は連続で、<InlineMath math="\varphi(I^4) = I^1" /> である。<InlineMath math="\varphi(I^1) \subset I^1" /> も成り立つ。</p>
                <p>一方、臨界値 0 を含む区間 <InlineMath math="[-1, 4]" /> では、<InlineMath math="I^{-1} = \emptyset" /> なので、<InlineMath math="I^4 \to I^{-1}" /> となる写像は存在しない。臨界値をまたぐ所で、準位集合の位相が変わる（ここでは 1 点から空集合になる）。</p>
            </ContentBox>

            <p className="leading-relaxed">例から見えることを、まとめておきます。</p>

            <ContentBox type="remark" title="臨界値をまたぐと何が起こるか">
                <p>変形補題は、「臨界値のない区間では準位集合の形が変わらない」ことを意味します。逆に言えば、準位集合の形が変わる所には、必ず臨界値があります。これが、ミニマックス値が臨界値になるという議論（Theorem 3.3-1）の核心です。</p>
                <p>変形補題の証明では、擬勾配ベクトル場の存在（Lemma 3.1-1）と (PS)<InlineMath math="_c" /> 条件の 2 つを使いました。後者は、無限次元では一般には成り立たない強い条件で、各問題で個別に確かめる必要があります。実際の応用では、有界性（<InlineMath math="I(u_n)" /> が有界なら <InlineMath math="\{u_n\}" /> が有界）と、<InlineMath math="I'" /> がコンパクト摂動を含む形をしていること（弱収束から強収束への持ち上げ）の 2 段階で、(PS) を確かめることが多いです。</p>
                <p><InlineMath math="I" /> が偶関数のときの奇写像版（Theorem 3.2-2）は、対称性から生じる複数の解を数えるために使います。対称性がなければ、変形は 1 つの臨界値しか見つけられませんが、対称性があれば、<InlineMath math="\mathbb{Z}_2" /> 作用の位相的な量（リュステルニク＝シュニレルマン範疇や種数）が、臨界点の個数の下限を与えます（§3.5）。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、臨界点理論の道具がそろいました。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>(PS)<InlineMath math="_c" /> 条件: <InlineMath math="I(u_n) \to c" />、<InlineMath math="I'(u_n) \to 0" /> の点列が収束部分列をもつ。(PS)<InlineMath math="_c" /> のもとで、<InlineMath math="K_c" /> はコンパクトで、<InlineMath math="K_c" /> から離れた準位 <InlineMath math="c" /> の近傍では <InlineMath math="\|I'\| \ge b > 0" />（Lemma 3.2-1）。</li>
                    <li>変形補題（Theorem 3.2-1）: (PS)<InlineMath math="_c" /> のもとで、<InlineMath math="I^{c+\varepsilon} \setminus N" /> を <InlineMath math="I^{c-\varepsilon}" /> に押し込む連続な変形 <InlineMath math="\eta" /> が存在する。証明は、擬勾配ベクトル場 <InlineMath math="V" /> を切り取って得られる有界なベクトル場 <InlineMath math="W" /> の流れである。</li>
                    <li><InlineMath math="I" /> が偶関数で <InlineMath math="N" /> が対称なら、<InlineMath math="\eta" /> を奇写像にできる（Theorem 3.2-2）。</li>
                    <li>臨界値のない区間 <InlineMath math="[a, b]" /> では、<InlineMath math="I^b" /> から <InlineMath math="I^a" /> への連続写像がある（Corollary 3.2-1）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
