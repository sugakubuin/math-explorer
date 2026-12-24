import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EquivalenceOfSolutionConcepts() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、弱解と強解を定義しました。この節では、マイルド解と弱解が、適切な条件のもとで同値であること、さらにマイルド解が十分に正則なら強解になることを示します。この対応のおかげで、実際の問題では、半群の公式から計算しやすいマイルド解を扱い、必要に応じて、弱解や強解として解釈できます。</p>

            <p className="leading-relaxed">証明では、確率積分と時間積分の順序の交換（確率的フビニの定理）を使います。まず、この道具を述べます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">確率的フビニの定理</h2>

            <p className="leading-relaxed">この節の主題は、前の 3 つの解の概念の関係です。鍵になるのは、確率積分と通常の積分の順序を入れ替える、確率的フビニの定理です。有限次元では自明に見えるこの入れ替えが、無限次元でも成り立つことを、まず確かめます。</p>

            <ContentBox type="lemma" title="Lemma 3.4-1 (確率的フビニの定理)">
                <p><InlineMath math="\Phi : [0, T]^2 \times \Omega \to L_2^0" /> が可測で、各 <InlineMath math="s" /> について <InlineMath math="r \mapsto \Phi(s, r)" /> が予測可能であり、次を満たすとする。</p>
                <BlockMath math="\int_0^T\left(\int_0^TE\|\Phi(s, r)\|_{L_2^0}^2\, dr\right)^{1/2}ds < \infty" />
                <p>このとき、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\int_0^T\left(\int_0^T\Phi(s, r)\, dW(r)\right)ds \\ &= \int_0^T\left(\int_0^T\Phi(s, r)\, ds\right)dW(r) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の概略を述べる。<InlineMath math="\Phi" /> が単関数（有限個の <InlineMath math="s" /> の区間と <InlineMath math="r" /> の区間の直積の上で、有界な確率変数 <InlineMath math="\times" /> 定数作用素の形）のときは、確率積分の定義から、両辺が一致する。一般の <InlineMath math="\Phi" /> は、条件の積分ノルムで単関数で近似できる。左辺は、<InlineMath math="L^2(\Omega;H)" /> のノルムで、右辺の <InlineMath math="r" /> に関する積分のイトー等長性（Theorem 2.2-1）により、右辺も、同じ近似で収束する。よって、極限をとれば、等式が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を使って、マイルド解が弱解であることを示します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マイルド解から弱解へ</h2>

            <p className="leading-relaxed">マイルド解が弱解であることを示すには、テスト関数 <InlineMath math="h" /> との内積をとり、半群の性質 <InlineMath math="\dfrac{d}{dt}S(t)^*h = S(t)^*A^*h" /> を使います。確率的フビニの定理で積分の順序を交換すると、弱解の式が現れます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (マイルド解は弱解)">
                <p><InlineMath math="F" />、<InlineMath math="B" /> が、Definition 3.2-1 の可積分条件に加えて、<InlineMath math="\displaystyle\int_0^T\bigl(E\|F(X(s))\|\bigr)ds < \infty" /> を満たし、<InlineMath math="X" /> がマイルド解であるとする。このとき、<InlineMath math="X" /> は弱解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h \in D(A^*)" /> を固定する。マイルド解の公式と <InlineMath math="h" /> の内積をとる。<InlineMath math="\langle S(t)\xi, h \rangle = \langle \xi, S^*(t)h \rangle" /> であり、<InlineMath math="\dfrac{d}{dt}S^*(t)h = A^*S^*(t)h" />（<InlineMath math="h \in D(A^*)" /> のとき）なので、次が成り立つ。</p>
                <BlockMath math="\langle S(t)\xi, h \rangle = \langle \xi, h \rangle + \int_0^t\langle S(r)\xi, A^*h \rangle\, dr" />
                <p>同様に、<InlineMath math="\displaystyle \langle \int_0^tS(t - s)F(X(s))\,ds, h \rangle" /> について、<InlineMath math="\displaystyle \int_0^t\langle S(t - s)F(X(s)), h \rangle\, ds" /> を <InlineMath math="\displaystyle\int_0^t\langle F(X(s)), h \rangle\,ds + \int_0^t\int_0^s\langle S(s - r)F(X(r)), A^*h \rangle\, dr\, ds" /> の形に書き直せる。確率積分の項も、Lemma 3.4-1 により、時間積分と確率積分を交換して、同じ形に書ける。</p>
                <p>これらを合わせると、<InlineMath math="\langle X(t), h \rangle" /> は、<InlineMath math="\langle X(s), A^*h \rangle" /> の時間積分と、<InlineMath math="\langle F(X), h \rangle" /> の時間積分と、<InlineMath math="\langle B(X)g_k, h \rangle" /> の確率積分の和になる。これは、弱解の定義そのものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">逆向きには、試験関数に、時間に依存する関数を選びます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱解からマイルド解へ</h2>

            <ContentBox type="theorem" title="Theorem 3.4-2 (弱解はマイルド解)">
                <p><InlineMath math="X" /> が弱解であるとする。このとき、<InlineMath math="X" /> はマイルド解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t" /> を固定し、<InlineMath math="g \in D(A^*)" /> とする。<InlineMath math="s \in [0, t]" /> に対して、時間に依存する試験関数 <InlineMath math="h(s) = S^*(t - s)g" /> を使う。<InlineMath math="h(s) \in D(A^*)" /> で、<InlineMath math="\dfrac{d}{ds}h(s) = -A^*S^*(t - s)g" /> である。弱解の等式に、<InlineMath math="h" /> を <InlineMath math="s" /> に依存させて、伊藤の積の公式（4-19 確率過程論 の Corollary 4.2-1）を適用すると、<InlineMath math="\langle X(s), h(s) \rangle" /> について、時間微分の項 <InlineMath math="\langle X(s), -A^*h(s) \rangle" /> と、弱解の等式から出る <InlineMath math="\langle X(s), A^*h(s) \rangle" /> が、互いに打ち消される。</p>
                <p>残るのは、次である。</p>
                <BlockMath math="\begin{aligned} &\langle X(t), g \rangle \\ &= \langle \xi, S^*(t)g \rangle + \int_0^t\langle F(X(s)), S^*(t - s)g \rangle\, ds \\ &\quad + \sum_k\int_0^t\langle B(X(s))g_k, S^*(t - s)g \rangle\, d\beta_k(s) \end{aligned}" />
                <p>右辺は、<InlineMath math="\displaystyle \langle S(t)\xi, g \rangle + \langle \int_0^tS(t - s)F(X(s))\, ds, g \rangle + \langle \int_0^tS(t - s)B(X(s))\, dW(s), g \rangle" /> である。<InlineMath math="D(A^*)" /> は <InlineMath math="H" /> で稠密なので、これは、マイルド解の公式が成り立つことを意味する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最後に、マイルド解が、十分に正則であれば、強解になります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マイルド解から強解へ</h2>

            <p className="leading-relaxed">最後に、強解になる条件を考えます。マイルド解が、ほとんどすべての時刻で <InlineMath math="D(A)" /> に入り、<InlineMath math="AX" /> が時間について可積分であれば、弱解の式の <InlineMath math="A^*" /> の項を、<InlineMath math="A" /> を使った形に書き直せます。これにより、マイルド解が強解であることが分かります。</p>

            <ContentBox type="theorem" title="Theorem 3.4-3 (マイルド解の正則性と強解)">
                <p><InlineMath math="X" /> がマイルド解で、ほとんど確実に、ほとんどすべての <InlineMath math="t" /> で <InlineMath math="X(t) \in D(A)" /> であり、<InlineMath math="\displaystyle\int_0^T\|AX(t)\|\, dt < \infty" /> が成り立つとする。このとき、<InlineMath math="X" /> は強解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.4-1 により、<InlineMath math="X" /> は弱解で、すべての <InlineMath math="h \in D(A^*)" /> について、弱解の等式が成り立つ。<InlineMath math="X(s) \in D(A)" /> のとき、<InlineMath math="\langle X(s), A^*h \rangle = \langle AX(s), h \rangle" /> なので、弱解の等式の第 1 の積分は、<InlineMath math="\displaystyle\int_0^t\langle AX(s), h \rangle\,ds" /> になる。したがって、<InlineMath math="h" /> によらず、等式 <InlineMath math="\displaystyle \langle X(t), h \rangle = \langle \xi + \int_0^t(AX + F(X))\,ds + \int_0^tB(X)\,dW, h \rangle" /> が成り立つ。<InlineMath math="D(A^*)" /> が稠密なので、<InlineMath math="H" /> の等式が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 3.4-3 は一般的な主張なので、具体例で感触をつかみます。「ノイズの減衰と強解」を見ます。</p>

            <ContentBox type="example" title="Example 3.4-1 (ノイズの減衰と強解)">
                <p><InlineMath math="H = L^2(0, \pi)" />、<InlineMath math="A = \dfrac{\partial^2}{\partial x^2}" />、<InlineMath math="\xi = 0" />、<InlineMath math="F = 0" />、<InlineMath math="B = \Phi" />（<InlineMath math="\Phi e_k = \sqrt{q_k}\,e_k" />）、<InlineMath math="q_k = k^{-4}" /> とする。Example 3.3-4 より、<InlineMath math="a = 4 > 3" /> なので、<InlineMath math="X(t) \in D(A)" /> である。定常状態の分散は <InlineMath math="\displaystyle E\|AX\|^2 = \displaystyle\sum_k\frac{q_kk^4}{2k^2} = \sum_k\frac{1}{2k^2} = \frac{\pi^2}{12} \approx 0.8225" /> で、有限である。したがって、Theorem 3.4-3 により、マイルド解は強解でもある。</p>
                <p><InlineMath math="q_k = k^{-3}" /> では、同じ和が <InlineMath math="\displaystyle\sum_k\frac{1}{2k}" /> で発散し、<InlineMath math="X(t) \notin D(A)" /> となり、強解は存在しない。この場合でも、マイルド解は（したがって弱解は）存在する。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容に関して、「マイルド解を基準にする理由」という観点から補足しておきます。</p>

            <ContentBox type="remark" title="マイルド解を基準にする理由">
                <p>3 つの解の概念は、有限次元では同値でしたが、無限次元では、強解、弱解、マイルド解の順に、扱える方程式が広がります。マイルド解は、半群の公式という計算できる形をもち、非線形項の評価にも向いているので、第 4 章以降は、マイルド解を中心に扱います。</p>
                <p>なお、Theorem 3.4-2 の証明では、<InlineMath math="F" /> と <InlineMath math="B" /> が、解の正則性を前提にせず、予測可能性と可積分性だけを満たすことを使っています。解の正則性は、別途、第 4 章のように、半群の平滑化効果とノイズの減衰から導きます。</p>
            </ContentBox>

            <p className="leading-relaxed">「マイルド解を基準にする理由」までの内容を、次のまとめで整理します。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>Lemma 3.4-1（確率的フビニ）: 条件のもとで、時間積分と確率積分の順序を交換できる。</li>
                    <li>Theorem 3.4-1: マイルド解は弱解である。確率的フビニを使う。</li>
                    <li>Theorem 3.4-2: 弱解はマイルド解である。時間に依存する試験関数 <InlineMath math="S^*(t - s)g" /> を使う。</li>
                    <li>Theorem 3.4-3: マイルド解が <InlineMath math="D(A)" /> に入り <InlineMath math="\int\|AX\| < \infty" /> なら、強解である。<InlineMath math="q_k = k^{-4}" /> の熱方程式は強解をもち、<InlineMath math="q_k = k^{-3}" /> ではもたない。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
