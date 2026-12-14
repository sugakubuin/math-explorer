import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_1 } from '../figures/Figures';

export default function TangentSpace() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">滑らかな曲線には、各点で接線が引けます。微分積分学では、接線は微分係数を使って定めました。代数幾何では極限が使えませんが、多項式の微分は形式的に計算できます。</p>

            <p className="leading-relaxed">しかも本質だけを取り出すと、極大イデアルを 2 乗で割った空間という、環だけの言葉で定義できます。これは「点で <InlineMath math="0" /> になる関数の 1 次の部分」を集めたもので、座標の取り方によりません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">接空間</h2>

            <ContentBox type="definition" title="Definition 4.2-1 (接空間)">
                <p>点 <InlineMath math="a \in X" /> の局所環の極大イデアル <InlineMath math="\mathfrak{m}" /> に対して、<InlineMath math="k" /> ベクトル空間 <InlineMath math="\mathfrak{m}/\mathfrak{m}^2" /> を<b>余接空間</b>、その双対空間を<b>接空間</b> <InlineMath math="T_a X" /> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (直線と座標軸の和)">
                <p><InlineMath math="\mathbb{A}^1" /> の原点では <InlineMath math="\mathfrak{m}/\mathfrak{m}^2 = (t)/(t^2)" /> は <InlineMath math="1" /> 次元である。<InlineMath math="V(x y)" /> の原点では <InlineMath math="x, y" /> の類が独立で、<InlineMath math="2" /> 次元である。</p>
            </ContentBox>

            <p className="leading-relaxed">抽象的な定義ですが、具体的な計算はヤコビ行列でできます。各方程式を点のまわりで展開して 1 次の項だけを残すと、接空間を定める連立 1 次方程式が得られます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (ヤコビ行列による記述)">
                <p><InlineMath math="X = V(f_1, \ldots, f_r) \subset \mathbb{A}^n" />、<InlineMath math="I(X) = (f_1, \ldots, f_r)" /> とし、<InlineMath math="a \in X" /> とする。<InlineMath math="T_a X" /> は次の空間と同型である。</p>
                <BlockMath math="\Big\{ v \in k^n \;\Big|\; \sum_j \frac{\partial f_i}{\partial x_j}(a) v_j = 0 \text{ for all } i \Big\}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathfrak{n} = (x_1 - a_1, \ldots, x_n - a_n)" /> とすると、<InlineMath math="\mathfrak{m}/\mathfrak{m}^2 \cong \mathfrak{n}/(\mathfrak{n}^2 + I(X))" /> である。<InlineMath math="g \mapsto (\partial g/\partial x_j (a))_j" /> により <InlineMath math="\mathfrak{n}/\mathfrak{n}^2 \cong k^n" /> である。<InlineMath math="g f_i" /> の 1 次の項は <InlineMath math="g(a) d f_i(a)" /> なので、<InlineMath math="I(X)" /> の像は <InlineMath math="d f_i(a)" /> たちが張る空間である。双対をとると、すべての <InlineMath math="d f_i(a)" /> を消すベクトルになる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理により、接空間の計算は線形代数の問題になります。滑らかな点と尖った点で、答えがどう違うかを見てください。</p>

            <ContentBox type="example" title="Example 4.2-2 (接空間の計算)">
                <p>(1) <InlineMath math="y - x^2 = 0" /> の点 <InlineMath math="(t, t^2)" /> では <InlineMath math="-2 t v_1 + v_2 = 0" /> なので、<InlineMath math="1" /> 次元（接線の方向）である。</p>
                <p className="mt-2">(2) <InlineMath math="y^2 - x^3 = 0" /> の原点では、すべての偏微分が <InlineMath math="0" /> で、<InlineMath math="2" /> 次元である。</p>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<>放物線の接空間は接線の方向の 1 次元、尖点曲線の原点では平面全体である。</>}>
                <Fig4_2_1 />
            </Figure>

            <p className="leading-relaxed">放物線では接空間は接線の方向の 1 次元でしたが、尖点では平面全体になりました。次元が跳ね上がることが、特異点の目印です。</p>

            <p className="leading-relaxed">ここで別の見方も紹介します。接ベクトルは、その方向への方向微分とみなせます。積の微分の法則を満たす線形写像として、特徴づけることができます。</p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (点における導分)">
                <p><InlineMath math="T_a X" /> は、<InlineMath math="k" /> 線形写像 <InlineMath math="D : \mathcal{O}_{X,a} \to k" /> で <InlineMath math="D(f g) = f(a) D(g) + g(a) D(f)" /> を満たすものの全体と同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>導分は定数を <InlineMath math="0" /> にし、<InlineMath math="\mathfrak{m}^2" /> を <InlineMath math="0" /> にするので、<InlineMath math="\mathfrak{m}/\mathfrak{m}^2" /> の線形形式を定める。逆に線形形式 <InlineMath math="\ell" /> に対し、<InlineMath math="D(f) = \ell (f - f(a) \bmod \mathfrak{m}^2)" /> とすると導分になる。2 つの対応は互いに逆である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射の微分</h2>

            <p className="leading-relaxed">接空間が定まれば、次は射の振る舞いです。多様体の間の射は関数を引き戻すので、1 次の部分の線形写像を引き起こします。多変数の微分積分におけるヤコビ行列にあたります。</p>

            <ContentBox type="definition" title="Definition 4.2-2 (射の微分)">
                <p>射 <InlineMath math="f : X \to Y" /> と <InlineMath math="a \in X" /> に対して、<InlineMath math="f^*" /> が定める <InlineMath math="\mathfrak{m}_{f(a)}/\mathfrak{m}_{f(a)}^2 \to \mathfrak{m}_a/\mathfrak{m}_a^2" /> の双対 <InlineMath math="d f_a : T_a X \to T_{f(a)} Y" /> を <InlineMath math="f" /> の<b>微分</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-3 (媒介変数表示の微分)">
                <p><InlineMath math="f : \mathbb{A}^1 \to V(y^2 - x^3)" />、<InlineMath math="t \mapsto (t^2, t^3)" /> の微分は、接ベクトル <InlineMath math="v" /> を <InlineMath math="(2 t v, 3 t^2 v)" /> に写す。<InlineMath math="t = 0" /> では零写像である。</p>
            </ContentBox>

            <p className="leading-relaxed">射を合成すると、微分も合成されます。これは連鎖律そのもので、同型な多様体の対応する点では、接空間の次元が等しいこともわかります。</p>

            <ContentBox type="proposition" title="Proposition 4.2-2 (連鎖律)">
                <p>射 <InlineMath math="f : X \to Y" />、<InlineMath math="g : Y \to Z" /> に対して、<InlineMath math="d (g \circ f)_a = d g_{f(a)} \circ d f_a" /> である。特に同型は接空間の同型を与える。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(g \circ f)^* = f^* \circ g^*" /> の双対をとればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">したがって接空間の次元は、埋め込み方によらない局所的な不変量です。この数がもつ幾何的な意味を述べておきます。</p>

            <ContentBox type="remark" title="接空間の次元と埋め込み">
                <p><InlineMath math="\dim T_a X" /> は、<InlineMath math="a" /> の近くで <InlineMath math="X" /> を閉部分集合として埋め込めるアフィン空間の最小の次元を表します。尖点は平面の中にしか埋め込めません。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、接空間を環の言葉で定義し、ヤコビ行列で計算しました。次の節では、接空間の次元を使って特異点を定義します。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="T_a X" /> は <InlineMath math="\mathfrak{m}/\mathfrak{m}^2" /> の双対空間である。</li>
                    <li>アフィンでは、ヤコビ行列の核として計算できる。</li>
                    <li>接空間は点での導分の全体と同型で、射は接空間の線形写像を引き起こす。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
