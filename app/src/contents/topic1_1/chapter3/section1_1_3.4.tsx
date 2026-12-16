import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig3_4_1 } from '../figures/Figures';

export default function SolutionExistence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            {/* Intro */}
            <p>
                連立方程式は必ずしも「ただ一つの解」を持つわけではありません。
                「解が存在しない」場合や、「無数の解が存在する」場合もあります。
                これらのケースを行列の<strong>階数（rank）</strong>という概念を使って整理・判定する定理（ルシェ＝カペリの定理）を学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 階数（Rank）
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">階数（Rank）</h2>

            {/* Definition 3.4-1 */}
            <p className="leading-relaxed">3本の式があっても、そのうち1本がほかの2本から導けるなら、実質的な条件は2つしかありません。見かけの本数ではなく、本当に効いている条件の数を表すのが階数です。階段形に変形したときに残る行の数として定義します。</p>

            <ContentBox type="definition" title="Definition 3.4-1 （階数）">
                <p>
                    行列 <InlineMath math="A" /> を行基本変形によって行階段形に変形したとき、
                    その<strong>主成分（0でない成分）を持つ行の数（非零行の数）</strong>を行列 <InlineMath math="A" /> の<strong>階数</strong>（rank）といい、
                    <InlineMath math="\mathrm{rank}(A)" /> または <InlineMath math="\mathrm{rk}(A)" /> と表す。
                </p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    ※ 行階段形そのものは変形の手順によって異なりうるが、非零行の数は手順によらない。
                    実際、行階段形の各行を主成分で割り、主成分の上の成分を第3種の変形で消すと、非零行の数を変えずに簡約行階段形になる。
                    Theorem 3.2-1 より、この簡約行階段形は <InlineMath math="A" /> だけで決まるので、非零行の数も <InlineMath math="A" /> だけで決まる。
                </p>
            </ContentBox>

            {/* Example 3.4-1 */}
            <ContentBox type="example" title="Example 3.4-1 （階数の計算）">
                <p>次の行列の階数を求めよ。</p>
                <BlockMath math="A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 3 & 6 & 9 \end{pmatrix}" />
                <p className="font-bold mt-4">解．</p>
                <p>行基本変形を行う。</p>
                <BlockMath math="\begin{pmatrix} 1 & 2 & 3 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix} \quad (R_2-2R_1, R_3-3R_1)" />
                <p>
                    非零行は1つだけなので、<InlineMath math="\mathrm{rank}(A) = 1" />。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 解の存在条件
            ────────────────────────────── */}
            <p className="leading-relaxed">簡約行階段形が1通りに定まるので、この定義は変形の手順によらず意味をもちます。階数は、行の個数も列の個数も超えません。次に、この数を使って方程式の解の様子を分類します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">解の存在と一意性</h2>

            <p className="leading-relaxed">解の集合がどうなるかは、実際に解ききる前に、階段形の形を見るだけでわかります。</p>

            <p>
                連立方程式 <InlineMath math="Ax=b" /> の解の様子は、係数行列 <InlineMath math="A" /> と拡大係数行列 <InlineMath math="[A|b]" /> の階数を比較することで完全に分類できます。
            </p>

            {/* Theorem 3.4-1 */}
            <ContentBox type="theorem" title="Theorem 3.4-1 （ルシェ＝カペリの定理）">
                <p>
                    未知数 <InlineMath math="n" /> 個の連立1次方程式 <InlineMath math="A\mathbf{x} = \mathbf{b}" /> について、次の3つが成り立つ。各項目の解の様子は、それぞれの右の階数の条件と同値である。
                </p>
                <ol className="list-decimal list-inside mt-2 space-y-2">
                    <li>
                        <strong>解が存在しない（不能）</strong>
                        <BlockMath math="\mathrm{rank}(A) < \mathrm{rank}([A \mid \mathbf{b}])" />
                    </li>
                    <li>
                        <strong>解が一意に存在する（一意解）</strong>
                        <BlockMath math="\mathrm{rank}(A) = \mathrm{rank}([A \mid \mathbf{b}]) = n" />
                    </li>
                    <li>
                        <strong>解が無数に存在する（不定）</strong>
                        <BlockMath math="\mathrm{rank}(A) = \mathrm{rank}([A \mid \mathbf{b}]) < n" />
                        このとき、自由度（任意定数の数）は <InlineMath math="n - \mathrm{rank}(A)" /> となる。
                    </li>
                </ol>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    拡大係数行列 <InlineMath math="[A \mid \mathbf{b}]" /> を簡約行階段形 <InlineMath math="[R \mid \mathbf{c}]" /> に変形する。
                    Theorem 3.2-1 の証明の準備で述べたとおり、同じ変形で <InlineMath math="A" /> は <InlineMath math="R" /> に変わり、<InlineMath math="R" /> も簡約行階段形である。
                    <InlineMath math="r = \mathrm{rank}(A)" /> を <InlineMath math="R" /> の非零行の数とする。Proposition 3.2-1 より、<InlineMath math="A\mathbf{x} = \mathbf{b}" /> と <InlineMath math="R\mathbf{x} = \mathbf{c}" /> の解集合は等しい。
                </p>
                <p className="mt-2">
                    <InlineMath math="[R \mid \mathbf{c}]" /> の非零行は、<InlineMath math="R" /> の非零行 <InlineMath math="r" /> 本と、<InlineMath math="R" /> の部分が零で <InlineMath math="c_i \neq 0" /> となる行からなる。
                    後者は、簡約行階段形では主成分が最後の列にある行なので、あっても1本だけである（第 <InlineMath math="r+1" /> 行で、その主成分は <InlineMath math="1" />）。
                    よって <InlineMath math="\mathrm{rank}([A \mid \mathbf{b}])" /> は <InlineMath math="r" /> か <InlineMath math="r + 1" /> であり、<InlineMath math="r + 1" /> になるのは、式 <InlineMath math="0x_1 + \cdots + 0x_n = 1" /> を表す行があるときに限る。
                </p>
                <p className="mt-2">
                    <strong>(a) <InlineMath math="\mathrm{rank}(A) < \mathrm{rank}([A \mid \mathbf{b}])" /> のとき.</strong> 上の行が表す式はどんな <InlineMath math="\mathbf{x}" /> でも成り立たないので、解は存在しない。
                </p>
                <p className="mt-2">
                    <strong>(b) <InlineMath math="\mathrm{rank}(A) = \mathrm{rank}([A \mid \mathbf{b}]) = r" /> のとき.</strong> <InlineMath math="R\mathbf{x} = \mathbf{c}" /> の式は、主成分をもつ <InlineMath math="r" /> 本と、<InlineMath math="0 = 0" /> の式だけである。
                    主成分が第 <InlineMath math="q_1, \ldots, q_r" /> 列にあるとし、残りの <InlineMath math="n - r" /> 個の未知数（自由変数）に任意の値を与える。
                    第 <InlineMath math="i" /> 行の式は、<InlineMath math="x_{q_i}" /> を係数 <InlineMath math="1" /> で含み、他の主成分の未知数を含まない（簡約行階段形の条件）ので、<InlineMath math="x_{q_i} = c_i - (\text{自由変数の1次式})" /> の形にただ一通りに解ける。
                    よって、自由変数の値の選び方ごとに解がちょうど1つ定まり、解はすべてこうして得られる。
                    <InlineMath math="r = n" /> なら自由変数がないので解はただ一つであり、<InlineMath math="r < n" /> なら自由変数 <InlineMath math="x_k" /> の値を変えると第 <InlineMath math="k" /> 成分の違う解が得られるので、解は無数にあり、任意に選べる値は <InlineMath math="n - r" /> 個である。
                </p>
                <p className="mt-2">
                    (a)、(b) の条件はすべての場合を尽くし、互いに重ならない。解の様子も「なし」「ただ一つ」「無数」で互いに重ならないので、各項目の解の様子と階数の条件は同値である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>2元連立1次方程式の解の個数。2直線が1点で交われば解は1つ、平行ならば解なし、一致すれば解は無数にある。</>}>
                <Fig3_4_1 />
            </Figure>

            <p className="leading-relaxed">定理の条件は、拡大係数行列を階段形にすれば、まとめて読み取れます。左側がすべて <InlineMath math="0" /> なのに右端が <InlineMath math="0" /> でない行が現れれば、解はありません。そうでなければ、未知数の個数から階数を引いた数だけの自由な変数が残ります。</p>

            <p className="leading-relaxed">3つの場合を、具体的な連立方程式で確かめます。</p>

            {/* Example 3.4-2: No Solution */}
            <ContentBox type="example" title="Example 3.4-2 （不能：解が存在しない場合）">
                <p>次の連立方程式を解け。</p>
                <BlockMath math="\begin{cases} x + y = 1 \\ x + y = 2 \end{cases}" />
                <p className="font-bold mt-4">解．</p>
                <p>拡大係数行列を行基本変形する。</p>
                <BlockMath math="\begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 2 \end{pmatrix} \xrightarrow{R_2 - R_1} \begin{pmatrix} 1 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}" />
                <p>
                    <InlineMath math="A" /> の階数は <InlineMath math="\mathrm{rank}(A) = 1" />。
                    拡大係数行列 <InlineMath math="[A|b]" /> の階数は <InlineMath math="\mathrm{rank}([A|b]) = 2" />。
                    <br />
                    <InlineMath math="\mathrm{rank}(A) < \mathrm{rank}([A|b])" /> となるため、この方程式の解は存在しない（不能）。
                    <br />
                    （第2行目が <InlineMath math="0x + 0y = 1" /> という矛盾を表している）
                </p>
            </ContentBox>

            {/* Example 3.4-3: Unique Solution */}
            <ContentBox type="example" title="Example 3.4-3 （一意解：ただ一つの解が存在する場合）">
                <p>次の連立方程式を解け。</p>
                <BlockMath math="\begin{cases} x + y = 3 \\ x - y = 1 \end{cases}" />
                <p className="font-bold mt-4">解．</p>
                <p>拡大係数行列を行基本変形する。</p>
                <BlockMath math="
                    \begin{aligned}
                    \begin{pmatrix} 1 & 1 & 3 \\ 1 & -1 & 1 \end{pmatrix}
                    &\xrightarrow{R_2 - R_1} \begin{pmatrix} 1 & 1 & 3 \\ 0 & -2 & -2 \end{pmatrix} \\
                    &\xrightarrow{-\frac{1}{2}R_2} \begin{pmatrix} 1 & 1 & 3 \\ 0 & 1 & 1 \end{pmatrix}
                    \end{aligned}
                " />
                <p>
                    <InlineMath math="\mathrm{rank}(A) = 2, \mathrm{rank}([A|b]) = 2" />。
                    未知数の数 <InlineMath math="n=2" /> と一致するため、解はただ一つ存在する。
                    後退代入により、<InlineMath math="y=1" />。これより <InlineMath math="x+1=3 \Rightarrow x=2" />。
                    <br />
                    よって、<InlineMath math="(x, y) = (2, 1)" />。
                </p>
            </ContentBox>

            {/* Example 3.4-4: Infinite Solutions */}
            <ContentBox type="example" title="Example 3.4-4 （不定：無数の解が存在する場合）">
                <p>次の連立方程式を解け。</p>
                <BlockMath math="\begin{cases} x + y + z = 3 \\ x - y + z = 1 \end{cases}" />
                <p className="font-bold mt-4">解．</p>
                <p>拡大係数行列を行基本変形する。</p>
                <BlockMath math="
                    \begin{aligned}
                    \begin{pmatrix} 1 & 1 & 1 & 3 \\ 1 & -1 & 1 & 1 \end{pmatrix}
                    &\xrightarrow{R_2 - R_1} \begin{pmatrix} 1 & 1 & 1 & 3 \\ 0 & -2 & 0 & -2 \end{pmatrix} \\
                    &\xrightarrow{-\frac{1}{2}R_2} \begin{pmatrix} 1 & 1 & 1 & 3 \\ 0 & 1 & 0 & 1 \end{pmatrix}
                    \end{aligned}
                " />
                <p>
                    <InlineMath math="\mathrm{rank}(A) = 2, \mathrm{rank}([A|b]) = 2" />。
                    未知数の数 <InlineMath math="n=3" /> に対し、<InlineMath math="2 < 3" /> なので<strong>不定</strong>（解は無数に存在）。
                    自由度は <InlineMath math="3 - 2 = 1" />。
                </p>
                <p className="mt-2">
                    変形後の第2式より <InlineMath math="y = 1" />。
                    第1式は <InlineMath math="x + 1 + z = 3 \Rightarrow x = 2 - z" />。
                    <br />
                    任意定数 <InlineMath math="t" /> を用いて <InlineMath math="z = t" /> とおくと、次のようになる。
                </p>
                <BlockMath math="\begin{pmatrix} x \\ y \\ z \end{pmatrix} = \begin{pmatrix} 2-t \\ 1 \\ t \end{pmatrix} = \begin{pmatrix} 2 \\ 1 \\ 0 \end{pmatrix} + t\begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix}" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <p className="leading-relaxed">連立1次方程式の解は、存在しないか、ただ1つか、無数にあるかのいずれかです。ちょうど2個や3個になることはありません。この章の結果は、ベクトルの一次独立の判定にもそのまま使えます。その橋渡しになるのが、定数項がすべて <InlineMath math="0" /> の方程式です。</p>

            <ContentBox type="remark" title="同次方程式と一次独立">
                <p>
                    定数項がすべて <InlineMath math="0" /> の方程式 <InlineMath math="A\mathbf{x} = \mathbf{0}" /> を<strong>同次方程式</strong>（斉次（せいじ）方程式）といいます。
                    これは <InlineMath math="\mathbf{x} = \mathbf{0}" /> という解を必ずもつので、Theorem 3.4-1 の (1) は起こらず、解がただ一つ（<InlineMath math="\mathbf{x} = \mathbf{0}" /> だけ）か無数にあるかのどちらかです。
                    前者は <InlineMath math="\mathrm{rank}(A) = n" /> のときに限ります。
                </p>
                <p>
                    <InlineMath math="A" /> の列を <InlineMath math="\mathbf{a}_1, \ldots, \mathbf{a}_n" /> とすると、<InlineMath math="A\mathbf{x} = x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n" /> です。
                    したがって、<InlineMath math="\mathbf{a}_1, \ldots, \mathbf{a}_n" /> が一次独立であること（Definition 1.4-1）は、<InlineMath math="\mathrm{rank}(A) = n" /> と同値です。
                </p>
            </ContentBox>

            <p className="leading-relaxed">次章では、正方行列に対して1つの数を対応させる行列式を学び、解がただ一つに決まるかどうかを、別の角度から判定できるようにします。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>階数（Rank）</strong>: 階段行列にしたときの非零行の数。</li>
                    <li><strong>ルシェ＝カペリの定理</strong>:
                        <ul className="list-disc list-inside ml-4">
                            <li>階数にズレがあれば解なし。</li>
                            <li>階数が一致し、未知数より少なければ解は無数（自由度 <InlineMath math="n-\mathrm{rank}" />）。</li>
                            <li>階数が一致し、未知数と同じなら一意解。</li>
                        </ul>
                    </li>
                </ul>
            </ContentBox>
        </section>
    );
}
