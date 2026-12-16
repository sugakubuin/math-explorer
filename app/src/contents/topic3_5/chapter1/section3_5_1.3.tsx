import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FrobeniusMethodProcedures() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §1.2 で、確定特異点のまわりのフロベニウス級数の係数が漸化式で決まることを見ました。この節では、その級数が実際に収束して解になることを証明し、2 つの指標の差によって第 2 の解の形がどう変わるかを調べます。指標の差が整数のときには、対数項が現れることがあります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">指標方程式の2つの根が、そのまま2つの独立な解を与えるとは限りません。根どうしの位置関係によって、漸化式が正しく働く場合と行き詰まる場合があるからです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">指標の差によるケース分類</h2>

            <p className="leading-relaxed">
                以下、<InlineMath math="x = 0" /> を確定特異点とし、指標を <InlineMath math="\rho_1, \rho_2" /> とします。指標方程式の左辺は <InlineMath math="F(\rho) = (\rho - \rho_1)(\rho - \rho_2)" /> と因数分解できます。漸化式で <InlineMath math="a_n" /> を求めるには <InlineMath math="F(\rho + n) \neq 0" /> が必要なので、指標の差が整数かどうかが問題になります。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (フロベニウスの定理)">
                <p><InlineMath math="x = 0" /> を確定特異点とし、<InlineMath math="xp(x)" /> と <InlineMath math="x^2q(x)" /> の展開が <InlineMath math="|x| < R" /> で収束するとする。指標が実数 <InlineMath math="\rho_1 \ge \rho_2" /> のとき、次が成り立つ。</p>
                <p>(1) <InlineMath math="0 < x < R" /> で、<InlineMath math="\displaystyle y_1 = x^{\rho_1}\sum_{n\ge 0}a_nx^n" />（<InlineMath math="a_0 = 1" />、級数は <InlineMath math="|x| < R" /> で収束）の形の解が存在する。</p>
                <p>(2) <InlineMath math="\rho_1 - \rho_2" /> が整数でなければ、<InlineMath math="\displaystyle y_2 = x^{\rho_2}\sum_{n\ge 0}b_nx^n" />（<InlineMath math="b_0 = 1" />）の形の解も存在し、<InlineMath math="y_1, y_2" /> は線形独立である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\rho" /> を <InlineMath math="\rho_1" /> または（(2) の場合の）<InlineMath math="\rho_2" /> とする。<InlineMath math="d = \rho_1 - \rho_2 \ge 0" /> とおくと</p>
                <BlockMath math="\begin{aligned} F(\rho_1 + n) &= n(n + d), \\ F(\rho_2 + n) &= n(n - d) \end{aligned}" />
                <p>である。前者は <InlineMath math="n \ge 1" /> で <InlineMath math="n^2" /> 以上である。<InlineMath math="d" /> が整数でなければ後者も 0 にならず、<InlineMath math="|n - d|/n \to 1" /> なので、ある <InlineMath math="c \in (0, 1]" /> で <InlineMath math="|F(\rho + n)| \ge cn^2" />（<InlineMath math="n \ge 1" />）となる。よって Proposition 1.2-1 の漸化式から <InlineMath math="a_0 = 1" /> に対して係数 <InlineMath math="a_n" /> がすべて決まる。</p>
                <p>収束を示す。<InlineMath math="0 < r < R" /> をとると、ある <InlineMath math="M" /> で <InlineMath math="|p_k|, |q_k| \le Mr^{-k}" /> となる。<InlineMath math="b_n = |a_n|r^n" /> とおくと、漸化式から <InlineMath math="n \ge 1" /> で</p>
                <BlockMath math="b_n \le \frac{M}{cn^2}\sum_{k=0}^{n-1}(|\rho| + k + 1)b_k \le \frac{C}{n}\sum_{k=0}^{n-1}b_k" />
                <p>である。ここで <InlineMath math="k + 1 \le n" /> と <InlineMath math="|\rho| + n \le (|\rho| + 1)n" /> を使い、<InlineMath math="C = M(|\rho| + 1)/c" /> とおいた。<InlineMath math="\displaystyle B_n = \sum_{k\le n}b_k" /> とおくと <InlineMath math="B_n \le (1 + C/n)B_{n-1}" /> なので、<InlineMath math="1 + t \le e^t" /> と <InlineMath math="\displaystyle \sum_{k\le n}1/k \le 1 + \ln n" /> から</p>
                <BlockMath math="B_n \le B_0\prod_{k=1}^{n}\Big(1 + \frac{C}{k}\Big) \le B_0e^{C}n^{C}" />
                <p>を得る。よって <InlineMath math="|a_n| \le b_n r^{-n} \le B_0e^Cn^Cr^{-n}" /> であり、<InlineMath math="\sum a_nx^n" /> は <InlineMath math="|x| < r" /> で収束する。収束円の内部では項別微分でき、係数が漸化式を満たすので、Proposition 1.2-1 から <InlineMath math="x^\rho\sum a_nx^n" /> は <InlineMath math="0 < x < r" /> で解である。<InlineMath math="r < R" /> は任意である。</p>
                <p>(2) の独立性：<InlineMath math="y_1/y_2 = x^{d}\cdot\frac{1 + a_1x + \cdots}{1 + b_1x + \cdots}" /> は、<InlineMath math="d > 0" /> なので <InlineMath math="x \to +0" /> で 0 に近づき、定数ではない。よって <InlineMath math="y_1, y_2" /> は線形独立である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                指標の差が整数でない場合（ケース I）の典型例を計算します。
            </p>

            <ContentBox type="example" title="Example 1.3-1 (ケース I：指標の差が整数でない場合)">
                <p><InlineMath math="2xy'' + y' + xy = 0" /> を <InlineMath math="2x" /> で割ると <InlineMath math="xp = 1/2" />、<InlineMath math="x^2q = x^2/2" /> なので、指標方程式は <InlineMath math="\rho(\rho - 1) + \rho/2 = 0" />、指標は <InlineMath math="0, 1/2" /> である。<InlineMath math="y = \sum a_nx^{n+\rho}" /> を元の方程式に代入して <InlineMath math="x^{n+\rho-1}" /> の係数を比べると</p>
                <BlockMath math="(n + \rho)(2n + 2\rho - 1)a_n = -a_{n-2}" />
                <p>を得る。<InlineMath math="\rho = 0" /> では <InlineMath math="a_n = -a_{n-2}/(n(2n - 1))" /> から <InlineMath math="a_2 = -1/6" />、<InlineMath math="a_4 = 1/168" /> で</p>
                <BlockMath math="y_2 = 1 - \frac{x^2}{6} + \frac{x^4}{168} - \cdots" />
                <p>である。<InlineMath math="\rho = 1/2" /> では <InlineMath math="a_n = -a_{n-2}/(n(2n + 1))" /> から <InlineMath math="a_2 = -1/10" />、<InlineMath math="a_4 = 1/360" /> で</p>
                <BlockMath math="y_1 = \sqrt{x}\Big(1 - \frac{x^2}{10} + \frac{x^4}{360} - \cdots\Big)" />
                <p>である。検算として <InlineMath math="y_2" /> の 3 項を代入すると、<InlineMath math="2xy_2'' = -\frac{2}{3}x + \frac{1}{7}x^3" />、<InlineMath math="y_2' = -\frac{1}{3}x + \frac{1}{42}x^3" />、<InlineMath math="xy_2 = x - \frac{1}{6}x^3 + \cdots" /> である。<InlineMath math="x" /> の係数は <InlineMath math="-\frac{2}{3} - \frac{1}{3} + 1 = 0" />、<InlineMath math="x^3" /> の係数は <InlineMath math="\frac{6}{42} + \frac{1}{42} - \frac{7}{42} = 0" /> となり、確かに消えている。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">指標の差が整数でなければ、2つの級数解は先頭の冪が異なるので、自然に独立になります。問題が起こるのは残りの場合です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">対数項が現れるケース</h2>

            <p className="leading-relaxed">
                指標が重根のとき（ケース II）は 2 つ目のフロベニウス級数が得られず、差が正の整数のとき（ケース III）は漸化式が途中で <InlineMath math="0 \cdot a_n = (\text{非零})" /> の形になることがあります。どちらの場合も、1 つの解から第 2 の解を作る次の方法が使えます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (階数低下法による第 2 の解)">
                <p><InlineMath math="p, q" /> が区間 <InlineMath math="I" /> で連続で、<InlineMath math="y_1" /> が <InlineMath math="I" /> で 0 にならない解とする。<InlineMath math="P" /> を <InlineMath math="p" /> の原始関数として</p>
                <BlockMath math="y_2 = y_1\int\frac{e^{-P(x)}}{y_1(x)^2}\,dx" />
                <p>とおくと、<InlineMath math="y_2" /> も解であり、<InlineMath math="y_1" /> と線形独立である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y_2 = y_1v" />、<InlineMath math="w = v' = e^{-P}/y_1^2" /> とおく。<InlineMath math="y_1" /> が解であることを使うと</p>
                <BlockMath math="\begin{aligned} &y_2'' + py_2' + qy_2 \\ &= v(y_1'' + py_1' + qy_1) + y_1w' + (2y_1' + py_1)w \\ &= y_1w' + (2y_1' + py_1)w \end{aligned}" />
                <p>である。<InlineMath math="w' = -pw - 2y_1'w/y_1" /> なので、右辺は <InlineMath math="-py_1w - 2y_1'w + 2y_1'w + py_1w = 0" /> となる。よって <InlineMath math="y_2" /> は解である。ロンスキアンは</p>
                <BlockMath math="y_1y_2' - y_1'y_2 = y_1(y_1'v + y_1w) - y_1'y_1v = y_1^2w = e^{-P}" />
                <p>で 0 にならないので、<InlineMath math="y_1, y_2" /> は線形独立である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                重根の場合に、この方法で対数項が現れる様子を見ます。
            </p>

            <ContentBox type="example" title="Example 1.3-2 (ケース II：指標が重根の場合)">
                <p><InlineMath math="x^2y'' - xy' + y = 0" /> では <InlineMath math="p_0 = -1" />、<InlineMath math="q_0 = 1" /> なので、指標方程式は <InlineMath math="\rho^2 - 2\rho + 1 = (\rho - 1)^2 = 0" /> で、指標は重根 <InlineMath math="1" /> である。<InlineMath math="y_1 = x" /> は解である。<InlineMath math="p = -1/x" /> なので <InlineMath math="e^{-P} = e^{\ln x} = x" /> であり、Proposition 1.3-1 から</p>
                <BlockMath math="y_2 = x\int\frac{x}{x^2}\,dx = x\ln x" />
                <p>を得る。実際 <InlineMath math="y_2' = \ln x + 1" />、<InlineMath math="y_2'' = 1/x" /> で、<InlineMath math="x - x(\ln x + 1) + x\ln x = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (ケース III で対数項が現れない例)">
                <p><InlineMath math="xy'' + 2y' - xy = 0" /> では <InlineMath math="xp = 2" />、<InlineMath math="x^2q = -x^2" /> なので、<InlineMath math="F(\rho) = \rho(\rho + 1)" /> で指標は <InlineMath math="0, -1" />（差 1）である。漸化式は <InlineMath math="F(\rho + n)a_n = a_{n-2}" /> である。<InlineMath math="\rho = -1" /> では <InlineMath math="F(n - 1) = n(n - 1)" /> なので、<InlineMath math="n = 1" /> で <InlineMath math="0\cdot a_1 = 0" /> となり、<InlineMath math="a_1" /> は任意にとれる。<InlineMath math="n \ge 2" /> では <InlineMath math="a_n = a_{n-2}/(n(n - 1))" /> である。<InlineMath math="(a_0, a_1) = (1, 0)" /> と <InlineMath math="(0, 1)" /> から</p>
                <BlockMath math="y = \frac{\cosh x}{x}, \qquad y = \frac{\sinh x}{x}" />
                <p>を得る。後者は <InlineMath math="\rho = 0" /> の解と一致する。<InlineMath math="u = xy" /> とおくと方程式は <InlineMath math="u'' = u" /> になるので、確かにこの 2 つが解である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-4 (ケース III で対数項が現れる例)">
                <p>次数 1 のベッセル方程式 <InlineMath math="x^2y'' + xy' + (x^2 - 1)y = 0" /> では <InlineMath math="F(\rho) = \rho^2 - 1" /> で、指標は <InlineMath math="\pm 1" />（差 2）である。漸化式は <InlineMath math="F(\rho + n)a_n = -a_{n-2}" /> である。<InlineMath math="\rho = -1" /> では <InlineMath math="F(n - 1) = n(n - 2)" /> なので、<InlineMath math="n = 2" /> で <InlineMath math="0\cdot a_2 = -a_0" /> となり、<InlineMath math="a_0 \neq 0" /> と矛盾する。よって <InlineMath math="\rho = -1" /> のフロベニウス級数解はない。</p>
                <p><InlineMath math="\rho = 1" /> の解 <InlineMath math="y_1 = \frac{x}{2} - \frac{x^3}{16} + \cdots" />（§1.4 の <InlineMath math="J_1" />）から Proposition 1.3-1 を使う。<InlineMath math="p = 1/x" /> なので <InlineMath math="e^{-P} = 1/x" /> であり、<InlineMath math="y_1^2 = \frac{x^2}{4}(1 - \frac{x^2}{4} + O(x^4))" /> から</p>
                <BlockMath math="\frac{1}{xy_1^2} = \frac{4}{x^3} + \frac{1}{x} + O(x)" />
                <p>となる。積分すると <InlineMath math="-2/x^2 + \ln x + O(x^2)" /> なので</p>
                <BlockMath math="y_2 = y_1\ln x - \frac{1}{x} + O(x)" />
                <p>を得る。第 2 の解は対数項と負べき <InlineMath math="1/x" /> を含む。</p>
            </ContentBox>

            <p className="leading-relaxed">どの場合になるかは、指標方程式を解いた段階で見当がつきます。</p>

            <p className="leading-relaxed">
                以上をまとめると、指標の差が整数でなければ 2 つのフロベニウス級数解があり、重根なら必ず対数項が現れ、差が正の整数なら対数項が現れる場合と現れない場合があります。
            </p>

            <ContentBox type="remark" title="対数項と物理的解釈">
                <p>対数項や負べきを含む第 2 の解は、原点で有界ではありません。円板や球の中心を含む領域の物理的な問題では、解が中心で有界であることを要請するので、こうした解は除外されます。ベッセル方程式では第 1 種ベッセル関数 <InlineMath math="J_\nu" /> だけが残り、太鼓の振動の固有関数になります（§1.4）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「フロベニウス法の解法手順」について見てきました。最後に、要点をまとめておきます。次の §1.4 では「ベッセル方程式とベッセル関数」を扱います。
            </p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>大きいほうの指標 <InlineMath math="\rho_1" /> には、常にフロベニウス級数解が存在し、収束半径は係数の展開の収束半径以上である。</li>
                    <li>指標の差が整数でなければ（ケース I）、2 つのフロベニウス級数解が線形独立な解の組になる。</li>
                    <li>重根のとき（ケース II）は第 2 の解に必ず <InlineMath math="y_1\ln x" /> が現れる。</li>
                    <li>差が正の整数のとき（ケース III）は、漸化式が矛盾すれば対数項が現れ、矛盾しなければ現れない。</li>
                    <li>第 2 の解は、階数低下法 <InlineMath math="y_2 = y_1\int e^{-P}/y_1^2\,dx" /> で求められる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
