import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HilbertSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">内積の幾何と完備性を合わせもつ空間がヒルベルト空間です。有限次元の幾何の直感が最もよく通用する無限次元の空間であり、次章以降の理論の舞台になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヒルベルト空間の定義</h2>
            <p className="leading-relaxed">極限操作を自由に行うために、完備性を要求します。完備とは、コーシー列が必ず空間の中に極限をもつことでした。近似の列を作って極限をとる議論（次章の射影定理の証明や、無限級数の和）は、この性質がないと、空間の外に出てしまうことがあります。</p>

            <ContentBox type="definition" title="Definition 6.3-1 (ヒルベルト空間)">
                <p>内積が定めるノルムに関して完備な内積空間を<b>ヒルベルト空間（Hilbert space）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (基本的な例)">
                <p><InlineMath math="\mathbb{K}^n" />、<InlineMath math="\ell^2" />、<InlineMath math="L^2(\mu)" /> はヒルベルト空間である。<InlineMath math="\ell^2" /> の完備性は Theorem 2.2-2、<InlineMath math="L^2(\mu)" /> の完備性は Theorem 2.2-3（リース＝フィッシャーの定理）である。</p>
            </ContentBox>
            <p className="leading-relaxed">ヒルベルト空間の閉部分空間は、また同じ内積でヒルベルト空間になります。新しい例はこの方法で多く得られます。</p>

            <ContentBox type="example" title="Example 6.3-2 (偶関数の空間)">
                <p><InlineMath math="L^2(-1,1)" /> の偶関数（a.e. で <InlineMath math="f(-t) = f(t)" />）全体は閉部分空間である。<InlineMath math="L^2" /> で収束する列は a.e. 収束する部分列をもち、偶性は極限に受け継がれるからである。したがってヒルベルト空間である。</p>
            </ContentBox>
            <p className="leading-relaxed">完備でない内積空間は、完備化するとヒルベルト空間になります。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (内積空間の完備化)">
                <p>内積空間 <InlineMath math="V" /> の完備化 <InlineMath math="H" /> には、<InlineMath math="V" /> の内積を延長する内積がただ1つ定まり、<InlineMath math="H" /> はヒルベルト空間になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>完備化 <InlineMath math="H" /> はバナッハ空間で、<InlineMath math="V" /> を稠密に含む（Theorem 2.3-1）。<InlineMath math="V" /> 上の平行四辺形法則は、両辺がノルムの連続関数なので、極限をとって <InlineMath math="H" /> 全体で成り立つ。Theorem 6.2-3 より <InlineMath math="H" /> のノルムは内積から来る。<InlineMath math="V" /> 上ではこの内積は偏極恒等式でもとの内積と一致し、連続性と稠密性から一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な完備化を思い出しておきます。完備化そのものは抽象的に構成されますが、関数空間では、それが具体的な空間として実現できる場合が多くあります。</p>

            <ContentBox type="example" title="Example 6.3-3 (連続関数の完備化)">
                <p><InlineMath math="C[a,b]" /> に内積 <InlineMath math="\displaystyle \int_a^b f\overline{g}\,dt" /> を与えた空間は完備でなく、その完備化は <InlineMath math="L^2(a,b)" /> である（Example 2.3-2）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">数列と関数のほかの例</h2>
            <p className="leading-relaxed">解析学では、ノルムに導関数や重みを取り入れたヒルベルト空間が現れます。</p>

            <ContentBox type="definition" title="Definition 6.3-2 (1階のソボレフ空間（区間上）)">
                <p>区間 <InlineMath math="(a,b)" /> 上の絶対連続関数 <InlineMath math="u" /> で <InlineMath math="u' \in L^2(a,b)" /> となるもの全体を <InlineMath math="H^1(a,b)" /> と書き、内積を次で定める。</p>
                <BlockMath math="\langle u, v\rangle_{H^1} = \int_a^b (u\overline{v} + u'\overline{v'})\,dt" />
                <p>また、<InlineMath math="u \in H^1(a,b)" /> で <InlineMath math="u' \in H^1(a,b)" /> となる <InlineMath math="u" /> の全体を <InlineMath math="H^2(a,b)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-4 (折れ線は属し、段差は属さない)">
                <p><InlineMath math="u(t) = |t|" /> は <InlineMath math="(-1,1)" /> で絶対連続で <InlineMath math="u' = \mathrm{sgn}\,t \in L^2" /> なので <InlineMath math="H^1(-1,1)" /> に属する。符号関数は不連続なので属さない。</p>
            </ContentBox>
            <p className="leading-relaxed">この空間が完備であることを確かめます。<InlineMath math="H^1" /> のコーシー列では、関数の列 <InlineMath math="u_n" /> と導関数の列 <InlineMath math="u_n'" /> が、ともに <InlineMath math="L^2" /> のコーシー列になります。証明では、<InlineMath math="L^2" /> の完備性からそれぞれの極限をとり、2 つの極限が関数と導関数の関係を保つことを示します。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (ソボレフ空間の完備性)">
                <p><InlineMath math="(a,b)" /> を有界区間とする。<InlineMath math="H^1(a,b)" /> はヒルベルト空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(u_n)" /> を <InlineMath math="H^1" /> のコーシー列とする。<InlineMath math="(u_n)" /> と <InlineMath math="(u_n')" /> は <InlineMath math="L^2" /> のコーシー列なので、<InlineMath math="u_n \to u" />、<InlineMath math="u_n' \to w" /> となる <InlineMath math="u, w \in L^2" /> がある。部分列をとれば <InlineMath math="u_{n}(c) \to u(c)" /> となる点 <InlineMath math="c" /> がある。ルベーグ版の基本定理（3-3 測度論 の Theorem 6.4-2）より</p>
                <BlockMath math="u_n(t) = u_n(c) + \int_c^t u_n'(s)\,ds" />
                <p>である。コーシー＝シュワルツの不等式より、積分は <InlineMath math="\displaystyle \int_c^t w" /> に <InlineMath math="t" /> について一様に収束する。よって <InlineMath math="\displaystyle u(t) = u(c) + \int_c^t w" />（a.e.）となり、右辺は絶対連続で導関数は <InlineMath math="w" /> である。したがって <InlineMath math="u \in H^1" /> で <InlineMath math="\|u_n - u\|_{H^1} \to 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最後に、可分でないヒルベルト空間もあることを注意しておきます。</p>

            <ContentBox type="example" title="Example 6.3-5 (非可算添字の数列空間)">
                <p>集合 <InlineMath math="\Gamma" /> に対し、<InlineMath math="\displaystyle \sum_{\gamma} |x_\gamma|^2 < \infty" /> を満たす族 <InlineMath math="(x_\gamma)" /> の全体 <InlineMath math="\ell^2(\Gamma)" /> は、個数測度の <InlineMath math="L^2" /> なのでヒルベルト空間である。<InlineMath math="\Gamma" /> が非可算なら、<InlineMath math="e_\gamma" /> は互いに距離 <InlineMath math="\sqrt{2}" /> だけ離れた非可算個の点なので、可分でない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ヒルベルトと積分方程式">
                <p>ヒルベルトは1900年代に、積分方程式の研究で <InlineMath math="\ell^2" /> を扱いました。抽象的なヒルベルト空間の公理を与えたのはフォン・ノイマンで、量子力学の行列力学（<InlineMath math="\ell^2" />）と波動力学（<InlineMath math="L^2" />）が同じ空間の2つの表現であることが、この定式化で明らかになりました。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>完備な内積空間をヒルベルト空間という（Definition 6.3-1）。</li>
                    <li><InlineMath math="\mathbb{K}^n" />、<InlineMath math="\ell^2" />、<InlineMath math="L^2(\mu)" /> とその閉部分空間が基本例である。</li>
                    <li>内積空間の完備化はヒルベルト空間になる（Theorem 6.3-1）。</li>
                    <li>ソボレフ空間 <InlineMath math="H^1(a,b)" /> もヒルベルト空間である（Theorem 6.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
