import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig10_3_1 } from '../figures/Figures';

export default function Section2_2_10_3() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                1変数の積分において「置換積分（変数変換）」が計算の強力な切り札であったように、重積分においても変数を全く新しい座標系に変換することで、積分領域や被積分関数を劇的に簡単な形に直すことができます。
                その最も代表的で重要な例が<strong>極座標（Polar coordinates）</strong>への変換です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極座標変換の公式</h2>

            <p>
                デカルト座標（直交座標）<InlineMath math="(x, y)" /> と極座標 <InlineMath math="(r, \theta)" /> の間には、次の関係式があります。
            </p>
            <BlockMath math="x = r \cos \theta, \quad y = r \sin \theta \quad (r \ge 0, \ 0 \le \theta < 2\pi)" />
            <p>
                積分変数を <InlineMath math="(x, y)" /> から <InlineMath math="(r, \theta)" /> へ変更するとき、単に関数を代入するだけでなく、微小面積要素 <InlineMath math="dx \, dy" /> が <InlineMath math="dr \, d\theta" /> に対してどれだけの倍率で変化するかを考慮する必要があります。この「面積の拡大・縮小率」を表すのが<strong>ヤコビアン</strong>（Jacobi行列式）です。
            </p>

            <ContentBox type="theorem" title="Theorem 10.3-1 (二重積分の極座標変換)">
                <p><InlineMath math="D \subset \mathbb{R}^2" /> が、極座標で <InlineMath math="E = \{(r,\theta) : \alpha \le \theta \le \beta,\ r_1(\theta) \le r \le r_2(\theta)\}" />（<InlineMath math="\beta - \alpha \le 2\pi" />、<InlineMath math="0 \le r_1 \le r_2" />、<InlineMath math="r_1, r_2" /> は連続）と表されるとする。このとき、<InlineMath math="D" /> 上の連続関数 <InlineMath math="f" /> に対して</p>
                <BlockMath math="\iint_D f(x,y)\,dx\,dy = \iint_E f(r\cos\theta, r\sin\theta)\,r\,dr\,d\theta" />
                <p className="mt-2">が成り立つ。すなわち、<InlineMath math="dx\,dy = r\,dr\,d\theta" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>極座標変換 <InlineMath math="\boldsymbol{f}(r,\theta) = (r\cos\theta, r\sin\theta)" /> は <InlineMath math="C^1" /> 級で、ヤコビ行列式は <InlineMath math="\det\begin{pmatrix}\cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta\end{pmatrix} = r" /> である。小さい <InlineMath math="\delta > 0" /> に対して、<InlineMath math="E_\delta = \{\alpha + \delta \le \theta \le \beta - \delta,\ \max(r_1(\theta), \delta) \le r \le r_2(\theta)\}" /> とおく。開集合 <InlineMath math="U = (0, \infty) \times \left(\alpha + \dfrac{\delta}{2},\ \beta - \dfrac{\delta}{2}\right)" /> は長さ <InlineMath math="2\pi" /> 未満の角度範囲を含むので、<InlineMath math="\boldsymbol{f}" /> は <InlineMath math="U" /> 上で単射で、ヤコビ行列式 <InlineMath math="r" /> は <InlineMath math="U" /> で <InlineMath math="0" /> にならない。<InlineMath math="E_\delta" /> は <InlineMath math="U" /> に含まれるコンパクト集合で、境界の面積は <InlineMath math="0" /> である。したがって、一般の変数変換公式（Theorem 10.4-1）より <InlineMath math="\displaystyle\iint_{\boldsymbol{f}(E_\delta)}f\,dA = \iint_{E_\delta}f(r\cos\theta, r\sin\theta)\,r\,dr\,d\theta" /> が成り立つ。</p>
                <p className="mt-2"><InlineMath math="\delta \to 0" /> とすると、<InlineMath math="f" /> と <InlineMath math="f(r\cos\theta, r\sin\theta)\,r" /> は有界であり、<InlineMath math="D \setminus \boldsymbol{f}(E_\delta)" /> および <InlineMath math="E \setminus E_\delta" /> の面積は <InlineMath math="0" /> に収束する（<InlineMath math="r = 0" /> の点と <InlineMath math="\theta = \alpha, \beta" /> の線分は面積 <InlineMath math="0" /> である）ので、両辺は <InlineMath math="\displaystyle\iint_D f\,dA" /> および <InlineMath math="\displaystyle\iint_E f(r\cos\theta, r\sin\theta)\,r\,dr\,d\theta" /> に収束する。<InlineMath math="E" /> の積分は、Proposition 10.2-1 により累次積分で計算できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 10.3-1" caption={<>極座標での面積要素。小さな扇形の面積は、およそ <InlineMath math="r\,dr\,d\theta" /> である。</>}>
                <Fig10_3_1 />
            </Figure>

            <p>
                極座標変換の公式を、円や半円の上の積分に適用します。
            </p>

            <ContentBox type="example" title="Example 10.3-1 (円板上の積分)">
                <p><InlineMath math="\displaystyle\iint_{x^2+y^2\le a^2}(x^2 + y^2)\,dx\,dy = \int_0^{2\pi}\!\!\int_0^ar^2\cdot r\,dr\,d\theta = 2\pi\cdot\frac{a^4}{4} = \frac{\pi a^4}{2}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.3-2 (半円領域上の積分)">
                <p><InlineMath math="D = \{x^2 + y^2 \le 1,\ y \ge 0\}" /> は <InlineMath math="0 \le \theta \le \pi" />、<InlineMath math="0 \le r \le 1" /> で表される。よって <InlineMath math="\displaystyle\iint_Dy\,dA = \int_0^\pi\!\!\int_0^1r\sin\theta\cdot r\,dr\,d\theta = \frac{1}{3}\int_0^\pi\sin\theta\,d\theta = \frac{2}{3}" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス積分</h2>

            <p>
                極座標変換が圧倒的な威力を発揮する最も有名な例が、統計学の正規分布などで現れる<strong>ガウス積分</strong>の計算です。
                関数 <InlineMath math="e^{-x^2}" /> は初等関数のみで不定積分を書くことが「絶対に不可能」であることが数学的に証明されています。しかし、<InlineMath math="-\infty" /> から <InlineMath math="\infty" /> までの「定積分」の値は、二重積分を迂回することで正確に計算することができるのです。
            </p>

            <ContentBox type="theorem" title="Theorem 10.3-2 (ガウス積分)">
                <BlockMath math="\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I_R = \displaystyle\int_0^Re^{-x^2}\,dx" /> とおく。正方形 <InlineMath math="Q_R = [0,R]^2" /> 上の <InlineMath math="e^{-(x^2+y^2)}" /> の積分は、フビニの定理（Theorem 10.2-1）より <InlineMath math="I_R^2" /> に等しい。<InlineMath math="D_R = \{x, y \ge 0,\ x^2 + y^2 \le R^2\}" />（四分円板）とおくと、<InlineMath math="D_R \subset Q_R \subset D_{\sqrt{2}R}" /> であり、被積分関数は正であるから</p>
                <BlockMath math="\iint_{D_R}e^{-(x^2+y^2)}\,dA \le I_R^2 \le \iint_{D_{\sqrt{2}R}}e^{-(x^2+y^2)}\,dA" />
                <p className="mt-2">である。極座標変換（Theorem 10.3-1）より、<InlineMath math="\displaystyle\iint_{D_R}e^{-(x^2+y^2)}\,dA = \int_0^{\pi/2}\!\!\int_0^Re^{-r^2}r\,dr\,d\theta = \frac{\pi}{4}\left(1 - e^{-R^2}\right)" /> であるから</p>
                <BlockMath math="\frac{\pi}{4}\left(1 - e^{-R^2}\right) \le I_R^2 \le \frac{\pi}{4}\left(1 - e^{-2R^2}\right)" />
                <p className="mt-2">を得る。<InlineMath math="R \to \infty" /> とすると両辺は <InlineMath math="\dfrac{\pi}{4}" /> に収束し、<InlineMath math="I_R" /> は単調増加で正であるから <InlineMath math="\displaystyle\int_0^\infty e^{-x^2}\,dx = \lim_{R\to\infty}I_R = \dfrac{\sqrt{\pi}}{2}" /> である。被積分関数は偶関数であるから、<InlineMath math="\displaystyle\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                ガウス積分の応用として、正規分布の密度関数に現れる積分を計算します。
            </p>

            <ContentBox type="example" title="Example 10.3-3 (ガウス積分の応用)">
                <p><InlineMath math="a > 0" /> に対して、<InlineMath math="x = u/\sqrt{a}" /> と置換すると <InlineMath math="\displaystyle\int_{-\infty}^\infty e^{-ax^2}\,dx = \frac{1}{\sqrt{a}}\int_{-\infty}^\infty e^{-u^2}\,du = \sqrt{\frac{\pi}{a}}" /> である。<InlineMath math="a = \dfrac{1}{2}" /> とすると <InlineMath math="\displaystyle\int_{-\infty}^\infty e^{-x^2/2}\,dx = \sqrt{2\pi}" /> であるから、標準正規分布の密度 <InlineMath math="\dfrac{1}{\sqrt{2\pi}}e^{-x^2/2}" /> の全区間での積分は <InlineMath math="1" /> である。</p>
            </ContentBox>

            <p>
                最後に、ガウス積分の意味を述べておきます。
            </p>

            <ContentBox type="remark" title="ガウス積分の位置づけ">
                <p>ガウス積分は、フーリエ変換（フーリエ解析）や確率論で基本的な役割を果たします。<InlineMath math="e^{-x^2}" /> の不定積分は初等関数で表せませんが、定積分の値は、2次元に次元を上げて極座標変換を用いることで求められます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「極座標への変換」の内容を、次にまとめます。続く §10.4 では「三重積分と一般的な変数変換」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§10.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>極座標変換 <InlineMath math="(r, \theta)" /> を行うと、微小面積要素はヤコビアン <InlineMath math="r" /> を掛けて <InlineMath math="dx \, dy = r \, dr \, d\theta" /> と変換される。</li>
                    <li>極座標変換は、円や扇形など原点対称な領域での積分や、<InlineMath math="x^2 + y^2" /> を含む関数の積分を劇的に簡単にする。</li>
                    <li>ガウス積分 <InlineMath math="\displaystyle \int_{-\infty}^{\infty} e^{-x^2} \, dx = \sqrt{\pi}" /> は、二重積分と極座標変換を経由することで正確に求めることができる。</li>
                    <li>ガウス積分は、二重積分と極座標変換を用いて <InlineMath math="\sqrt{\pi}" /> と求まる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
