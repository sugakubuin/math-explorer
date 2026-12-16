import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ErgodicConcepts() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">不変測度をもつ系が、それ以上、不変な部分に分解できないとき、その系を既約であるとみなせます。エルゴード性は、この既約性を表す概念で、時間平均と空間平均の一致を保証します。本節では、エルゴード性と混合性を定義し、代表的な例を調べて、バーコフのエルゴード定理を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エルゴード性</h2>

            <p className="leading-relaxed">写像で動かしても変わらない集合を、不変集合といいます。測度が <InlineMath math="0" /> でも <InlineMath math="1" /> でもない不変集合があると、系はその集合と補集合の 2 つに分かれ、それぞれの中だけで点が動くことになります。エルゴード性は、このような分かれ方がないことを要求します。</p>

            <ContentBox type="definition" title="Definition 8.2-1 (エルゴード性)">
                <p>確率空間 <InlineMath math="(X,\mathcal{B},\mu)" /> 上の、<InlineMath math="\mu" /> を保存する写像 <InlineMath math="f" /> が<b>エルゴード的（ergodic）</b>であるとは、<InlineMath math="f^{-1}(A) = A" /> を満たす任意の可測集合 <InlineMath math="A" /> が、測度 <InlineMath math="0" /> か <InlineMath math="1" /> であることをいう。</p>
                <BlockMath math="\mu(A)\in\{0,1\}" />
            </ContentBox>

            <ContentBox type="example" title="Example 8.2-1 (エルゴード的でない例)">
                <p>恒等写像 <InlineMath math="f = \mathrm{id}" /> は、すべての可測集合が不変なので、<InlineMath math="\mu(A) = 1/2" /> となる <InlineMath math="A" /> が存在する空間では、エルゴード的でない。また、<InlineMath math="X = \{a,b\}" />（各点の測度 <InlineMath math="1/2" />）上の恒等写像も、<InlineMath math="A = \{a\}" /> が不変で <InlineMath math="\mu(A) = 1/2" /> となり、エルゴード的でない。</p>
            </ContentBox>
            <p className="leading-relaxed">エルゴード性は、不変関数による特徴づけもできます。</p>

            <ContentBox type="proposition" title="Proposition 8.2-1 (不変関数による特徴づけ)">
                <p><InlineMath math="f" /> がエルゴード的であることは、<InlineMath math="\varphi\circ f = \varphi" /> を満たす可測関数 <InlineMath math="\varphi" /> が、ほとんどすべての点で定数であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> がエルゴード的で、<InlineMath math="\varphi\circ f = \varphi" /> とする。各 <InlineMath math="c\in\mathbb{R}" /> について、<InlineMath math="A_c = \{\varphi<c\}" /> は、<InlineMath math="f^{-1}(A_c) = A_c" /> を満たすので、<InlineMath math="\mu(A_c)\in\{0,1\}" /> である。<InlineMath math="c\mapsto\mu(A_c)" /> は非減少で、<InlineMath math="c\to-\infty" /> で <InlineMath math="0" />、<InlineMath math="c\to\infty" /> で <InlineMath math="1" /> に収束するので、<InlineMath math="c_0 = \sup\{c : \mu(A_c) = 0\}" /> が有限で、<InlineMath math="\varphi = c_0" /> がほとんどすべての点で成り立つ。</p>
                <p>逆に、不変な集合 <InlineMath math="A" /> に対し、<InlineMath math="\varphi = 1_A" /> は <InlineMath math="\varphi\circ f = \varphi" /> を満たすので、仮定により定数で、<InlineMath math="\mu(A)\in\{0,1\}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エルゴード的な例</h2>
            <p className="leading-relaxed">円周上の写像のエルゴード性は、フーリエ級数を用いて確かめられます。<InlineMath math="L^2(S^1)" /> では、<InlineMath math="\{e^{2\pi ikx}\}_{k\in\mathbb{Z}}" /> が完全正規直交系をなし、関数は、フーリエ係数 <InlineMath math="c_k" /> で決まります。</p>

            <ContentBox type="proposition" title="Proposition 8.2-2 (無理数回転と2倍写像)">
                <p>円周 <InlineMath math="S^1" /> のルベーグ測度に関して、次が成り立つ。</p>
                <p>(1) 無理数 <InlineMath math="\alpha" /> による回転 <InlineMath math="R_\alpha" /> は、エルゴード的である。</p>
                <p>(2) 2倍写像 <InlineMath math="T(x) = 2x\bmod1" /> は、エルゴード的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>不変な可測集合 <InlineMath math="A" /> に対し、<InlineMath math="\varphi = 1_A\in L^2" /> のフーリエ係数を <InlineMath math="c_k" /> とする。</p>
                <p>(1) <InlineMath math="\varphi(x+\alpha) = \varphi(x)" /> の両辺のフーリエ係数を比べると、<InlineMath math="e^{2\pi ik\alpha}c_k = c_k" /> である。<InlineMath math="\alpha" /> が無理数なら、<InlineMath math="k\ne0" /> で <InlineMath math="e^{2\pi ik\alpha}\ne1" /> なので、<InlineMath math="c_k = 0" /> である。したがって <InlineMath math="\varphi" /> はほとんどすべての点で定数で、<InlineMath math="\varphi = 1_A" /> から <InlineMath math="\mu(A)\in\{0,1\}" /> である。</p>
                <p>(2) <InlineMath math="\varphi(2x) = \varphi(x)" /> について、<InlineMath math="\varphi(2x)" /> のフーリエ係数は、<InlineMath math="k" /> が偶数のとき <InlineMath math="c_{k/2}" />、奇数のとき <InlineMath math="0" /> である。したがって <InlineMath math="c_k = c_{k/2}" />（<InlineMath math="k" /> が偶数）で、<InlineMath math="c_{2k} = c_k" /> である。よって、<InlineMath math="c_k = c_{2^nk}" /> がすべての <InlineMath math="n" /> で成り立つ。パーセバルの等式 <InlineMath math="\sum|c_k|^2<\infty" /> から <InlineMath math="c_{2^nk}\to0" /> なので、<InlineMath math="k\ne0" /> で <InlineMath math="c_k = 0" /> となり、同様に結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">位相的な推移性とエルゴード性は、次の形で結び付いています。</p>

            <ContentBox type="proposition" title="Proposition 8.2-3 (エルゴード性と稠密軌道)">
                <p><InlineMath math="X" /> を、可算な基をもつ位相空間、<InlineMath math="\mu" /> を、すべての空でない開集合に正の測度を与える確率測度とする。連続写像 <InlineMath math="f" /> が <InlineMath math="\mu" /> に関してエルゴード的ならば、<InlineMath math="\mu" />-ほとんどすべての点の前向き軌道は稠密である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>可算な基 <InlineMath math="\{U_i\}" /> について、<InlineMath math="\displaystyle A_i = \bigcup_{n\ge0}f^{-n}(U_i)" /> とおく。<InlineMath math="f^{-1}(A_i)\subset A_i" /> である。<InlineMath math="\displaystyle B_i = \bigcap_{n\ge0}f^{-n}(A_i)" /> は減少する集合の共通部分で、<InlineMath math="f^{-1}(B_i) = B_i" /> を満たす。各 <InlineMath math="f^{-n}(A_i)" /> の測度は <InlineMath math="\mu(A_i)" /> に等しいので、<InlineMath math="\mu(B_i) = \mu(A_i)\ge\mu(U_i)>0" /> である。エルゴード性から <InlineMath math="\mu(B_i) = 1" /> で、<InlineMath math="\mu(A_i) = 1" /> である。したがって、<InlineMath math="\displaystyle \bigcap_iA_i" /> は測度 <InlineMath math="1" /> で、この集合の点 <InlineMath math="x" /> は、すべての <InlineMath math="U_i" /> を軌道が訪れるので、軌道は稠密である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エルゴード定理と混合性</h2>

            <p className="leading-relaxed">関数 <InlineMath math="\varphi" /> の値を軌道に沿って平均したものを時間平均、空間全体で積分したものを空間平均といいます。次の定理は、時間平均がほとんどすべての点で存在することを述べます。エルゴード的な場合には、その値は空間平均に等しくなります。</p>

            <ContentBox type="theorem" title="Theorem 8.2-1 (バーコフのエルゴード定理)">
                <p><InlineMath math="f" /> を確率空間 <InlineMath math="(X,\mathcal{B},\mu)" /> 上の、<InlineMath math="\mu" /> を保存する写像とし、<InlineMath math="\varphi\in L^1(\mu)" /> とする。このとき、ほとんどすべての点 <InlineMath math="x" /> で、次の極限が存在する。</p>
                <BlockMath math="\bar\varphi(x) = \lim_{n\to\infty}\frac1n\sum_{k=0}^{n-1}\varphi(f^k(x))" />
                <p><InlineMath math="\bar\varphi" /> は <InlineMath math="f" /> 不変で、<InlineMath math="\int\bar\varphi\,d\mu = \int\varphi\,d\mu" /> を満たす。<InlineMath math="f" /> がエルゴード的なら、ほとんどすべての点で次が成り立つ。</p>
                <BlockMath math="\bar\varphi(x) = \int_X\varphi\,d\mu" />
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>最大エルゴード不等式、すなわち、<InlineMath math="\displaystyle E = \{\sup_n\sum_{k<n}\varphi\circ f^k>0\}" /> 上で <InlineMath math="\displaystyle \int_E\varphi\,d\mu\ge0" /> を示し、これを用いて、<InlineMath math="\liminf" /> と <InlineMath math="\limsup" /> が、ほとんどすべての点で一致することを導く。極限関数の不変性は、定義から従い、積分の保存は、優収束定理からわかる。エルゴード的なら、不変関数は定数（Proposition 8.2-1）で、積分の保存から、定数は <InlineMath math="\int\varphi\,d\mu" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">エルゴード定理を、2倍写像に適用してみます。</p>

            <ContentBox type="example" title="Example 8.2-2 (2進展開の数字の頻度)">
                <p>2倍写像 <InlineMath math="T" /> はエルゴード的なので（Proposition 8.2-2）、<InlineMath math="\varphi = 1_{[1/2,1)}" /> に Theorem 8.2-1 を適用すると、ほとんどすべての <InlineMath math="x" /> で、2進展開の第 <InlineMath math="k" /> 桁 <InlineMath math="1_{[1/2,1)}(T^k(x))" /> の平均が <InlineMath math="\int\varphi\,dm = 1/2" /> に収束する。すなわち、ほとんどすべての実数で、2進展開の0と1の頻度が、それぞれ <InlineMath math="1/2" /> である。また、<InlineMath math="\varphi = \log|T'| = \log2" /> を用いると、リャプノフ指数が <InlineMath math="\log2" /> であることが従う。</p>
            </ContentBox>
            <p className="leading-relaxed">エルゴード性よりも強い性質として、混合性があります。</p>

            <ContentBox type="definition" title="Definition 8.2-2 (測度論的混合性)">
                <p><InlineMath math="\mu" /> を保存する <InlineMath math="f" /> が<b>混合的（mixing）</b>であるとは、任意の可測集合 <InlineMath math="A,B" /> に対し、次が成り立つことをいう。</p>
                <BlockMath math="\lim_{n\to\infty}\mu\bigl(f^{-n}(A)\cap B\bigr) = \mu(A)\,\mu(B)" />
            </ContentBox>

            <ContentBox type="example" title="Example 8.2-3 (回転は混合的でない)">
                <p>無理数回転 <InlineMath math="R_\alpha" /> は、エルゴード的であるが混合的ではない。実際、<InlineMath math="A = B = [0,\varepsilon)" />（<InlineMath math="\varepsilon<1/2" />）とすると、<InlineMath math="R_\alpha^{-n}(A)\cap B" /> の測度は、<InlineMath math="n\alpha" /> が <InlineMath math="0" /> の近く（円周上で距離 <InlineMath math="\varepsilon/2" /> 未満）に来るときに <InlineMath math="\varepsilon/2" /> 以上になるが、そのような <InlineMath math="n" /> は無限に多く現れ、<InlineMath math="\mu(A)\mu(B) = \varepsilon^2" /> に収束することはない（<InlineMath math="\varepsilon<1/2" /> なので <InlineMath math="\varepsilon/2>\varepsilon^2" />）。</p>
            </ContentBox>

            <p className="leading-relaxed">混合性とエルゴード性の関係を、次に述べます。</p>

            <ContentBox type="proposition" title="Proposition 8.2-4 (混合性からエルゴード性)">
                <p>混合的な <InlineMath math="f" /> は、エルゴード的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f^{-1}(A) = A" /> とする。<InlineMath math="f^{-n}(A) = A" /> なので、混合性で <InlineMath math="B = A" /> とおくと、<InlineMath math="\mu(A) = \mu(A\cap A) = \mu(f^{-n}(A)\cap A)\to\mu(A)^2" /> である。したがって <InlineMath math="\mu(A) = \mu(A)^2" /> で、<InlineMath math="\mu(A)\in\{0,1\}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この3つの概念の関係を、まとめて述べます。</p>

            <ContentBox type="remark" title="エルゴード性と混合性の違い">
                <p>混合的ならばエルゴード的ですが、逆は成り立ちません（回転が反例です）。エルゴード性は、時間平均が空間平均に収束するという、平均の意味での性質で、混合性は、集合の時間発展が、独立になる速さをもつ、という強い性質です。2倍写像や全シフトのベルヌーイ測度は混合的で、この意味で「カオス的」といえます。位相的な意味で、前章のデバニーのカオスの推移性に対応する測度論的な概念が、エルゴード性です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>エルゴード性は、不変集合の測度が0か1であることで、不変関数が定数であることと同値である（Definition 8.2-1、Proposition 8.2-1）。</li>
                    <li>無理数回転と2倍写像はエルゴード的で、エルゴード的なら、ほとんどすべての点の軌道が稠密である（Proposition 8.2-2、Proposition 8.2-3）。</li>
                    <li>エルゴード的な系では、時間平均が空間平均に一致する（Theorem 8.2-1）。混合性は、エルゴード性より強い（Definition 8.2-2、Proposition 8.2-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
