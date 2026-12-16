import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig9_1_1 } from '../figures/Figures';

export default function MetricSpacesDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                これまで扱ってきた位相空間は、開集合系という非常に抽象的な枠組みで定義されていました。
                これに対して<strong>距離空間 (Metric Space)</strong> は、私たちの直感に最も近い「点と点の間の距離」という概念を公理化し、それを用いて位相を導入した空間です。
                多くの重要な位相的性質（連続性や収束など）は、この距離空間の文脈においてより具体的に理解することができます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">距離空間の定義</h2>

            <p>
                まずは、集合上の 2 点に対して実数値を対応させる「距離関数」を、3つの自然な公理によって定義します。
            </p>

            <ContentBox type="definition" title="Definition 9.1-1 (距離関数・距離空間)">
                <p>集合 <InlineMath math="X" /> 上の <b>距離関数（metric、distance function）</b> とは、任意の <InlineMath math="x, y, z \in X" /> に対して次の距離の公理を満たす写像 <InlineMath math="d: X \times X \to \mathbb{R}" /> のことである。</p>
                <p className="mt-2">(1) 正値性：<InlineMath math="d(x, y) \geq 0" /> であり、<InlineMath math="d(x, y) = 0 \iff x = y" /></p>
                <p className="mt-2">(2) 対称性：<InlineMath math="d(x, y) = d(y, x)" /></p>
                <p className="mt-2">(3) 三角不等式：<InlineMath math="d(x, z) \leq d(x, y) + d(y, z)" /></p>
                <p className="mt-2">距離関数 <InlineMath math="d" /> をもつ集合 <InlineMath math="X" /> を <b>距離空間（metric space）</b> といい、<InlineMath math="(X, d)" /> と表す。</p>
            </ContentBox>

            <p className="mt-4">
                私たちが日常的に扱う「ものさし」での距離は、まさにこの公理を満たしています。
                しかし、数学的にはこれ以外の「距離」も数多く存在します。
            </p>

            <ContentBox type="example" title="Example 9.1-1 (代表的な距離の例)">
                <p>実数ベクトル空間 <InlineMath math="\mathbb{R}^n" /> において、<InlineMath math="x = (x_i)" />、<InlineMath math="y = (y_i)" /> に対して、次の距離がよく用いられる。</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>ユークリッド距離：<InlineMath math="\displaystyle d_2(x, y) = \sqrt{\sum_i (x_i - y_i)^2}" /></li>
                    <li>タクシー距離：<InlineMath math="\displaystyle d_1(x, y) = \sum_i |x_i - y_i|" /></li>
                    <li>一様距離：<InlineMath math="\displaystyle d_\infty(x, y) = \max_i |x_i - y_i|" /></li>
                </ul>
                <p className="mt-2">いずれも距離の公理を満たす。<InlineMath math="d_1" /> と <InlineMath math="d_\infty" /> の三角不等式は、実数の不等式 <InlineMath math="|a + b| \leq |a| + |b|" /> から従う。<InlineMath math="d_2" /> の三角不等式はコーシー＝シュワルツの不等式から従う。</p>
                <p className="mt-2">また、任意の集合 <InlineMath math="X" /> 上で、<InlineMath math="x = y" /> ならば <InlineMath math="d(x, y) = 0" />、<InlineMath math="x \neq y" /> ならば <InlineMath math="d(x, y) = 1" /> と定めたものを <b>離散距離</b> という。三角不等式は、<InlineMath math="x \neq z" /> のとき <InlineMath math="y" /> は <InlineMath math="x" /> または <InlineMath math="z" /> と異なるので、右辺が <InlineMath math="1" /> 以上になることから従う。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">距離位相</h2>

            <p>
                距離が定義されると、それを用いて「開集合」を自然に定義でき、位相空間としての構造を導入できます。
            </p>

            <ContentBox type="definition" title="Definition 9.1-2 (開球・距離位相)">
                <p>距離空間 <InlineMath math="(X, d)" /> において、点 <InlineMath math="a \in X" /> と半径 <InlineMath math="\varepsilon > 0" /> に対し、</p>
                <BlockMath math="B(a; \varepsilon) = \{ x \in X \mid d(x, a) < \varepsilon \}" />
                <p className="mt-2">を <InlineMath math="a" /> を中心とする半径 <InlineMath math="\varepsilon" /> の <b>開球（open ball）</b> という。部分集合 <InlineMath math="U \subset X" /> が <b>開集合</b> であるとは、任意の <InlineMath math="a \in U" /> に対して、<InlineMath math="B(a; \varepsilon) \subset U" /> をみたす <InlineMath math="\varepsilon > 0" /> が存在することをいう。この開集合全体 <InlineMath math="\mathcal{O}_d" /> を、距離 <InlineMath math="d" /> による <b>距離位相（metric topology）</b> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.1-2 (実数直線と離散距離の開球)">
                <p><InlineMath math="\mathbb{R}" /> の通常の距離 <InlineMath math="d(x, y) = |x - y|" /> では、<InlineMath math="B(a; \varepsilon) = (a - \varepsilon, a + \varepsilon)" /> である。開区間 <InlineMath math="U = (0, 1)" /> は開集合である。<InlineMath math="a \in U" /> に対して <InlineMath math="\varepsilon = \min\{a, 1 - a\}" /> とすれば <InlineMath math="B(a; \varepsilon) \subset U" /> となるからである。</p>
                <p className="mt-2">離散距離では、<InlineMath math="B(a; 1/2) = \{a\}" /> であるから、すべての一点集合が開集合であり、距離位相は離散位相である。</p>
            </ContentBox>

            <p className="mt-4">
                この定義によれば、ある部分集合 <InlineMath math="U \subset X" /> が開集合であるとは、「 <InlineMath math="U" /> の各点に対して、その点を中心に <InlineMath math="U" /> に完全包摂されるような小さな開球がとれる」ことと同値になります。
            </p>

            <ContentBox type="proposition" title="Proposition 9.1-1 (開球の役割)">
                <p>距離空間 <InlineMath math="(X, d)" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="\mathcal{O}_d" /> は <InlineMath math="X" /> の位相である。</p>
                <p className="mt-2">(2) 開球は開集合であり、開球全体の族 <InlineMath math="\mathcal{B} = \{ B(x; \varepsilon) \mid x \in X,\ \varepsilon > 0 \}" /> は <InlineMath math="\mathcal{O}_d" /> の開基をなす。したがって、距離空間の開集合は開球の（任意個の）和集合として表される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\emptyset" /> は条件を空虚に満たし、<InlineMath math="X" /> は任意の開球を含む。<InlineMath math="U_\lambda \in \mathcal{O}_d" /> として <InlineMath math="a \in \bigcup U_\lambda" /> とすると、<InlineMath math="a \in U_\lambda" /> となる <InlineMath math="\lambda" /> があり、<InlineMath math="B(a; \varepsilon) \subset U_\lambda \subset \bigcup U_\lambda" /> となる <InlineMath math="\varepsilon" /> がある。<InlineMath math="U, U' \in \mathcal{O}_d" /> として <InlineMath math="a \in U \cap U'" /> とすると、<InlineMath math="B(a; \varepsilon) \subset U" />、<InlineMath math="B(a; \varepsilon') \subset U'" /> をみたす <InlineMath math="\varepsilon, \varepsilon'" /> があり、<InlineMath math="B(a; \min\{\varepsilon, \varepsilon'\}) \subset U \cap U'" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="B(a; \varepsilon)" /> が開集合であることを示す。<InlineMath math="y \in B(a; \varepsilon)" /> とし <InlineMath math="r = \varepsilon - d(a, y) > 0" /> とおく。<InlineMath math="z \in B(y; r)" /> ならば、三角不等式より <InlineMath math="d(z, a) \leq d(z, y) + d(y, a) < r + d(y, a) = \varepsilon" /> であるから <InlineMath math="B(y; r) \subset B(a; \varepsilon)" /> である。次に、<InlineMath math="U" /> を開集合とする。各 <InlineMath math="a \in U" /> について <InlineMath math="B(a; \varepsilon_a) \subset U" /> となる <InlineMath math="\varepsilon_a" /> がとれ、<InlineMath math="\displaystyle U = \bigcup_{a \in U} B(a; \varepsilon_a)" /> は開球の和集合である。よって <InlineMath math="\mathcal{B}" /> は開基をなす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                距離を取り替えても、変形が一様に制御できるならば、距離位相は変わりません。
            </p>

            <ContentBox type="proposition" title="Proposition 9.1-2 (距離の比較)">
                <p>集合 <InlineMath math="X" /> 上の2つの距離 <InlineMath math="d, d'" /> について、定数 <InlineMath math="c, C > 0" /> が存在して、任意の <InlineMath math="x, y \in X" /> について <InlineMath math="c\, d(x, y) \leq d'(x, y) \leq C\, d(x, y)" /> が成り立つならば、<InlineMath math="d" /> と <InlineMath math="d'" /> が定める距離位相は一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U" /> を <InlineMath math="d" /> による開集合とし、<InlineMath math="a \in U" /> とする。<InlineMath math="B_d(a; \varepsilon) \subset U" /> となる <InlineMath math="\varepsilon" /> をとると、<InlineMath math="d'(x, a) < c\varepsilon" /> ならば <InlineMath math="d(x, a) \leq d'(x, a)/c < \varepsilon" /> であるから、<InlineMath math="B_{d'}(a; c\varepsilon) \subset B_d(a; \varepsilon) \subset U" /> である。よって <InlineMath math="U" /> は <InlineMath math="d'" /> による開集合である。逆に <InlineMath math="U" /> を <InlineMath math="d'" /> による開集合とし、<InlineMath math="a \in U" />、<InlineMath math="B_{d'}(a; \varepsilon) \subset U" /> とすると、<InlineMath math="d(x, a) < \varepsilon / C" /> ならば <InlineMath math="d'(x, a) \leq C d(x, a) < \varepsilon" /> であるから、<InlineMath math="B_d(a; \varepsilon/C) \subset U" /> である。よって <InlineMath math="U" /> は <InlineMath math="d" /> による開集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                距離を取り替えると、開球の形がどう変わるかを見ます。
            </p>
            <ContentBox type="example" title="Example 9.1-3 (距離によって変わる開球の形)">
                <p>平面 <InlineMath math="\mathbb{R}^2" /> において、「開球」の形は距離の定義によって異なる。ユークリッド距離では円の内部、タクシー距離では斜めに傾いた正方形（ひし形）の内部、一様距離では軸に平行な正方形の内部である。</p>
                <p className="mt-2">しかし、<InlineMath math="\mathbb{R}^n" /> では <InlineMath math="d_\infty \leq d_2 \leq d_1 \leq n\, d_\infty" /> が成り立つ。<InlineMath math="d_2 \leq d_1" /> は <InlineMath math="\left(\sum |u_i|\right)^2 \geq \sum u_i^2" /> から、<InlineMath math="d_1 \leq n\, d_\infty" /> は各 <InlineMath math="|u_i| \leq d_\infty" /> から従う。したがって Proposition 9.1-2 より、<InlineMath math="d_1, d_2, d_\infty" /> は同じ距離位相を定める。</p>
            </ContentBox>

            <Figure label="Figure 9.1-1" caption={<>平面 <InlineMath math="\mathbb{R}^2" /> の単位球。距離 <InlineMath math="d_1" />、<InlineMath math="d_2" />、<InlineMath math="d_\infty" /> によって、形が菱形、円、正方形と変わる。</>}>
                <Fig9_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">距離空間は T4</h2>

            <p>
                距離空間は、位相空間の中でも非常に優れた分離性質を持っています。
                実際、距離を用いて点や集合の間の「隔たり」を数値化できるため、正規空間となります。
            </p>

            <ContentBox type="theorem" title="Theorem 9.1-1 (距離空間の正規性)">
                <p>
                    任意の距離空間 <InlineMath math="X" /> は<strong>正規空間 (T4空間)</strong> である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    互いに素な 2 つの閉集合 <InlineMath math="A, B \subset X" /> をとる。
                    各点 <InlineMath math="a \in A" /> に対して、 <InlineMath math="B" /> は閉集合であり <InlineMath math="a \notin B" /> であるから、 <InlineMath math="\displaystyle \varepsilon_a = d(a, B) = \inf_{b \in B} d(a, b) > 0" /> が成り立つ。
                    同様に各点 <InlineMath math="b \in B" /> に対して <InlineMath math="\varepsilon_b = d(b, A) > 0" /> である。
                </p>
                <p className="mt-4">
                    ここで、次の開集合を定義する：
                    <BlockMath math="U = \bigcup_{a \in A} B(a; \varepsilon_a/2), \quad V = \bigcup_{b \in B} B(b; \varepsilon_b/2)" />
                    明らかに <InlineMath math="A \subset U, B \subset V" /> である。もし <InlineMath math="z \in U \cap V" /> とすると、
                    ある <InlineMath math="a \in A, b \in B" /> が存在して <InlineMath math="d(z, a) < \varepsilon_a/2" /> かつ <InlineMath math="d(z, b) < \varepsilon_b/2" /> となる。
                </p>
                <p className="mt-4">
                    三角不等式より <InlineMath math="d(a, b) \leq d(a, z) + d(z, b) < (\varepsilon_a + \varepsilon_b)/2" /> となるが、
                    一方で <InlineMath math="\varepsilon_a \leq d(a, b)" /> かつ <InlineMath math="\varepsilon_b \leq d(a, b)" /> であるから、
                    <InlineMath math="d(a, b) < d(a, b)" /> という矛盾が生じる。
                    よって <InlineMath math="U \cap V = \emptyset" /> となり、 <InlineMath math="X" /> は正規である。
                    <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                </p>
            </ContentBox>


            <p>
                正規性の定理を使って、閉集合を分離します。
            </p>
            <ContentBox type="example" title="Example 9.1-4 (閉集合の分離)">
                <p><InlineMath math="\mathbb{R}" /> の互いに交わらない閉集合 <InlineMath math="A = (-\infty, 0]" /> と <InlineMath math="B = [1, \infty)" /> について、<InlineMath math="d(a, B) = 1 - a" />、<InlineMath math="d(b, A) = b" /> であり、Theorem 9.1-1 の構成の <InlineMath math="U, V" /> は交わらない開集合で、<InlineMath math="A \subset U" />、<InlineMath math="B \subset V" /> をみたす。たとえば <InlineMath math="U = (-\infty, 1/2)" />、<InlineMath math="V = (1/2, \infty)" /> も分離する開集合である。</p>
            </ContentBox>


            <p>
                距離空間は、距離があるぶん位相空間より多くの手法を使えます。
            </p>
            <ContentBox type="remark" title="距離空間の強み">
                <p>
                    一般の位相空間では「互いに素な閉集合を分離できるか」は深刻な問題でしたが、距離空間では上記のように距離関数を用いて明示的に開集合を構成できます。
                    この「数値で制御できる」という性質が、解析学における距離空間の絶大な信頼性の源泉となっています。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「距離関数と距離空間」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §9.2 では「距離空間での連続性・収束」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§9.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>距離の公理</strong>：正値性、対称性、三角不等式の 3 条件。</li>
                    <li><strong>距離位相</strong>：開球全体の族を開基として生成される自然な位相。</li>
                    <li><strong>分離性質</strong>：全ての距離空間は T4 （正規空間）であり、非常に素直な構造を持つ。</li>
                    <li>距離位相は開球を開基とする位相であり、距離を一様に比較できれば位相は一致する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
