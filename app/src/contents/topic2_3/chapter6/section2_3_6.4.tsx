import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LHopitalsRule() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                関数 <InlineMath math="f(x)" /> と <InlineMath math="g(x)" /> の比 <InlineMath math="\frac{f(x)}{g(x)}" /> の極限を考える際、<InlineMath math="x \to a" /> のときに分子も分母も共に <InlineMath math="0" /> に近づく状態を「<InlineMath math="\frac{0}{0}" /> の不定形」と呼びます。
                高校数学で習う直感的な限界突破の裏技として有名なのが「ロピタルの定理（L'Hôpital's rule）」です。分子と分母をそれぞれ微分してから極限をとっても結果が一致するという強力な定理ですが、これを厳密に証明するためには、§6.2 で学習した「コーシーの平均値定理」が決定的な役割を果たします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ロピタルの定理のステートメント</h2>

            <ContentBox type="theorem" title="Theorem 6.4-1 (ロピタルの定理)">
                <p>関数 <InlineMath math="f, g" /> が点 <InlineMath math="a" /> を含むある開区間（ただし <InlineMath math="a" /> 自身は除いてもよい）で微分可能であり、<InlineMath math="a" /> の近くのすべての <InlineMath math="x \neq a" /> で <InlineMath math="g'(x) \neq 0" /> であるとする。さらに、次のいずれかが成り立つとする。</p>
                <p className="mt-2">(1) <InlineMath math="\displaystyle \lim_{x \to a}f(x) = 0" /> かつ <InlineMath math="\displaystyle \lim_{x \to a}g(x) = 0" />（<InlineMath math="0/0" /> 型）。</p>
                <p className="mt-2">(2) <InlineMath math="\displaystyle \lim_{x \to a}|f(x)| = \infty" /> かつ <InlineMath math="\displaystyle \lim_{x \to a}|g(x)| = \infty" />（<InlineMath math="\infty/\infty" /> 型）。</p>
                <p className="mt-2">このとき、<InlineMath math="\displaystyle \lim_{x \to a}\frac{f'(x)}{g'(x)}" /> が存在する（<InlineMath math="\pm\infty" /> でもよい）ならば、<InlineMath math="\displaystyle \lim_{x \to a}\frac{f(x)}{g(x)}" /> も存在し、</p>
                <BlockMath math="\lim_{x \to a}\frac{f(x)}{g(x)} = \lim_{x \to a}\frac{f'(x)}{g'(x)}" />
                <p className="mt-2"><InlineMath math="x \to a \pm 0" /> や <InlineMath math="x \to \pm\infty" /> の場合も同様である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右側極限 <InlineMath math="x \to a + 0" /> について示す。左側極限も同様に示され、両者が一致すれば両側極限となる。<InlineMath math="x \to \pm\infty" /> の場合は <InlineMath math="t = 1/x" /> により <InlineMath math="t \to \pm 0" /> の場合に帰着される。<InlineMath math="\displaystyle L = \lim_{x \to a+0}\frac{f'(x)}{g'(x)}" /> とおき、有限の値の場合を示す。</p>
                <p className="mt-2"><b>(1) <InlineMath math="0/0" /> 型の場合</b>：<InlineMath math="f(a) = g(a) = 0" /> と定めると <InlineMath math="f, g" /> は <InlineMath math="[a, x]" /> で連続になる。コーシーの平均値定理（Theorem 6.2-3）により、</p>
                <BlockMath math="\dfrac{f(x)}{g(x)} = \dfrac{f(x) - f(a)}{g(x) - g(a)} = \dfrac{f'(c)}{g'(c)}" />
                <p className="mt-2"><InlineMath math="c \in (a, x)" /> が存在する。<InlineMath math="x \to a + 0" /> のとき <InlineMath math="c \to a + 0" /> であるから、右辺は <InlineMath math="L" /> に収束する。</p>
                <p className="mt-2"><b>(2) <InlineMath math="\infty/\infty" /> 型の場合</b>：<InlineMath math="\varepsilon > 0" /> に対して、<InlineMath math="a < t < a + \delta" /> ならば</p>
                <BlockMath math="\left|\dfrac{f'(t)}{g'(t)} - L\right| < \varepsilon" />
                <p className="mt-2"><InlineMath math="\delta > 0" /> をとる。<InlineMath math="y \in (a, a + \delta)" /> を固定し、<InlineMath math="a < x < y" /> とする。<InlineMath math="g'" /> が零にならないので <InlineMath math="g(x) \neq g(y)" /> であり、コーシーの平均値定理により</p>
                <BlockMath math="\dfrac{f(x) - f(y)}{g(x) - g(y)} = \dfrac{f'(c)}{g'(c)}" />
                <p className="mt-2"><InlineMath math="c \in (x, y)" /> が存在する。恒等式</p>
                <BlockMath math="\begin{aligned} \frac{f(x)}{g(x)} &= \frac{f(x) - f(y)}{g(x) - g(y)}\cdot\rho(x), \\ \rho(x) &= \frac{1 - g(y)/g(x)}{1 - f(y)/f(x)} \end{aligned}" />
                <p className="mt-2">が成り立ち、<InlineMath math="|f(x)|, |g(x)| \to \infty" /> より <InlineMath math="x \to a + 0" /> で <InlineMath math="\rho(x) \to 1" /> である。したがって</p>
                <BlockMath math="\begin{aligned} \left|\frac{f(x)}{g(x)} - L\right| &\le \varepsilon|\rho(x)| + |L||\rho(x) - 1| \to \varepsilon \\ &\quad (x \to a + 0) \end{aligned}" />
                <p className="mt-2">となり、</p>
                <BlockMath math="\limsup\left|\dfrac{f(x)}{g(x)} - L\right| \le \varepsilon" />
                <p className="mt-2"><InlineMath math="\varepsilon" /> は任意であるから、<InlineMath math="\dfrac{f(x)}{g(x)} \to L" /> である。<InlineMath math="L = \pm\infty" /> の場合も同様に示される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                「関数や極限の割り算を、直近の変位の比（微分の比）にすり替える」というまさに微分本来の意味（変化率の追跡）を体現した鮮やかな手法です。
            </p>



            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">高階導関数におけるロピタルの定理の繰り返し適用</h2>

            <p>
                さて、1回微分しただけではまだ <InlineMath math="\frac{0}{0}" /> の不定形が解消されないケースも多々あります。その場合は、ロピタルの定理の条件を新しく作られた関数 <InlineMath math="f'" /> と <InlineMath math="g'" /> が再び満たしている限り、何度でも（高階導関数に対して）繰り返し適用することができます。
            </p>

            <ContentBox type="example" title="Example 6.4-1 (ロピタルの定理の2回適用)">
                <p>
                    極限 <InlineMath math="\displaystyle \lim_{x \to 0} \frac{1 - \cos x}{x^2}" /> を考える。
                </p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                    <li>
                        <InlineMath math="x \to 0" /> を代入すると、分子は <InlineMath math="1 - \cos 0 = 0" />、分母は <InlineMath math="0^2 = 0" /> となり <InlineMath math="\frac{0}{0}" /> 不定形である。
                    </li>
                    <li>
                        分子と分母を1回微分する。分子は <InlineMath math="\sin x" />、分母は <InlineMath math="2x" />。<br />
                        よって考える極限は <InlineMath math="\displaystyle \lim_{x \to 0} \frac{\sin x}{2x}" /> となる。<br />
                        しかし、再び <InlineMath math="x \to 0" /> を代入すると分母子とも <InlineMath math="0" /> となり、まだ <InlineMath math="\frac{0}{0}" /> 不定形のままである。
                    </li>
                    <li>
                        もう一度（2回目の）微分を行う。分子は <InlineMath math="\cos x" />、分母は定数の <InlineMath math="2" /> となる。
                    </li>
                    <li>
                        ここで初めて不定形が解消される。<br />
                        <BlockMath math="\lim_{x \to 0} \frac{\cos x}{2} = \frac{1}{2}" />
                        となる。
                    </li>
                </ul>
                <p className="mt-4">
                    定理の条件より「1回の極限が存在すれば、もとの式の極限もそれと一致する」ため、遡って
                    <BlockMath math="\lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac{1}{2}" />
                    が確定する。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.4-2 (<InlineMath math="\infty/\infty" /> 型の計算)</span>}>
                <p><InlineMath math="\infty/\infty" /> 型の例として、<InlineMath math="n" /> を自然数とするとき</p>
                <BlockMath math="\lim_{x \to \infty}\frac{x^n}{e^x} = \lim_{x \to \infty}\frac{nx^{n-1}}{e^x} = \cdots = \lim_{x \to \infty}\frac{n!}{e^x} = 0" />
                <p className="mt-2">である（<InlineMath math="n" /> 回適用）。また、</p>
                <BlockMath math="\begin{aligned} \lim_{x \to 0+}x\ln x &= \lim_{x \to 0+}\frac{\ln x}{1/x} \\ &= \lim_{x \to 0+}\frac{1/x}{-1/x^2} = \lim_{x \to 0+}(-x) = 0 \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-3 (適用条件の確認)">
                <BlockMath math="\lim_{x \to \infty}\frac{x + \sin x}{x} = 1" />
                <p>である（<InlineMath math="\dfrac{\sin x}{x} \to 0" /> による）。しかし <InlineMath math="f(x) = x + \sin x" />、<InlineMath math="g(x) = x" /> に対して <InlineMath math="\dfrac{f'(x)}{g'(x)} = 1 + \cos x" /> は <InlineMath math="x \to \infty" /> で振動して極限をもたない。このように、ロピタルの定理は <InlineMath math="\lim f'/g'" /> が存在する場合にのみ適用でき、存在しなくても <InlineMath math="\lim f/g" /> が存在することがある。</p>
            </ContentBox>

            <p>
                テイラー展開（多項式近似）とロピタルの定理の双方に「高階微分」が登場したことにお気づきでしょうか。実は「極限の <InlineMath math="\frac{0}{0}" /> を知るために何度もロピタルを適用する」行為と、「関数を多項式で見立てるために高次のマクローリン展開（テイラー展開）の項を調べる」行為は、本質的に全く同じ「関数の原点付近の情報を掘り下げる」ことを別々の表現で行っている裏返しなのです（上記 Example の分子分母をテイラー展開してみれば、<InlineMath math="x^2\!/2" /> の係数比較として直ちに出ることが確認できます）。
            </p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">高階導関数とライプニッツの公式</h2>

            <p>
                高階導関数についても、積の微分に対応する公式が成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (ライプニッツの公式（Leibniz rule）)">
                <p><InlineMath math="f, g" /> が <InlineMath math="n" /> 回微分可能ならば、<InlineMath math="fg" /> も <InlineMath math="n" /> 回微分可能であり、</p>
                <BlockMath math="(fg)^{(n)} = \sum_{k=0}^{n}\binom{n}{k}f^{(k)}g^{(n-k)}" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> に関する帰納法で示す。<InlineMath math="n = 1" /> は積の微分公式である。<InlineMath math="n" /> のとき成り立つとして両辺を微分すると、</p>
                <BlockMath math="\begin{aligned} (fg)^{(n+1)} &= \sum_{k=0}^{n}\binom{n}{k}\bigl(f^{(k+1)}g^{(n-k)} \\ &\qquad + f^{(k)}g^{(n-k+1)}\bigr) \\ &= \sum_{k=0}^{n+1}\left\{\binom{n}{k-1} + \binom{n}{k}\right\}f^{(k)}g^{(n+1-k)} \end{aligned}" />
                <p className="mt-2">である（<InlineMath math="\binom{n}{-1} = \binom{n}{n+1} = 0" /> とする）。二項係数の関係 <InlineMath math="\dbinom{n}{k-1} + \dbinom{n}{k} = \dbinom{n+1}{k}" /> より、<InlineMath math="n + 1" /> のときの公式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 6.4-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.4-4 (ライプニッツの公式の適用)">
                <p><InlineMath math="f(x) = x^2e^x" /> について、<InlineMath math="(x^2)' = 2x" />、<InlineMath math="(x^2)'' = 2" />、<InlineMath math="(x^2)''' = 0" /> であり <InlineMath math="(e^x)^{(k)} = e^x" /> であるから、</p>
                <BlockMath math="\begin{aligned} f^{(n)}(x) &= x^2e^x + n\cdot 2xe^x + \dbinom{n}{2}\cdot 2e^x \\ &= \{x^2 + 2nx + n(n - 1)\}e^x \end{aligned}" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">混合偏微分の定理</h2>

            <p>
                2変数関数の偏微分は、微分の順序によって結果が変わるかどうかが問題になります。本節では <InlineMath math="f_{xy} = (f_x)_y" /> と書き、<InlineMath math="x" /> で偏微分した後に <InlineMath math="y" /> で偏微分することを表します。
            </p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (混合偏微分の対称性（Schwarz's theorem）)">
                <p>関数 <InlineMath math="f(x, y)" /> が点 <InlineMath math="(a, b)" /> の近くで <InlineMath math="f_x, f_y, f_{xy}, f_{yx}" /> をもち、<InlineMath math="f_{xy}, f_{yx}" /> が <InlineMath math="(a, b)" /> で連続ならば、<InlineMath math="f_{xy}(a, b) = f_{yx}(a, b)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>十分小さい <InlineMath math="h, k \ne 0" /> に対して、</p>
                <BlockMath math="\begin{aligned} \Delta &= f(a + h, b + k) - f(a + h, b) \\ &\quad - f(a, b + k) + f(a, b) \end{aligned}" />
                <p className="mt-2">とおく。<InlineMath math="\varphi(x) = f(x, b + k) - f(x, b)" /> とおくと <InlineMath math="\Delta = \varphi(a + h) - \varphi(a)" /> であり、平均値定理により</p>
                <BlockMath math="\begin{aligned} \Delta &= h\varphi'(a + \theta_1 h) \\ &= h\{f_x(a + \theta_1 h, b + k) - f_x(a + \theta_1 h, b)\} \end{aligned}" />
                <p className="mt-2">(<InlineMath math="0 < \theta_1 < 1" />) となる。<InlineMath math="y" /> の関数 <InlineMath math="f_x(a + \theta_1 h, y)" /> にもう一度平均値定理を適用すると、</p>
                <BlockMath math="\Delta = hk\,f_{xy}(a + \theta_1 h, b + \theta_2 k)" />
                <p className="mt-2">(<InlineMath math="0 < \theta_2 < 1" />) を得る。</p>
                <p className="mt-2">同様に <InlineMath math="\psi(y) = f(a + h, y) - f(a, y)" /> とおくと <InlineMath math="\Delta = \psi(b + k) - \psi(b)" /> であり、平均値定理を2回適用して</p>
                <BlockMath math="\Delta = hk\,f_{yx}(a + \theta_4 h, b + \theta_3 k)" />
                <p className="mt-2">(<InlineMath math="0 < \theta_3, \theta_4 < 1" />) を得る。よって</p>
                <BlockMath math="f_{xy}(a + \theta_1 h, b + \theta_2 k) = f_{yx}(a + \theta_4 h, b + \theta_3 k)" />
                <p className="mt-2">であり、<InlineMath math="h, k \to 0" /> とすると、<InlineMath math="f_{xy}, f_{yx}" /> の <InlineMath math="(a, b)" /> での連続性から <InlineMath math="f_{xy}(a, b) = f_{yx}(a, b)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 6.4-2 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 6.4-5 (連続でない場合の反例)">
                <p><InlineMath math="f(x, y) = \dfrac{xy(x^2 - y^2)}{x^2 + y^2}" /> (<InlineMath math="(x, y) \neq (0, 0)" />)、<InlineMath math="f(0, 0) = 0" /> とする。<InlineMath math="y" /> を固定して <InlineMath math="x \to 0" /> とすると</p>
                <BlockMath math="\dfrac{f(x, y)}{x} = \dfrac{y(x^2 - y^2)}{x^2 + y^2} \to -y" />
                <p className="mt-2">であるから <InlineMath math="f_x(0, y) = -y" /> であり、<InlineMath math="f_{xy}(0, 0) = -1" /> である。同様に <InlineMath math="\dfrac{f(x, y)}{y} \to x" /> (<InlineMath math="y \to 0" />) より <InlineMath math="f_y(x, 0) = x" /> であり、<InlineMath math="f_{yx}(0, 0) = 1" /> である。したがって <InlineMath math="f_{xy}(0, 0) \neq f_{yx}(0, 0)" /> であり、定理の連続性の仮定は外せない（この <InlineMath math="f" /> では <InlineMath math="f_{xy}" /> と <InlineMath math="f_{yx}" /> は原点で連続でない）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                例に関連して、「多変数関数の微分」について補足しておきます。
            </p>

            <ContentBox type="remark" title="多変数関数の微分">
                <p>偏微分や全微分といった多変数関数の微分の理論は微分積分学で扱い、ベクトル解析への応用はベクトル解析で扱います。</p>
            </ContentBox>

            <p>
                以上で、微分の実解析的な厳密化の議論を終えます。次章 Chapter 7 では、関数の列に対する極限と一様収束を扱います。
            </p>
            {/* まとめ */}
            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ロピタルの定理は、<InlineMath math="\frac{0}{0}" /> などの不定形の極限計算を、導関数の比の極限計算へすり替える手法。</li>
                    <li>その厳密な証明は、コーシーの平均値定理を用いて、原点 <InlineMath math="f(a)=g(a)=0" /> からの差分として割線を構成することで「はさみうち」によって成される。</li>
                    <li>不定形が続く限り、高階導関数に対して繰り返し適用して極限を求めることができる。</li>
                    <li>ロピタルの定理は <InlineMath math="0/0" /> 型と <InlineMath math="\infty/\infty" /> 型のいずれもコーシーの平均値定理から示され、ライプニッツの公式と混合偏微分の定理が高階微分の基本公式を与える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
