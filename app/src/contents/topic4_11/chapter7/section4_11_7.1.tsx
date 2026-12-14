import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_1 } from '../figures/Figures';

export default function FunctionFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第1章で定義した超越次数は、幾何学では図形の次元を測る量になります。曲線上の関数の体は超越次数 <InlineMath math="1" /> で、曲面なら <InlineMath math="2" /> です。</p>

            <p className="leading-relaxed">この章では超越拡大の理論の応用を扱います。この節では <InlineMath math="k" /> を代数閉体とし、多項式の零点が定める図形と、その上の関数の体を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">関数体と次元</h2>

            <ContentBox type="definition" title="Definition 7.1-1 (代数多様体と関数体)">
                <p><InlineMath math="\mathfrak{p}" /> を多項式環 <InlineMath math="k[x_1, \ldots, x_n]" /> の素イデアルとする。<InlineMath math="\mathfrak{p}" /> の共通零点の集合 <InlineMath math="V \subset k^n" /> と <InlineMath math="\mathfrak{p}" /> の組を<b>アフィン代数多様体（affine variety）</b>という。整域 <InlineMath math="k[V] = k[x_1, \ldots, x_n]/\mathfrak{p}" /> を<b>座標環</b>、その商体 <InlineMath math="k(V)" /> を<b>関数体（function field）</b>という。次の超越次数を <InlineMath math="V" /> の<b>次元</b>といい、<InlineMath math="\dim V" /> と書く。</p>
                <BlockMath math="\dim V = \mathrm{trdeg}_k \, k(V)" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (直線と放物線と尖点曲線)">
                <p>(1) <InlineMath math="\mathfrak{p} = 0" /> なら <InlineMath math="V = k^n" />、<InlineMath math="k(V) = k(x_1, \ldots, x_n)" /> で、次元は <InlineMath math="n" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathfrak{p} = (y - x^2)" /> では <InlineMath math="k[V] \cong k[x]" /> で、次元は <InlineMath math="1" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathfrak{p} = (y^2 - x^3)" /> では、<InlineMath math="x = t^2" />、<InlineMath math="y = t^3" /> により <InlineMath math="k[V] \cong k[t^2, t^3]" /> で、<InlineMath math="k(V) = k(t)" /> である。</p>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<>放物線と尖点曲線。尖点をもつ曲線も、関数体は有理関数体である。</>}>
                <Fig7_1_1 />
            </Figure>

            <p className="leading-relaxed">超越次数を次元と定義したからには、直観と合うことを確かめる必要があります。<InlineMath math="n" /> 次元の空間の中で、方程式 1 本で定まる図形は <InlineMath math="n - 1" /> 次元になるはずです。</p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (超曲面の次元)">
                <p><InlineMath math="f \in k[x_1, \ldots, x_n]" /> を定数でない既約多項式とし、<InlineMath math="V" /> を <InlineMath math="(f)" /> が定める超曲面とする。このとき <InlineMath math="\dim V = n - 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>番号をつけ替えて、<InlineMath math="f" /> に <InlineMath math="x_n" /> が現れるとする。<InlineMath math="x_1, \ldots, x_{n-1}" /> のみの <InlineMath math="0" /> でない多項式は <InlineMath math="x_n" /> に関する次数が <InlineMath math="0" /> なので、<InlineMath math="f" /> の倍数でない。よって <InlineMath math="x_1, \ldots, x_{n-1}" /> の像は代数的独立である。<InlineMath math="x_n" /> の像は、<InlineMath math="f" /> によりそれらの上で代数的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">もう 1 つの直観は、真に小さい部分の次元は真に小さい、ということです。既約性がこの性質を支えます。</p>

            <ContentBox type="theorem" title="Theorem 7.1-2 (次元の単調性)">
                <p>素イデアル <InlineMath math="\mathfrak{p} \subsetneq \mathfrak{p}'" /> に対して、対応する多様体を <InlineMath math="V, V'" /> とすると <InlineMath math="\dim V' < \dim V" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A = k[V]" />、<InlineMath math="\mathfrak{q} = \mathfrak{p}'/\mathfrak{p} \neq 0" />、<InlineMath math="B = A/\mathfrak{q}" />、<InlineMath math="d = \dim V'" /> とする。<InlineMath math="y_1, \ldots, y_d \in A" /> を、像が <InlineMath math="B" /> の商体の超越基底となるようにとる。<InlineMath math="y_i" /> は代数的独立なので <InlineMath math="\dim V \geq d" /> である。</p>
                <p className="mt-2"><InlineMath math="\dim V = d" /> と仮定する。<InlineMath math="S = k[y_1, \ldots, y_d] \setminus \lbrace 0 \rbrace" /> は <InlineMath math="\mathfrak{q}" /> と交わらない。局所化 <InlineMath math="S^{-1} A" /> は、体 <InlineMath math="k(y)" /> 上代数的な元で生成される整域なので、体である。<InlineMath math="S^{-1} \mathfrak{q}" /> はその真のイデアルなので <InlineMath math="0" /> となり、<InlineMath math="\mathfrak{q} = 0" /> で矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">単調性から、次元 <InlineMath math="0" /> の多様体がどんなものかが決まります。</p>

            <ContentBox type="example" title="Example 7.1-2 (次元 0 の多様体)">
                <p><InlineMath math="\dim V = 0" /> なら <InlineMath math="k[V]" /> は <InlineMath math="k" /> 上代数的な整域なので体であり、<InlineMath math="k" /> が代数閉体だから <InlineMath math="k[V] = k" /> である。<InlineMath math="x_i" /> の像を <InlineMath math="a_i" /> とすると <InlineMath math="\mathfrak{p} = (x_1 - a_1, \ldots, x_n - a_n)" /> で、<InlineMath math="V" /> は 1 点である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有理多様体と双有理同値</h2>

            <p className="leading-relaxed">関数体は、図形の開いた部分の情報しか見ていません。そのため、関数体が同型な多様体は、「ほとんどの点で」同じ形をしています。この関係に名前を付けます。</p>

            <ContentBox type="definition" title="Definition 7.1-2 (双有理同値と有理多様体)">
                <p><InlineMath math="k(V)" /> と <InlineMath math="k(W)" /> が <InlineMath math="k" /> 上同型のとき、<InlineMath math="V" /> と <InlineMath math="W" /> は<b>双有理同値</b>であるという。<InlineMath math="k(V)" /> が <InlineMath math="k" /> の純超越拡大のとき、<InlineMath math="V" /> を<b>有理多様体（rational variety）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-3 (有理曲線)">
                <p>尖点曲線 <InlineMath math="y^2 = x^3" /> は <InlineMath math="k(V) = k(t)" />（<InlineMath math="t = y/x" />）なので有理曲線である。円 <InlineMath math="x^2 + y^2 = 1" />（標数は <InlineMath math="2" /> でない）も、§1.4 の媒介変数表示により有理曲線である。</p>
            </ContentBox>

            <p className="leading-relaxed">体の理論から、多様体の形についての結論が得られます。標数 <InlineMath math="0" /> では原始元定理が使えるので、どの多様体も超曲面と双有理同値です。</p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (超曲面モデル)">
                <p><InlineMath math="k" /> の標数が <InlineMath math="0" /> で <InlineMath math="\dim V = d" /> ならば、<InlineMath math="V" /> は <InlineMath math="k^{d+1}" /> の超曲面と双有理同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k(V)" /> の超越基底 <InlineMath math="t_1, \ldots, t_d" /> をとる。<InlineMath math="k(V)" /> は <InlineMath math="k(t_1, \ldots, t_d)" /> の有限次分離拡大なので、原始元定理により <InlineMath math="k(V) = k(t_1, \ldots, t_d, y)" /> となる。<InlineMath math="y" /> の最小多項式の分母を払った既約多項式が定める超曲面の関数体は <InlineMath math="k(V)" /> と同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果により、双有理幾何では超曲面を調べれば十分な場合があります。方程式と幾何の対応について補足します。</p>

            <ContentBox type="remark" title="零点定理と幾何との対応">
                <p>ここでは証明しませんが、代数閉体ではヒルベルトの零点定理により、<InlineMath math="V" /> 上で消える多項式の全体はちょうど <InlineMath math="\mathfrak{p}" /> になります。そのため点の集合と素イデアルは 1 対 1 に対応します。上の定理はイデアルの言葉だけで証明できることに注意してください。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、超越次数が次元としてふるまうことを確かめました。次の節では、超越次数 <InlineMath math="1" /> の場合に、中間体の形を決定します。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>関数体は座標環の商体で、次元はその超越次数である。</li>
                    <li>超曲面の次元は <InlineMath math="n - 1" /> で、真の部分多様体は次元が小さい。</li>
                    <li>関数体が同型な多様体を双有理同値という。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
