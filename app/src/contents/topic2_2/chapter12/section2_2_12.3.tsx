import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Section2_2_12_3() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                曲線の積分（線積分）の概念を一つ次元を上げて曲面に適用したものが<strong>面積分</strong>（Surface integral）です。
                線積分のときと同様、スカラー場の面積分（質量の計算など）とベクトル場の面積分（流体の流量など）の2種類が存在します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スカラー場の面積分</h2>

            <p>
                空間内に配置された曲面状の薄い板（例えば曲がった金属板）があり、その面密度（単位面積あたりの質量）が関数 <InlineMath math="f(x, y, z)" /> で与えられているとします。
                この板の総質量を求めるには、前章で導出した微小面積要素 <InlineMath math="dS" /> に密度 <InlineMath math="f" /> を掛けて、曲面全体で足し合わせます。
            </p>

            <ContentBox type="definition" title="Definition 12.3-1 (スカラー場の面積分)">
                <p>
                    <InlineMath math="S" /> をパラメータ領域 <InlineMath math="D" /> 上で <InlineMath math="\mathbf{r}(u, v)" /> と媒介変数表示された正則な曲面とし、<InlineMath math="f(x, y, z)" /> を <InlineMath math="S" /> 上で定義された連続なスカラー場とする。
                </p>
                <p className="mt-2">
                    このとき、<InlineMath math="f" /> の曲面 <InlineMath math="S" /> 上の<b>面積分</b>は、次のように定義し計算される：
                </p>
                <BlockMath math="\iint_S f(x, y, z) \, dS = \iint_D f(\mathbf{r}(u, v)) \|\mathbf{r}_u \times \mathbf{r}_v\| \, du \, dv" />
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    （※ <InlineMath math="f=1" /> とした場合、右辺はまさに前章 Definition 11.3-3 の「曲面積」を求める式に一致する。）
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.3-1 (球面上の面積分)">
                <p>単位球面 <InlineMath math="\boldsymbol{r}(\theta, \phi) = (\sin\phi\cos\theta, \sin\phi\sin\theta, \cos\phi)" /> 上で <InlineMath math="f = z^2" /> を積分する。<InlineMath math="\|\boldsymbol{r}_\phi \times \boldsymbol{r}_\theta\| = \sin\phi" /> であるから</p>
                <BlockMath math="\iint_S z^2\,dS = \int_0^{2\pi}\!\!\int_0^\pi\cos^2\phi\,\sin\phi\,d\phi\,d\theta = 2\pi \cdot \frac{2}{3} = \frac{4\pi}{3}" />
                <p className="mt-2">である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベクトル場の面積分（流束）</h2>

            <p>
                物理学的に圧倒的に重要なのがベクトル場の面積分です。
                例えば、空間を流れる流体（水や空気など）の速度ベクトル場を <InlineMath math="\mathbf{v}(x, y, z)" /> とします。空間内に仮想的な「網（曲面）」を固定したとき、単位時間あたりにこの網を突き抜けて流れる水の総量（体積）はどのように計算できるでしょうか。
            </p>
            <p>
                網の表面に平行な流れは網を通り抜けません。通り抜ける量に寄与するのは、網に対して<strong>垂直な成分（法線成分）</strong>だけです。したがって、速度ベクトル <InlineMath math="\mathbf{v}" /> と曲面の単位法線ベクトル <InlineMath math="\mathbf{n}" /> の内積をとる必要があります。
            </p>

            <ContentBox type="definition" title="Definition 12.3-2 (ベクトル場の面積分・流束)">
                <p>
                    <InlineMath math="S" /> を、各点で表と裏（向き）が指定できる（すなわち<b>単位法線ベクトル場 <InlineMath math="\mathbf{n}" /></b> が連続的に選べる）向き付け可能な曲面とする。
                    <InlineMath math="\mathbf{F}" /> を <InlineMath math="S" /> 上の連続なベクトル場とする。
                </p>
                <p className="mt-2">
                    <InlineMath math="\mathbf{F}" /> の法線成分 <InlineMath math="\mathbf{F} \cdot \mathbf{n}" /> をスカラー関数とみなし、これを <InlineMath math="S" /> 上で面積分したものを、ベクトル場 <InlineMath math="\mathbf{F}" /> の曲面 <InlineMath math="S" /> を貫く<b>面積分</b>、あるいは<b>流束</b>（Flux：フラックス）と呼び、次のように表す：
                </p>
                <BlockMath math="\iint_S \mathbf{F} \cdot d\mathbf{S} = \iint_S (\mathbf{F} \cdot \mathbf{n}) \, dS" />
                <p className="mt-2">
                    ここで <InlineMath math="d\mathbf{S} = \mathbf{n} \, dS" /> を<b>ベクトル面積要素</b>（有向面積素）と呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.3-2 (球面を貫く流束)">
                <p><InlineMath math="\boldsymbol{F} = (x, y, z)" /> の、半径 <InlineMath math="R" /> の球面を外向きに貫く流束を求める。外向き単位法線は <InlineMath math="\boldsymbol{n} = \dfrac{(x,y,z)}{R}" /> であるから、球面上で <InlineMath math="\boldsymbol{F} \cdot \boldsymbol{n} = \dfrac{x^2 + y^2 + z^2}{R} = R" /> は一定である。よって流束は <InlineMath math="R \cdot \text{（球面の面積）} = R \cdot 4\pi R^2 = 4\pi R^3" /> である。</p>
            </ContentBox>

            <p>
                流束は、パラメータ表示を用いると、法線ベクトルの規格化が約分されて簡単になります。この計算法を命題としてまとめます。
            </p>

            <ContentBox type="proposition" title="Proposition 12.3-1 (流束のパラメータ表示による計算)">
                <p><InlineMath math="S" /> を正則なパラメータ曲面 <InlineMath math="\boldsymbol{r}: D \to \mathbb{R}^3" /> で表され、向きが <InlineMath math="\boldsymbol{r}_u \times \boldsymbol{r}_v" /> の向きに一致するとき、</p>
                <BlockMath math="\iint_S\boldsymbol{F} \cdot d\boldsymbol{S} = \iint_D\boldsymbol{F}(\boldsymbol{r}(u,v)) \cdot (\boldsymbol{r}_u \times \boldsymbol{r}_v)\,du\,dv" />
                <p className="mt-2">が成り立つ。向きが逆ならば、右辺の符号が反転する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単位法線は <InlineMath math="\boldsymbol{n} = \dfrac{\boldsymbol{r}_u \times \boldsymbol{r}_v}{\|\boldsymbol{r}_u \times \boldsymbol{r}_v\|}" /> であり、面積要素は <InlineMath math="dS = \|\boldsymbol{r}_u \times \boldsymbol{r}_v\|\,du\,dv" /> である。これらを <InlineMath math="\displaystyle\iint_S\boldsymbol{F} \cdot d\boldsymbol{S} = \iint_S(\boldsymbol{F} \cdot \boldsymbol{n})\,dS" /> に代入すると、スカラー場の面積分の定義（Definition 12.3-1）より</p>
                <BlockMath math="\begin{aligned} &\iint_D\bigg(\boldsymbol{F}(\boldsymbol{r}) \cdot \frac{\boldsymbol{r}_u \times \boldsymbol{r}_v}{\|\boldsymbol{r}_u \times \boldsymbol{r}_v\|}\bigg) \\ &\qquad \times \|\boldsymbol{r}_u \times \boldsymbol{r}_v\|\,du\,dv \\ &= \iint_D\boldsymbol{F}(\boldsymbol{r}) \cdot (\boldsymbol{r}_u \times \boldsymbol{r}_v)\,du\,dv \end{aligned}" />
                <p className="mt-2">となる。向きが逆のときは <InlineMath math="\boldsymbol{n}" /> の符号が反転するので、右辺の符号が反転する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                グラフ状の曲面について、この公式を適用します。
            </p>

            <ContentBox type="example" title="Example 12.3-3 (グラフ上の流束)">
                <p><InlineMath math="z = f(x,y)" />（<InlineMath math="(x,y) \in D" />）の上向きの面を <InlineMath math="\boldsymbol{r}(x,y) = (x, y, f(x,y))" /> と表すと、<InlineMath math="\boldsymbol{r}_x \times \boldsymbol{r}_y = (-f_x, -f_y, 1)" /> であり、これは上向き（<InlineMath math="z" /> 成分が正）である。<InlineMath math="\boldsymbol{F} = (0, 0, z)" /> に対して <InlineMath math="\boldsymbol{F}(\boldsymbol{r}) \cdot (\boldsymbol{r}_x \times \boldsymbol{r}_y) = f(x,y)" /> であるから、流束は <InlineMath math="\displaystyle\iint_D f(x,y)\,dx\,dy" /> である。</p>
            </ContentBox>

            <p>
                最後に、流束の符号を決める「向き」について補足しておきます。
            </p>

            <ContentBox type="remark" title="曲面の向き付け">
                <p>流束は、曲面の向き（どちらを「表」とするか）の選び方で符号が変わります。法線ベクトルが曲面全体で連続的に選べる曲面を向き付け可能といい、球面や円柱面、グラフ状の曲面は向き付け可能です。一方、メビウスの帯は、1周すると法線ベクトルの向きが逆になってしまうので向き付け不可能であり、表と裏の区別がつかない曲面の例です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「スカラー場・ベクトル場の面積分」を学びました。大切な点を次に整理します。続く §12.4 では「グリーンの定理」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§12.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>スカラー場の面積分は、曲面上の各点での関数値と微小な面積要素の積を足し合わせた極限として定義される（例：曲面状の板の質量の計算）。</li>
                    <li>ベクトル場の面積分（流束）は、ベクトル場の曲面に対する法線成分を面積分したものであり、曲面を貫く流量などを表す。</li>
                    <li>パラメータ表示を用いると、流束の計算はベクトル三重積 <InlineMath math="\mathbf{F} \cdot (\mathbf{r}_u \times \mathbf{r}_v)" /> の二重積分に帰着し、分母のノルムが約分されて計算が簡略化される。</li>
                    <li>流束は <InlineMath math="\displaystyle \iint_D \boldsymbol{F}\cdot(\boldsymbol{r}_u \times \boldsymbol{r}_v)\,du\,dv" /> で計算でき、向きの選び方で符号が変わる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
