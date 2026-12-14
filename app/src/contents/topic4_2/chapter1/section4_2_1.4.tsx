import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_4_3 } from '../figures/Figures';

export default function MultivaluedFunctionsAndBranches() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">対数や平方根は、接続の道筋によって値が変わります。本節では、このような「多価関数」の扱い方を整理し、一価な関数を取り出すための分枝、分枝点、分枝切断を説明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">接続の結果が道筋に依存することは、欠陥ではなく、関数そのものがもつ構造です。その構造を言葉にしておくと、計算の場面で値を取り違えることを防げます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">多価関数と分枝</h2>
            <p className="leading-relaxed">「値がいくつもある関数」は、写像としての関数ではありません。解析接続の言葉を使うと、正確に述べられます。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (多価関数と分枝)">
                <p>1つの関数要素から曲線に沿う解析接続で得られる関数要素の全体を<b>大域解析関数（global analytic function）</b>、通称<b>多価関数（multivalued function）</b>という。この族に属する要素 <InlineMath math="(f, U)" /> を、<InlineMath math="U" /> 上の<b>分枝（branch）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (対数の分枝)">
                <p>主値 <InlineMath math="\mathrm{Log}\,z" /> を切れ目のある平面 <InlineMath math="\mathbb{C} \setminus (-\infty, 0]" /> で考えた要素から出発すると、得られる大域解析関数が <InlineMath math="\log z" /> である。同じ領域上の分枝は <InlineMath math="\mathrm{Log}\,z + 2\pi ik" />（<InlineMath math="k" /> は整数）の無限個ある。</p>
            </ContentBox>
            <p className="leading-relaxed">分枝がいつ領域全体で定義できるかは、領域の形で決まります。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (単連結領域での対数)">
                <p><InlineMath math="U" /> を <InlineMath math="0" /> を含まない単連結領域とする。<InlineMath math="U" /> 上に正則関数 <InlineMath math="L" /> で</p>
                <BlockMath math="e^{L(z)} = z" />
                <p>を満たすものが存在し、そのような <InlineMath math="L" /> は定数 <InlineMath math="2\pi ik" /> の差を除いて一意である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="1/z" /> は <InlineMath math="U" /> で正則なので、単連結領域のコーシーの積分定理より原始関数 <InlineMath math="L" /> をもつ。<InlineMath math="(ze^{-L})' = e^{-L}(1 - zL') = 0" /> だから <InlineMath math="ze^{-L}" /> は定数で、<InlineMath math="L" /> に定数を加えて <InlineMath math="1" /> にできる。2つの解 <InlineMath math="L_1, L_2" /> の差は <InlineMath math="e^{L_1 - L_2} = 1" /> より <InlineMath math="2\pi i\mathbb{Z}" /> に値をとる連続関数で、定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">べき関数は対数を通して定義されます。<InlineMath math="z^\alpha = e^{\alpha L(z)}" /> の値の種類は、指数 <InlineMath math="\alpha" /> の性質で決まります。</p>

            <ContentBox type="example" title="Example 1.4-2 (べき関数の分枝の個数)">
                <p>原点を一周すると <InlineMath math="L" /> は <InlineMath math="L + 2\pi i" /> になるので、<InlineMath math="z^\alpha" /> は <InlineMath math="e^{2\pi i\alpha}" /> 倍になる。<InlineMath math="\alpha" /> が整数なら一価である。<InlineMath math="\alpha = p/q" />（既約、<InlineMath math="q \ge 2" />）なら分枝は <InlineMath math="q" /> 個である。<InlineMath math="\alpha" /> が有理数でなければ分枝は無限個ある。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">分枝が存在するかどうかは、定義域の中に、特定の点を一周する曲線があるかどうかと関わっています。そこで、周回の中心となる点に注目します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">分枝点</h2>
            <p className="leading-relaxed">一周すると別の分枝に移る点には、名前が付いています。</p>

            <ContentBox type="definition" title="Definition 1.4-2 (分枝点)">
                <p>点 <InlineMath math="a" /> のまわりの穴あき円板 <InlineMath math="\Delta^* = \{0 < |z - a| < r\}" /> 内のどの曲線に沿っても接続できる要素を考える。円周を1周した結果が元と異なるとき、<InlineMath math="a" /> を<b>分枝点（branch point）</b>という。何周かして初めて元に戻るとき、その最小の回数 <InlineMath math="n" /> を用いて<b>位数 <InlineMath math="n - 1" /> の代数分枝点</b>という。何周しても戻らないとき<b>対数分枝点</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-3 (代表的な分枝点)">
                <p><InlineMath math="\sqrt{z}" /> は2周で元に戻るので、原点は代数分枝点である。<InlineMath math="\log z" /> は <InlineMath math="n" /> 周で <InlineMath math="2\pi in" /> 増えるので、原点は対数分枝点である。<InlineMath math="\sqrt{z(z-1)}" /> は <InlineMath math="0" /> と <InlineMath math="1" /> を分枝点にもつが、両方を囲む大きな円を1周すると符号が2回変わり、元に戻る。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<><InlineMath math="\sqrt{z(z-1)}" /> の分枝点 0、1 のまわりの閉曲線。</>}>
                <Fig1_4_3 />
            </Figure>
            <p className="leading-relaxed">代数分枝点の近くは、変数変換で一価にできます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (ピュイズー展開)">
                <p><InlineMath math="a" /> が Definition 1.4-2 の分枝点で <InlineMath math="n" /> 周で元に戻るとする。このとき、穴あき円板上の正則関数 <InlineMath math="g" /> があって、分枝は</p>
                <BlockMath math="f(z) = g((z - a)^{1/n})" />
                <p>と表される。したがって次の級数に展開できる。</p>
                <BlockMath math="f(z) = \sum_{k=-\infty}^{\infty} c_k (z - a)^{k/n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="z = a + \zeta^n" />、<InlineMath math="0 < |\zeta| < r^{1/n}" /> とおく。<InlineMath math="\zeta" /> の曲線に対応する <InlineMath math="z" /> の曲線に沿って <InlineMath math="f" /> を接続する。<InlineMath math="\zeta" /> が原点を1周すると <InlineMath math="z" /> は <InlineMath math="n" /> 周するので、結果は元に戻る。<InlineMath math="\zeta" /> の穴あき円板の閉曲線は、円周を何周かするものに連続変形でき、接続は区間ごとに局所的に定まるから、<InlineMath math="g(\zeta) = f(a + \zeta^n)" /> は一価な正則関数になる。<InlineMath math="g" /> をローラン展開し、<InlineMath math="\zeta = (z-a)^{1/n}" /> を代入すれば級数を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">負のべきが有限個なら、<InlineMath math="a" /> での値（有限または無限大）が定まります。第3章では、このような点を曲面に付け加えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">分枝点の性質を理解したら、実際の積分や評価で使える一価の関数を用意します。そのための手段が切断です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">分枝切断</h2>
            <p className="leading-relaxed">実際の計算では、平面に切れ目を入れて分枝を固定します。</p>

            <ContentBox type="definition" title="Definition 1.4-3 (分枝切断)">
                <p>分枝が一価な正則関数として定まるように平面から取り除く曲線を<b>分枝切断（branch cut）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-4 (主値の切断)">
                <p><InlineMath math="\mathrm{Log}\,z" /> と <InlineMath math="\sqrt{z}" /> の主値は、負の実軸 <InlineMath math="(-\infty, 0]" /> を分枝切断としている。切断の上側と下側で、<InlineMath math="\mathrm{Log}" /> の値は <InlineMath math="2\pi i" /> だけ異なり、<InlineMath math="\sqrt{z}" /> は符号が異なる。</p>
            </ContentBox>
            <p className="leading-relaxed">分枝点が複数あるときは、分枝点どうしを結ぶ切断が使えます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (2つの分枝点を結ぶ切断)">
                <p><InlineMath math="\mathbb{C} \setminus [-1, 1]" /> 上に、正則関数 <InlineMath math="w" /> で</p>
                <BlockMath math="w(z)^2 = z^2 - 1" />
                <p>を満たすものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mu(z) = (z-1)/(z+1)" /> とおく。<InlineMath math="\mu(z)" /> が <InlineMath math="0" /> 以下の実数になるのは <InlineMath math="z \in (-1, 1]" /> のときに限る。よって <InlineMath math="z \notin [-1,1]" /> では <InlineMath math="\mu(z) \notin (-\infty, 0]" /> で、主値の平方根 <InlineMath math="\sqrt{\mu(z)}" /> は正則である。<InlineMath math="w(z) = (z+1)\sqrt{\mu(z)}" /> とすれば <InlineMath math="w^2 = (z+1)^2\mu(z) = z^2 - 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\mathbb{C} \setminus [-1,1]" /> は単連結ではありません。それでも分枝がとれるのは、切断を一周する曲線が2つの分枝点を同時に回るからです。</p>

            <ContentBox type="remark" title="切断は人工的な線">
                <p>分枝切断の位置は自由に選べます。負の実軸の代わりに虚軸の下半分を切っても同じように分枝が作れます。関数そのものが不連続なのではなく、一価にするために私たちが線を引いているのです。この不自然さを取り除くには、定義域の側を作り直すのが自然です。それがリーマン面の考え方です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>多価関数は解析接続で得られる関数要素の全体で、分枝はその一価な代表である（Definition 1.4-1）。</li>
                    <li><InlineMath math="0" /> を含まない単連結領域では対数の分枝がとれる（Proposition 1.4-1）。</li>
                    <li>代数分枝点の近くでは、分数べきの級数に展開できる（Theorem 1.4-1）。</li>
                    <li>分枝切断により <InlineMath math="\sqrt{z^2-1}" /> は <InlineMath math="\mathbb{C} \setminus [-1,1]" /> で一価になる（Proposition 1.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
