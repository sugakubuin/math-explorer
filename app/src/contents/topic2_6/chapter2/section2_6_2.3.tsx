import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PicardLindelofTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                本節では、初期値問題の解の存在と一意性を保証する基本定理、ピカール＝リンデレーフの定理を証明します。方針は三段階です。まず微分方程式を積分方程式に書き換え、次にグロンウォールの不等式を使って一意性を示し、最後に逐次近似で解を構成します。証明には、2-3 実解析 第7章、第8章で扱う一様収束の基本事項（ワイエルシュトラスの <InlineMath math="M" /> 判定法、一様収束極限の連続性、極限と積分の交換）を用います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積分方程式への等価変換</h2>

            <p>
                微分方程式は導関数についての条件ですが、積分を使えば未知関数そのものについての条件に書き換えられます。積分は微分よりも評価がしやすいので、存在と一意性の議論に向いています。
            </p>

            <ContentBox type="lemma" title="Lemma 2.3-1 (積分方程式への書き換え)">
                <p><InlineMath math="f" /> を <InlineMath math="D" /> 上の連続関数、<InlineMath math="I" /> を <InlineMath math="x_0" /> を含む区間とする。<InlineMath math="I" /> 上の連続関数 <InlineMath math="\phi" /> で、すべての <InlineMath math="x \in I" /> について <InlineMath math="(x, \phi(x)) \in D" /> となるものについて、次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="\phi" /> は初期値問題 <InlineMath math="y' = f(x, y)" />、<InlineMath math="y(x_0) = y_0" /> の <InlineMath math="I" /> 上の解である。</p>
                <p className="mt-2">(2) すべての <InlineMath math="x \in I" /> で次が成り立つ。</p>
                <BlockMath math="\phi(x) = y_0 + \int_{x_0}^{x} f(t, \phi(t))\,dt" />

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ならば、<InlineMath math="\phi'(t) = f(t, \phi(t))" /> は連続関数の合成なので連続である。微分積分学の基本定理より</p>
                <BlockMath math="\phi(x) - \phi(x_0) = \int_{x_0}^{x}\phi'(t)\,dt = \int_{x_0}^{x} f(t, \phi(t))\,dt" />
                <p className="mt-2">となり、<InlineMath math="\phi(x_0) = y_0" /> から (2) を得る。</p>
                <p className="mt-2">(2) ならば、被積分関数 <InlineMath math="f(t, \phi(t))" /> は連続なので、右辺は微分可能で導関数は <InlineMath math="f(x, \phi(x))" /> である。よって <InlineMath math="\phi'(x) = f(x, \phi(x))" /> であり、<InlineMath math="x = x_0" /> を代入すると積分が 0 になるので <InlineMath math="\phi(x_0) = y_0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                積分方程式は初期条件を自動的に含んでいるので、一つの式で初期値問題全体を表せます。簡単な例で確かめておきます。
            </p>

            <ContentBox type="example" title="Example 2.3-1 (積分方程式の確認)">
                <p>初期値問題 <InlineMath math="y' = 2xy" />、<InlineMath math="y(0) = 1" /> に対応する積分方程式は</p>
                <BlockMath math="y(x) = 1 + \int_0^x 2t\,y(t)\,dt" />
                <p className="mt-2">である。<InlineMath math="y = e^{x^2}" /> を右辺に代入すると</p>
                <BlockMath math="1 + \int_0^x 2te^{t^2}\,dt = 1 + \left[e^{t^2}\right]_0^x = e^{x^2}" />
                <p className="mt-2">となり、左辺に一致する。よって <InlineMath math="e^{x^2}" /> は解である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グロンウォールの不等式と一意性</h2>

            <p>
                二つの解の差を積分方程式で表すと、「差の大きさが、差の積分で抑えられる」という不等式が得られます。このような不等式から関数の大きさを評価する道具が、グロンウォールの不等式です。
            </p>

            <ContentBox type="lemma" title="Lemma 2.3-2 (グロンウォールの不等式)">
                <p><InlineMath math="u" /> を区間 <InlineMath math="[x_0, x_1]" /> 上の連続関数で <InlineMath math="u \geq 0" /> とし、<InlineMath math="a \geq 0" />、<InlineMath math="L \geq 0" /> を定数とする。すべての <InlineMath math="x \in [x_0, x_1]" /> で</p>
                <BlockMath math="u(x) \leq a + L\int_{x_0}^{x} u(t)\,dt" />
                <p className="mt-2">が成り立つならば、すべての <InlineMath math="x \in [x_0, x_1]" /> で <InlineMath math="u(x) \leq ae^{L(x - x_0)}" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L = 0" /> ならば仮定は <InlineMath math="u \leq a" /> そのものである。<InlineMath math="L > 0" /> とし、<InlineMath math="\displaystyle U(x) = \int_{x_0}^{x} u(t)\,dt" /> とおく。<InlineMath math="U' = u \leq a + LU" /> であるから</p>
                <BlockMath math="\begin{aligned} \left(e^{-L(x - x_0)}U(x)\right)' &= e^{-L(x - x_0)}\bigl(U'(x) - LU(x)\bigr) \\ &\leq ae^{-L(x - x_0)} \end{aligned}" />
                <p className="mt-2">となる。<InlineMath math="x_0" /> から <InlineMath math="x" /> まで積分すると、<InlineMath math="U(x_0) = 0" /> より</p>
                <BlockMath math="e^{-L(x - x_0)}U(x) \leq \frac{a}{L}\left(1 - e^{-L(x - x_0)}\right)" />
                <p className="mt-2">であり、<InlineMath math="U(x) \leq \dfrac{a}{L}\left(e^{L(x - x_0)} - 1\right)" /> を得る。仮定に代入すると</p>
                <BlockMath math="u(x) \leq a + LU(x) \leq a + a\left(e^{L(x - x_0)} - 1\right) = ae^{L(x - x_0)}" />
                <p className="mt-2">となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                特に <InlineMath math="a = 0" /> のときは <InlineMath math="u = 0" /> が結論されます。これを二つの解の差に当てはめると、次の一意性定理が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (一意性定理)">
                <p><InlineMath math="f" /> を <InlineMath math="D" /> 上の連続関数とし、<InlineMath math="D" /> 上で定数 <InlineMath math="L" /> の <InlineMath math="y" /> に関するリプシッツ条件をみたすとする。<InlineMath math="\phi" />、<InlineMath math="\psi" /> がそれぞれ <InlineMath math="x_0" /> を含む区間 <InlineMath math="I_1" />、<InlineMath math="I_2" /> 上の初期値問題 <InlineMath math="y' = f(x, y)" />、<InlineMath math="y(x_0) = y_0" /> の解ならば、<InlineMath math="I_1 \cap I_2" /> 上で <InlineMath math="\phi = \psi" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I = I_1 \cap I_2" /> とし、<InlineMath math="u(x) = |\phi(x) - \psi(x)|" /> とおく。Lemma 2.3-1 より、<InlineMath math="x \in I" /> について</p>
                <BlockMath math="\phi(x) - \psi(x) = \int_{x_0}^{x}\bigl(f(t, \phi(t)) - f(t, \psi(t))\bigr)\,dt" />
                <p className="mt-2">である。</p>
                <p className="mt-2">まず <InlineMath math="x \geq x_0" /> の側を考える。<InlineMath math="x_1 \in I" />、<InlineMath math="x_1 > x_0" /> を任意にとる。<InlineMath math="x \in [x_0, x_1]" /> のとき、リプシッツ条件より</p>
                <BlockMath math="\begin{aligned} u(x) &\leq \int_{x_0}^{x}|f(t, \phi(t)) - f(t, \psi(t))|\,dt \\ &\leq L\int_{x_0}^{x} u(t)\,dt \end{aligned}" />
                <p className="mt-2">となる。Lemma 2.3-2 を <InlineMath math="a = 0" /> として使うと <InlineMath math="u \leq 0" />、すなわち <InlineMath math="[x_0, x_1]" /> 上で <InlineMath math="u = 0" /> である。<InlineMath math="x_1" /> は任意なので、<InlineMath math="x \geq x_0" /> の側で <InlineMath math="\phi = \psi" /> である。</p>
                <p className="mt-2">次に <InlineMath math="x \leq x_0" /> の側を考える。<InlineMath math="x_1 \in I" />、<InlineMath math="x_1 < x_0" /> をとり、<InlineMath math="s \in [x_0, 2x_0 - x_1]" /> について <InlineMath math="w(s) = u(2x_0 - s)" /> とおく。上と同様に <InlineMath math="\displaystyle u(x) \leq L\int_{x}^{x_0} u(t)\,dt" /> が成り立つので、<InlineMath math="t = 2x_0 - r" /> と置換すると</p>
                <BlockMath math="w(s) \leq L\int_{2x_0 - s}^{x_0} u(t)\,dt = L\int_{x_0}^{s} w(r)\,dr" />
                <p className="mt-2">となる。Lemma 2.3-2 より <InlineMath math="w = 0" /> であり、<InlineMath math="[x_1, x_0]" /> 上で <InlineMath math="\phi = \psi" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                一意性定理を使うと、「一つの解を見つければ、それが唯一の解である」と結論できます。
            </p>

            <ContentBox type="example" title="Example 2.3-2 (一意性定理の適用)">
                <p>初期値問題 <InlineMath math="y' = \sin y" />、<InlineMath math="y(0) = 0" /> を考える。<InlineMath math="f(x, y) = \sin y" /> は平面全体で <InlineMath math="L = 1" /> のリプシッツ条件をみたす（Example 2.2-3）。<InlineMath math="\sin 0 = 0" /> であるから、Proposition 1.1-1 より <InlineMath math="y = 0" /> は <InlineMath math="\mathbb{R}" /> 上の解である。Theorem 2.3-1 より、どの区間上の解も <InlineMath math="y = 0" /> に一致する。Example 2.2-5 の <InlineMath math="y' = y^{1/3}" /> とは対照的に、解が 0 から離れることはない。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ピカール＝リンデレーフの定理</h2>

            <p>
                一意性が示せたので、残るのは解の存在です。積分方程式の右辺に近似解を代入して次の近似解を作る、という操作を繰り返すと、真の解に近づいていきます。この方法を逐次近似法といいます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (ピカール＝リンデレーフの定理)">
                <p><InlineMath math="a, b > 0" /> とし、閉長方形 <InlineMath math="R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]" /> 上で <InlineMath math="f" /> は連続で、定数 <InlineMath math="L" /> の <InlineMath math="y" /> に関するリプシッツ条件をみたすとする。<InlineMath math="\displaystyle M = \max_R |f|" /> とし、</p>
                <BlockMath math="h = \min\left(a, \frac{b}{M}\right)" />
                <p className="mt-2">とおく（<InlineMath math="M = 0" /> のときは <InlineMath math="h = a" />）。このとき、初期値問題 <InlineMath math="y' = f(x, y)" />、<InlineMath math="y(x_0) = y_0" /> の区間 <InlineMath math="I = [x_0 - h, x_0 + h]" /> 上の解が、ただ一つ存在する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（第1段：近似解の構成）<InlineMath math="I" /> 上の関数列を <InlineMath math="\phi_0(x) = y_0" />、</p>
                <BlockMath math="\phi_{k+1}(x) = y_0 + \int_{x_0}^{x} f(t, \phi_k(t))\,dt" />
                <p className="mt-2">で定める。各 <InlineMath math="\phi_k" /> が <InlineMath math="I" /> 上で連続で、<InlineMath math="|\phi_k(x) - y_0| \leq b" /> をみたすことを帰納法で示す。<InlineMath math="k = 0" /> では明らかである。<InlineMath math="\phi_k" /> がこの性質をもてば、<InlineMath math="(t, \phi_k(t)) \in R" /> であり <InlineMath math="f(t, \phi_k(t))" /> は連続なので、<InlineMath math="\phi_{k+1}" /> は定義できて連続であり</p>
                <BlockMath math="\begin{aligned} |\phi_{k+1}(x) - y_0| &\leq \left|\int_{x_0}^{x}|f(t, \phi_k(t))|\,dt\right| \\ &\leq M|x - x_0| \leq Mh \leq b \end{aligned}" />
                <p className="mt-2">となる。</p>
                <p className="mt-2">（第2段：差の評価）すべての <InlineMath math="k \geq 0" /> と <InlineMath math="x \in I" /> について</p>
                <BlockMath math="|\phi_{k+1}(x) - \phi_k(x)| \leq \frac{ML^k|x - x_0|^{k+1}}{(k+1)!}" />
                <p className="mt-2">を帰納法で示す。<InlineMath math="k = 0" /> のときは第1段の評価そのものである。<InlineMath math="k" /> で成り立つとすると、リプシッツ条件より</p>
                <BlockMath math="\begin{aligned} &|\phi_{k+2}(x) - \phi_{k+1}(x)| \\ &\quad \leq \left|\int_{x_0}^{x} L|\phi_{k+1}(t) - \phi_k(t)|\,dt\right| \\ &\quad \leq \left|\int_{x_0}^{x}\frac{ML^{k+1}|t - x_0|^{k+1}}{(k+1)!}\,dt\right| \\ &\quad = \frac{ML^{k+1}|x - x_0|^{k+2}}{(k+2)!} \end{aligned}" />
                <p className="mt-2">となり、<InlineMath math="k + 1" /> でも成り立つ。</p>
                <p className="mt-2">（第3段：一様収束）<InlineMath math="I" /> 上で <InlineMath math="|\phi_{k+1} - \phi_k| \leq c_k" />、<InlineMath math="c_k = ML^kh^{k+1}/(k+1)!" /> であり、<InlineMath math="\sum c_k" /> は指数関数の級数と同様に収束する。ワイエルシュトラスの <InlineMath math="M" /> 判定法により、<InlineMath math="\displaystyle \phi_n = \phi_0 + \sum_{k=0}^{n-1}(\phi_{k+1} - \phi_k)" /> は <InlineMath math="I" /> 上で一様収束する。その極限を <InlineMath math="\phi" /> とすると、<InlineMath math="\phi" /> は連続で <InlineMath math="|\phi(x) - y_0| \leq b" /> をみたす。</p>
                <p className="mt-2">（第4段：極限が解であること）リプシッツ条件より</p>
                <BlockMath math="|f(t, \phi_k(t)) - f(t, \phi(t))| \leq L|\phi_k(t) - \phi(t)|" />
                <p className="mt-2">であるから、<InlineMath math="f(t, \phi_k(t))" /> は <InlineMath math="f(t, \phi(t))" /> に <InlineMath math="I" /> 上で一様収束する。一様収束する関数列では極限と積分が交換できるので、<InlineMath math="\phi_{k+1}" /> の定義式で <InlineMath math="k \to \infty" /> とすると</p>
                <BlockMath math="\phi(x) = y_0 + \int_{x_0}^{x} f(t, \phi(t))\,dt" />
                <p className="mt-2">を得る。Lemma 2.3-1 より、<InlineMath math="\phi" /> は <InlineMath math="I" /> 上の解である。</p>
                <p className="mt-2">（第5段：一意性）<InlineMath math="f" /> は <InlineMath math="R" /> 上で定義されているので、解のグラフは <InlineMath math="R" /> に含まれる。Theorem 2.3-1 を <InlineMath math="D = R" /> として使えば、<InlineMath math="I" /> 上の解は <InlineMath math="\phi" /> に限る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                定理が保証する区間の幅 <InlineMath math="h" /> は、実際の解の存在区間よりかなり狭いことがあります。具体例で <InlineMath math="h" /> を計算してみましょう。
            </p>

            <ContentBox type="example" title="Example 2.3-3 (保証される区間の幅)">
                <p><InlineMath math="y' = y^2" />、<InlineMath math="y(0) = 1" /> に Theorem 2.3-2 を当てはめる。<InlineMath math="a \geq 1/4" /> とし、<InlineMath math="R = [-a, a] \times [1 - b, 1 + b]" /> とする。<InlineMath math="R" /> 上で <InlineMath math="M = (1 + b)^2" /> であり、Example 2.2-4 と同様に <InlineMath math="L = 2(1 + b)" /> のリプシッツ条件をみたす。したがって</p>
                <BlockMath math="h = \min\left(a, \frac{b}{(1 + b)^2}\right)" />
                <p className="mt-2">である。<InlineMath math="g(b) = b/(1 + b)^2" /> は <InlineMath math="g'(b) = (1 - b)/(1 + b)^3" /> より <InlineMath math="b = 1" /> で最大値 <InlineMath math="1/4" /> をとるので、定理から保証されるのは区間 <InlineMath math="[-1/4, 1/4]" /> 上の解である。実際の解 <InlineMath math="1/(1 - x)" /> は <InlineMath math="(-\infty, 1)" /> で存在するので、保証された区間はかなり控えめである。</p>

            </ContentBox>

            <p>
                区間の幅が控えめになるのは、<InlineMath math="R" /> の中での最悪の傾き <InlineMath math="M" /> を使って、解が <InlineMath math="R" /> からはみ出さないことを保証しているためです。
            </p>

            <ContentBox type="remark" title="定理の局所性とベクトル値への拡張">
                <p>Theorem 2.3-2 は、<InlineMath math="x_0" /> の近くでの解の存在と一意性を述べる局所的な定理です。得られた解をどこまで延長できるかは別の問題であり、§3.4 で扱います。また、未知関数がベクトル値 <InlineMath math="\boldsymbol{y} = (y_1, \ldots, y_n)" /> の連立方程式 <InlineMath math="\boldsymbol{y}' = \boldsymbol{f}(x, \boldsymbol{y})" /> に対しても、絶対値をユークリッドノルム <InlineMath math="|\boldsymbol{y}|" /> に置き換え、ベクトル値関数の積分の評価 <InlineMath math="\left|\int \boldsymbol{v}\,dt\right| \leq \left|\int |\boldsymbol{v}|\,dt\right|" /> を使えば、Lemma 2.3-1、Theorem 2.3-1、Theorem 2.3-2 は同じ証明でそのまま成り立ちます。Chapter 6、Chapter 7 では、このベクトル版を用います。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「ピカール＝リンデレーフの定理」の内容を、次にまとめます。続く §2.4 では「逐次近似による証明」に進みます。
            </p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>初期値問題は積分方程式 <InlineMath math="\displaystyle y = y_0 + \int_{x_0}^x f(t, y(t))\,dt" /> と同値である（Lemma 2.3-1）。</li>
                    <li>グロンウォールの不等式 <InlineMath math="u \leq a + L\int u \Rightarrow u \leq ae^{L(x - x_0)}" /> により、リプシッツ条件のもとで解は一意である（Theorem 2.3-1）。</li>
                    <li>ピカール＝リンデレーフの定理：<InlineMath math="f" /> が閉長方形上で連続かつリプシッツ条件をみたせば、<InlineMath math="h = \min(a, b/M)" /> の区間上に解がただ一つ存在する（Theorem 2.3-2）。</li>
                    <li>存在は逐次近似の差を <InlineMath math="ML^k|x - x_0|^{k+1}/(k+1)!" /> で評価して示す。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
