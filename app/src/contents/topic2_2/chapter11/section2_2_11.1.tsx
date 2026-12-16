import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Section2_2_11_1() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                本章から数章にわたり、空間内（主に <InlineMath math="\mathbb{R}^2" /> や <InlineMath math="\mathbb{R}^3" />）における「曲線」と「曲面」という幾何学的な対象を、微積分学の言葉を用いて厳密に解析する方法を学びます。
                まずは曲線を数学的に正しく取り扱うための基本概念、「パラメータ表示」と「正則性」について定義します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パラメータ曲線の定義</h2>

            <p>
                「曲線」とは、直感的には「ペンで紙に描いた跡（軌跡）」や「空間を飛ぶ粒子の軌道」のことです。
                これを数式で表すには、時間などの1次元のパラメータ <InlineMath math="t" /> に応じて空間内の位置 <InlineMath math="\mathbf{r}(t)" /> が変化する写像として定義するのが最も自然で扱いやすい方法です。
            </p>

            <ContentBox type="definition" title="Definition 11.1-1 (パラメータ曲線)">
                <p>
                    <InlineMath math="I \subset \mathbb{R}" /> を区間とする。<InlineMath math="I" /> から <InlineMath math="\mathbb{R}^n" /> （通常は <InlineMath math="n=2, 3" />）への連続写像
                </p>
                <BlockMath math="\mathbf{r}: I \to \mathbb{R}^n, \quad t \mapsto \mathbf{r}(t) = \begin{pmatrix} x_1(t) \\ \vdots \\ x_n(t) \end{pmatrix}" />
                <p className="mt-2">
                    を<b>パラメータ曲線</b>（parametrized curve）、あるいは単に<b>曲線</b>と呼ぶ。
                    変数 <InlineMath math="t" /> を<b>パラメータ</b>（媒介変数）と呼び、<InlineMath math="x_1(t), \dots, x_n(t)" /> の成分表示を曲線の<b>パラメータ表示</b>と呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.1-1 (円・楕円・螺旋のパラメータ表示)">
                <p><InlineMath math="\boldsymbol{r}(t) = (\cos t, \sin t)" /> は単位円、<InlineMath math="\boldsymbol{r}(t) = (a\cos t, b\sin t)" /> は楕円、<InlineMath math="\boldsymbol{r}(t) = (\cos t, \sin t, t)" /> は円柱螺旋のパラメータ表示である。速度ベクトルは、それぞれ <InlineMath math="(-\sin t, \cos t)" />、<InlineMath math="(-a\sin t, b\cos t)" />、<InlineMath math="(-\sin t, \cos t, 1)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.1-2 (同じ曲線の異なるパラメータ表示)">
                <p><InlineMath math="\boldsymbol{r}_1(t) = (\cos t, \sin t)" />（<InlineMath math="0 \le t \le 2\pi" />）と <InlineMath math="\boldsymbol{r}_2(t) = (\cos 2t, \sin 2t)" />（<InlineMath math="0 \le t \le \pi" />）は、どちらも単位円全体を1周するが、速度ベクトルの大きさは <InlineMath math="\|\boldsymbol{r}_1'\| = 1" />、<InlineMath math="\|\boldsymbol{r}_2'\| = 2" /> で異なる。</p>
            </ContentBox>

            <p>
                ※ 注意点として、数学上の「曲線」という言葉は、写像そのもの <InlineMath math="\mathbf{r}" /> を指す場合と、その像（値域）としての「図形」 <InlineMath math="C = \{\mathbf{r}(t) \mid t \in I\}" /> を指す場合があります。文脈により判断しますが、厳密には区別するべき概念です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正則曲線</h2>

            <p>
                連続なだけの曲線では「尖点（とがった点）」があったり、進行が「停止」したりして、接線を定義できない場合があります。
                微分幾何学的に滑らかな（至る所で接線が引ける）曲線を扱うために、「正則性」という条件を課します。
            </p>

            <ContentBox type="definition" title="Definition 11.1-2 (正則曲線)">
                <p>
                    パラメータ曲線 <InlineMath math="\mathbf{r}: I \to \mathbb{R}^n" /> が <InlineMath math="C^1" /> 級（各成分 <InlineMath math="x_i(t)" /> が連続的微分可能）であるとする。
                </p>
                <p className="mt-2">
                    <InlineMath math="I" /> 上のすべての点 <InlineMath math="t" /> において、速度ベクトルが零ベクトルにならない、すなわち
                </p>
                <BlockMath math="\mathbf{r}'(t) = \frac{d\mathbf{r}}{dt} = \begin{pmatrix} x_1'(t) \\ \vdots \\ x_n'(t) \end{pmatrix} \neq \mathbf{0}" />
                <p className="mt-2">
                    を満たすとき、曲線 <InlineMath math="\mathbf{r}" /> は<b>正則</b>（regular）であるという。あるいはこの曲線を<b>正則曲線</b>と呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.1-3 (正則でない曲線)">
                <p><InlineMath math="\boldsymbol{r}(t) = (t^2, t^3)" /> は <InlineMath math="t = 0" /> で <InlineMath math="\boldsymbol{r}'(0) = (0, 0) = \boldsymbol{0}" /> となり、原点に尖点（cusp）をもつ。また <InlineMath math="\boldsymbol{r}(t) = (t^3, t^3)" /> の像は直線 <InlineMath math="y = x" /> であるが、<InlineMath math="t = 0" /> で <InlineMath math="\boldsymbol{r}'(0) = \boldsymbol{0}" /> となるので、このパラメータ表示としては正則でない。</p>
            </ContentBox>

            <p>
                ここまでの例から、正則性の仮定が曲線の形にどう関わるかを整理しておきます。
            </p>

            <ContentBox type="remark" title="正則性の幾何学的意味">
                <p>
                    速度ベクトル <InlineMath math="\mathbf{r}'(t)" /> は、曲線上の点 <InlineMath math="\mathbf{r}(t)" /> における<strong>接ベクトル</strong>（tangent vector）を表します。
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>もし <InlineMath math="\mathbf{r}'(t_0) = \mathbf{0}" /> となる点があると、その点で粒子が「停止」し、その後予期せぬ方向へ動き出す（尖点・カスプを形成する）可能性があります。</li>
                    <li>正則であることは、<strong>至る所で接線の方向がただ一つに定まり、曲線が滑らかに続いていること</strong>を保証します。</li>
                </ul>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弧長パラメータ</h2>

            <p>
                同じ幾何学的な図形 <InlineMath math="C" /> を表すパラメータ表示は無数に存在します（例えば、車が同じコースを走るにしても、ゆっくり走るか速く走るかで関数形は異なります）。
                しかし、曲線の形状そのもの（曲がり具合など）を解析する際には、「パラメータの取り方に依存しない」絶対的な基準があると便利です。
                それが「曲線に沿って測った距離（弧長）」をパラメータとする方法です。
            </p>

            <ContentBox type="definition" title="Definition 11.1-3 (弧長パラメータ)">
                <p>正則曲線 <InlineMath math="\boldsymbol{r}(t)" />（<InlineMath math="a \le t \le b" />）に対して、基準点 <InlineMath math="\boldsymbol{r}(a)" /> から曲線に沿って測った長さ（次節で厳密に定義する）は</p>
                <BlockMath math="s = s(t) = \int_a^t \|\boldsymbol{r}'(\tau)\|\,d\tau" />
                <p className="mt-2">で与えられる。<InlineMath math="s(t)" /> が逆関数 <InlineMath math="t = t(s)" /> をもつこと（Proposition 11.1-1）を用いて、パラメータを <InlineMath math="t" /> から <InlineMath math="s" /> に取り替えた表示</p>
                <BlockMath math="\tilde{\boldsymbol{r}}(s) = \boldsymbol{r}(t(s))" />
                <p className="mt-2">を、<b>弧長パラメータ</b>による表示（自然なパラメータ表示）と呼ぶ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.1-4 (円の弧長パラメータ表示)">
                <p>半径 <InlineMath math="R" /> の円 <InlineMath math="\boldsymbol{r}(t) = (R\cos t, R\sin t)" /> では <InlineMath math="\|\boldsymbol{r}'(t)\| = R" /> であるから、<InlineMath math="s = Rt" /> である。<InlineMath math="t = s/R" /> を代入すると <InlineMath math="\boldsymbol{r}(s) = \left(R\cos\dfrac{s}{R}, R\sin\dfrac{s}{R}\right)" /> であり、<InlineMath math="\boldsymbol{r}'(s) = \left(-\sin\dfrac{s}{R}, \cos\dfrac{s}{R}\right)" /> の大きさは <InlineMath math="1" /> である。</p>
            </ContentBox>

            <p>
                弧長パラメータへの取り替えが、一般の正則曲線に対して常に可能であることを示します。
            </p>

            <ContentBox type="proposition" title="Proposition 11.1-1 (正則曲線の弧長パラメータ化)">
                <p><InlineMath math="\boldsymbol{r}: [a,b] \to \mathbb{R}^n" /> を <InlineMath math="C^1" /> 級の正則曲線とし、<InlineMath math="\displaystyle s(t) = \int_a^t\|\boldsymbol{r}'(\tau)\|\,d\tau" /> とおく。このとき、<InlineMath math="s" /> は <InlineMath math="[a,b]" /> から <InlineMath math="[0, L]" />（<InlineMath math="L = s(b)" />）への狭義単調増加な <InlineMath math="C^1" /> 級の全単射であり、逆関数 <InlineMath math="t(s)" /> も <InlineMath math="C^1" /> 級である。さらに <InlineMath math="\tilde{\boldsymbol{r}}(s) = \boldsymbol{r}(t(s))" /> は <InlineMath math="C^1" /> 級で、<InlineMath math="\left\|\dfrac{d\tilde{\boldsymbol{r}}}{ds}\right\| = 1" /> をみたす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\|\boldsymbol{r}'\|" /> は連続であるから、微分積分学の基本定理より <InlineMath math="s'(t) = \|\boldsymbol{r}'(t)\|" /> であり、これは連続で、正則性より <InlineMath math="s'(t) > 0" /> である。したがって <InlineMath math="s" /> は <InlineMath math="C^1" /> 級の狭義単調増加関数であり、<InlineMath math="[a,b]" /> から <InlineMath math="[0,L]" /> への全単射である。逆関数の微分法則により、逆関数 <InlineMath math="t(s)" /> は微分可能で <InlineMath math="t'(s) = \dfrac{1}{s'(t(s))} = \dfrac{1}{\|\boldsymbol{r}'(t(s))\|}" /> であり、これは連続であるから <InlineMath math="t(s)" /> は <InlineMath math="C^1" /> 級である。連鎖律より</p>
                <BlockMath math="\begin{aligned} \frac{d\tilde{\boldsymbol{r}}}{ds} &= \boldsymbol{r}'(t(s))\,t'(s) \\ &= \frac{\boldsymbol{r}'(t(s))}{\|\boldsymbol{r}'(t(s))\|} \end{aligned}" />
                <p className="mt-2">であり、この大きさは <InlineMath math="1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                弧長によるパラメータ付けの意義を、次の観点からまとめておきます。
            </p>

            <ContentBox type="remark" title="弧長パラメータの最大の特徴">
                <p>弧長パラメータ表示は、曲線上を常に速さ <InlineMath math="1" /> で動く等速運動の表示です。パラメータの取り方による「速さ」の違いが消えるので、曲線の形そのものがもつ性質（曲がり具合を表す曲率など）を、パラメータの取り方に依存せずに調べるための標準的な道具になります。次節以降で扱う弧長の計算や、曲率・フルネ＝セレ標構の定義は、この表示を用いると簡潔に表せます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「パラメータ曲線と正則性」について見てきました。最後に、要点をまとめておきます。次の §11.2 では「曲線の弧長の計算」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§11.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>パラメータ曲線は、1次元のパラメータ <InlineMath math="t" /> から空間への連続写像として定義される。</li>
                    <li>正則曲線とは、至る所で速度ベクトルが零にならない（<InlineMath math="\mathbf{r}'(t) \neq \mathbf{0}" />）滑らかな曲線である。</li>
                    <li>弧長パラメータ <InlineMath math="s" /> を用いた表示は、常に速さ1で移動する自然なパラメータ表示であり、曲線の幾何学的な性質を調べるのに適している。</li>
                    <li>正則曲線は弧長パラメータで表示でき、そのとき速度ベクトルの大きさは常に <InlineMath math="1" /> になる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
