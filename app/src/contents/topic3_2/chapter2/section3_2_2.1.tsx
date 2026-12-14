import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_1_1 } from '../figures/Figures';

export default function ComplexFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                本章では、複素数を変数とする関数の微分を定義し、「正則関数」という複素解析の主役を導入します。本節ではその準備として、複素関数を2つの実数値関数の組として、また平面から平面への写像として眺める見方を身につけます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">実関数であれば、グラフを描いて全体の様子をつかめました。複素関数では入力も出力も2次元なので、その方法が使えません。代わりになる2つの見方を、この節で用意します。1つは実部と虚部に分ける方法、もう1つは図形がどこへ写るかを追う方法です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">複素関数と実部・虚部</h2>

            <p>
                複素関数は、平面上の点に平面上の点を対応させる規則です。
            </p>

            <ContentBox type="definition" title="Definition 2.1-1 (複素関数)">
                <p><InlineMath math="S \subset \mathbb{C}" /> とする。<InlineMath math="S" /> の各点 <InlineMath math="z" /> に複素数 <InlineMath math="w = f(z)" /> を対応させる写像 <InlineMath math="f : S \to \mathbb{C}" /> を、<InlineMath math="S" /> 上の<b>複素関数（complex function）</b>という。<InlineMath math="z = x + iy" /> と書き、<InlineMath math="f(z)" /> の実部と虚部をそれぞれ <InlineMath math="u(x, y)" />、<InlineMath math="v(x, y)" /> とおくと、<InlineMath math="f(z) = u(x, y) + iv(x, y)" /> となる。<InlineMath math="u" />、<InlineMath math="v" /> を <InlineMath math="f" /> の<b>実部（real part）</b>、<b>虚部（imaginary part）</b>といい、<InlineMath math="f = u + iv" /> と書く。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (実部と虚部の計算)">
                <p><InlineMath math="f(z) = z^2" /> なら <InlineMath math="(x + iy)^2 = x^2 - y^2 + 2ixy" /> より</p>
                <BlockMath math="u(x, y) = x^2 - y^2, \qquad v(x, y) = 2xy" />
                <p className="mt-2">である。<InlineMath math="f(z) = 1/z" />（<InlineMath math="z \neq 0" />）なら、Proposition 1.1-1 の逆数の公式より</p>
                <BlockMath math="\begin{aligned} \frac{1}{x + iy} &= \frac{x - iy}{x^2 + y^2}, \\ u(x, y) &= \frac{x}{x^2 + y^2}, \\ v(x, y) &= \frac{-y}{x^2 + y^2} \end{aligned}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p>
                逆に、2つの実数値関数 <InlineMath math="u" />、<InlineMath math="v" /> を任意に与えれば、<InlineMath math="u + iv" /> は複素関数になります。しかし、そのすべてが複素解析の対象として「よい」関数になるわけではありません。
            </p>

            <ContentBox type="remark" title={<span><InlineMath math="z" /> と <InlineMath math="\overline{z}" /> による表示</span>}>
                <p><InlineMath math="x = (z + \overline{z})/2" />、<InlineMath math="y = (z - \overline{z})/(2i)" /> なので、<InlineMath math="x" /> と <InlineMath math="y" /> の式で与えられた関数は、<InlineMath math="z" /> と <InlineMath math="\overline{z}" /> の式に書き直せます。たとえば <InlineMath math="x^2 + y^2 = z\overline{z}" />、<InlineMath math="x = (z + \overline{z})/2" /> です。Example 2.1-1 の <InlineMath math="z^2" /> や <InlineMath math="1/z" /> は <InlineMath math="\overline{z}" /> を含まない式で書けますが、<InlineMath math="\overline{z}" /> や <InlineMath math="|z|^2" /> はそうではありません。§2.3 と §2.4 で見るように、複素微分可能な関数はおおまかに言えば「<InlineMath math="\overline{z}" /> を含まない」関数であり、この違いが複素解析の出発点になります。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">実部と虚部に分ければ、実2変数の微分積分の道具がそのまま使えます。一方で、分けてしまうと、複素数としてのまとまった構造は見えにくくなります。両方の表示を行き来できるようにしておきましょう。次は、幾何学的な見方です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">写像としての複素関数</h2>

            <p>
                複素関数のグラフは <InlineMath math="(x, y, u, v)" /> の4次元空間にあるので、直接描くことはできません。そこで、<InlineMath math="z" /> 平面の図形が <InlineMath math="w" /> 平面のどんな図形に写るかを調べます。
            </p>

            <ContentBox type="definition" title="Definition 2.1-2 (像と逆像)">
                <p><InlineMath math="f : S \to \mathbb{C}" /> と <InlineMath math="A \subset S" /> に対し、<InlineMath math="f(A) = \{f(z) \mid z \in A\}" /> を <InlineMath math="A" /> の<b>像（image）</b>という。<InlineMath math="B \subset \mathbb{C}" /> に対し、<InlineMath math="f^{-1}(B) = \{z \in S \mid f(z) \in B\}" /> を <InlineMath math="B" /> の<b>逆像（inverse image）</b>という。定義域を含む平面を <InlineMath math="z" /> 平面、値を描く平面を <InlineMath math="w" /> 平面と呼ぶ。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (1次関数による写像)">
                <p><InlineMath math="a \neq 0" /> のとき、<InlineMath math="w = az + b" /> は、Proposition 1.2-2 より、原点のまわりの角 <InlineMath math="\arg a" /> の回転、<InlineMath math="|a|" /> 倍の拡大、<InlineMath math="b" /> だけの平行移動の合成である。たとえば <InlineMath math="w = (1 + i)z + 2" /> では <InlineMath math="1 + i = \sqrt{2}(\cos(\pi/4) + i\sin(\pi/4))" /> なので、<InlineMath math="\pi/4" /> の回転と <InlineMath math="\sqrt{2}" /> 倍の拡大を行ってから <InlineMath math="2" /> だけ平行移動する。単位円周 <InlineMath math="|z| = 1" /> の像は、<InlineMath math="|w - 2| = |1 + i||z| = \sqrt{2}" /> より、中心 <InlineMath math="2" />、半径 <InlineMath math="\sqrt{2}" /> の円周である。</p>

            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>1次関数 <InlineMath math="w=(1+i)z+2" /> による単位円周の像。中心 <InlineMath math="2" />、半径 <InlineMath math="\sqrt{2}" /> の円周になる。</>}>
                <Fig2_1_1 />
            </Figure>

            <p className="leading-relaxed">つぎに、2次関数による写像を調べます。</p>

            <ContentBox type="example" title={<span>Example 2.1-3 (<InlineMath math="w = z^2" /> による写像)</span>}>
                <p>Example 2.1-1 より <InlineMath math="u = x^2 - y^2" />、<InlineMath math="v = 2xy" /> である。直線 <InlineMath math="x = 1" /> の像は <InlineMath math="u = 1 - y^2" />、<InlineMath math="v = 2y" /> であり、<InlineMath math="y" /> を消去すると放物線 <InlineMath math="u = 1 - v^2/4" /> になる。また第1象限 <InlineMath math="\{x > 0,\ y > 0\}" /> の点を極形式 <InlineMath math="r(\cos\theta + i\sin\theta)" />（<InlineMath math="r > 0" />、<InlineMath math="0 < \theta < \pi/2" />）で表すと、ド・モアブルの定理より <InlineMath math="z^2 = r^2(\cos 2\theta + i\sin 2\theta)" />、<InlineMath math="0 < 2\theta < \pi" /> である。したがって第1象限は上半平面 <InlineMath math="\{v > 0\}" /> の上へ1対1に写る。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.1-4 (<InlineMath math="w = 1/z" /> による写像)</span>}>
                <p><InlineMath math="|z| = 2" /> なら <InlineMath math="|1/z| = 1/2" /> なので、円周 <InlineMath math="|z| = 2" /> は円周 <InlineMath math="|w| = 1/2" /> に写る。直線 <InlineMath math="x = 1" /> 上の点 <InlineMath math="z = 1 + iy" /> の像は、Example 2.1-1 より</p>
                <BlockMath math="u = \frac{1}{1 + y^2}, \qquad v = \frac{-y}{1 + y^2}" />
                <p className="mt-2">であり、<InlineMath math="u^2 + v^2 = 1/(1 + y^2) = u" /> を満たす。これは <InlineMath math="(u - 1/2)^2 + v^2 = 1/4" />、すなわち円周 <InlineMath math="|w - 1/2| = 1/2" /> である。<InlineMath math="u > 0" /> なので原点は像に含まれず、逆に原点以外のこの円周上の点はすべて <InlineMath math="y = -v/u" /> により像になる。直線が円に写るというこの現象は、§8.2 のメビウス変換で一般的に扱う。</p>

            </ContentBox>

            <p className="leading-relaxed">2つの例から、同じ関数でも、調べる図形の選び方によって見える性質が違うことがわかります。円や直線、扇形など、関数の形に合った図形を選ぶのがこつです。次節では、この対応が連続であることの意味を、極限を使って定式化します。</p>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>複素関数 <InlineMath math="f" /> は、実部と虚部の2つの実数値関数により <InlineMath math="f = u + iv" /> と表される。</li>
                    <li><InlineMath math="x" />、<InlineMath math="y" /> の関数は <InlineMath math="z" />、<InlineMath math="\overline{z}" /> の式に書き直せる。複素解析で重要なのは <InlineMath math="\overline{z}" /> を含まない型の関数である。</li>
                    <li>複素関数は <InlineMath math="z" /> 平面から <InlineMath math="w" /> 平面への写像として、図形の像を調べることで理解する。</li>
                    <li><InlineMath math="w = az + b" /> は回転・拡大・平行移動、<InlineMath math="w = z^2" /> は偏角を2倍にする写像、<InlineMath math="w = 1/z" /> は直線を円に写すことがある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
