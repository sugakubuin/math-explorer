import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_4_1, Fig4_4_2 } from '../figures/Figures';

export default function ZerosAndGaussQuadrature() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">直交多項式の零点は、規則正しく並びます。この零点を分点に選ぶと、少ない点数で非常に精度の高い数値積分公式が得られます。これがガウス型求積公式です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">直交多項式は、区間の中で何度も符号を変えながら振動します。零点がどこにどう並ぶかは、直交性だけから決まります。そして、その零点が数値積分の最適な分点を与えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">零点の分布</h2>

            <ContentBox type="theorem" title="Theorem 4.4-1 (零点の位置)">
                <p>直交多項式 <InlineMath math="p_n" /> の零点は <InlineMath math="n" /> 個すべて実数の単根で、区間 <InlineMath math="I" /> の内部にある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p_n" /> が <InlineMath math="I" /> 内で符号を変える点を <InlineMath math="x_1, \dots, x_k" /> とする。<InlineMath math="k < n" /> ならば、<InlineMath math="\displaystyle q = \prod(x-x_j)" /> は <InlineMath math="n" /> 次未満で、<InlineMath math="p_nq" /> は <InlineMath math="I" /> で符号を変えず、恒等的に <InlineMath math="0" /> でもない。よって <InlineMath math="\langle p_n, q\rangle \ne 0" /> となり、直交性に反する。したがって <InlineMath math="k = n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">さらに、次数が1つ違う多項式の零点は交互に現れます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (零点の交錯)">
                <p><InlineMath math="p_{n+1}" /> の隣り合う2つの零点の間には、<InlineMath math="p_n" /> の零点がちょうど1つある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>クリストッフェル＝ダルブーの公式で <InlineMath math="y \to x" /> とすると</p>
                <BlockMath math="\sum_{k=0}^n\frac{p_k(x)^2}{h_k} = \frac{p_{n+1}'p_n - p_n'p_{n+1}}{h_n} > 0" />
                <p>である。よって <InlineMath math="p_{n+1}" /> の零点では <InlineMath math="p_{n+1}'p_n > 0" /> となる。隣り合う単根で <InlineMath math="p_{n+1}'" /> の符号は反転するから、<InlineMath math="p_n" /> の符号も反転し、その間に零点がある。区間は <InlineMath math="n" /> 個、<InlineMath math="p_n" /> の零点も <InlineMath math="n" /> 個なので、各区間にちょうど1つである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ルジャンドル多項式で、零点の並び方を見ます。</p>

            <ContentBox type="example" title="Example 4.4-1 (ルジャンドル多項式)">
                <p><InlineMath math="P_2" /> の零点は <InlineMath math="\pm1/\sqrt{3}" />、<InlineMath math="P_3" /> の零点は <InlineMath math="0" /> と <InlineMath math="\pm\sqrt{3/5}" /> である。<InlineMath math="-0.775 < -0.577 < 0 < 0.577 < 0.775" /> と交互に並ぶ。</p>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<><InlineMath math="P_2" /> と <InlineMath math="P_3" /> の零点の交錯。</>}>
                <Fig4_4_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ふつうの補間型の公式では、分点を <InlineMath math="n" /> 個とると、次数が <InlineMath math="n" /> 未満の多項式を正確に積分できます。分点の位置も自由に選べば、その範囲はほぼ2倍に広がります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス型求積公式</h2>

            <ContentBox type="theorem" title="Theorem 4.4-3 (ガウス型求積公式)">
                <p><InlineMath math="x_1, \dots, x_n" /> を <InlineMath math="p_n" /> の零点とする。次の多項式を<b>ラグランジュ補間の基本多項式</b>という。<InlineMath math="\ell_j(x_k) = \delta_{jk}" /> である。</p>
                <BlockMath math="\ell_j(x) = \prod_{k\ne j}\frac{x-x_k}{x_j-x_k}" />
                <p><InlineMath math="\displaystyle \lambda_j = \int_I\ell_jw\,dx" /> とおく。<InlineMath math="2n-1" /> 次以下の多項式 <InlineMath math="f" /> について、次が成り立つ。</p>
                <BlockMath math="\int_If\,w\,dx = \sum_{j=1}^n\lambda_j\,f(x_j)" />
                <p>さらに重み <InlineMath math="\lambda_j" /> は正で、次の式で表せる。</p>
                <BlockMath math="\lambda_j = \frac{h_{n-1}}{p_n'(x_j)\,p_{n-1}(x_j)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f = qp_n + r" />（<InlineMath math="q" />、<InlineMath math="r" /> は <InlineMath math="n-1" /> 次以下）と割り算する。直交性より <InlineMath math="\int fw = \int rw" /> である。<InlineMath math="r" /> は <InlineMath math="n" /> 点での値の補間で正確に表せるので <InlineMath math="\displaystyle \int rw = \sum\lambda_jr(x_j)" />、また <InlineMath math="r(x_j) = f(x_j)" /> である。<InlineMath math="f = \ell_j^2" /> に適用すると <InlineMath math="\lambda_j = \int\ell_j^2w > 0" /> である。次にクリストッフェル＝ダルブーの公式（Theorem 4.1-3）の <InlineMath math="n" /> を <InlineMath math="n-1" /> にして <InlineMath math="y = x_j" /> とすると</p>
                <BlockMath math="\begin{aligned} &\sum_{k<n}\frac{p_k(x)p_k(x_j)}{h_k} \\ &\quad = \frac{p_n(x)\,p_{n-1}(x_j)}{h_{n-1}\,(x-x_j)} \end{aligned}" />
                <p>である。<InlineMath math="w" /> を掛けて積分すると、左辺は <InlineMath math="k = 0" /> の項だけが残って <InlineMath math="1" /> になる。右辺は <InlineMath math="p_n/(x-x_j) = p_n'(x_j)\ell_j" /> を使えば求まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最も簡単な場合を書き下します。</p>

            <ContentBox type="example" title="Example 4.4-2 (2点のガウス＝ルジャンドル公式)">
                <p><InlineMath math="n = 2" /> のとき分点は <InlineMath math="\pm1/\sqrt{3}" />、重みはともに <InlineMath math="1" /> である。3次以下の多項式について、次の式は正確である。</p>
                <BlockMath math="\int_{-1}^1f\,dx = f\left(-\tfrac{1}{\sqrt{3}}\right) + f\left(\tfrac{1}{\sqrt{3}}\right)" />
            </ContentBox>

            <Figure label="Figure 4.4-2" caption={<>2 点のガウス＝ルジャンドル公式。</>}>
                <Fig4_4_2 />
            </Figure>
            <p className="leading-relaxed">一般の滑らかな関数に対する誤差も、直交多項式で表せます。</p>

            <ContentBox type="lemma" title="Lemma 4.4-1 (エルミート補間)">
                <p><InlineMath math="x_1, \dots, x_n" /> を <InlineMath math="[a,b]" /> の相異なる点、<InlineMath math="f \in C^{2n}[a,b]" />、<InlineMath math="\displaystyle \pi(x) = \prod(x-x_j)" /> とする。各点で <InlineMath math="H(x_j) = f(x_j)" />、<InlineMath math="H'(x_j) = f'(x_j)" /> となる <InlineMath math="2n-1" /> 次以下の多項式 <InlineMath math="H" /> が存在する（<b>エルミート補間</b>）。各 <InlineMath math="x \in [a,b]" /> に対し、ある <InlineMath math="\eta \in [a,b]" /> で次が成り立つ。</p>
                <BlockMath math="f(x) - H(x) = \frac{f^{(2n)}(\eta)}{(2n)!}\,\pi(x)^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次の多項式が条件を満たすことは、<InlineMath math="\ell_j(x_k) = \delta_{jk}" /> を使って確かめられる。</p>
                <BlockMath math="\begin{aligned} H &= \sum_{j=1}^n\ell_j^2\,\Bigl[f'(x_j)(x-x_j) \\ &\quad + f(x_j)\bigl(1 - 2\ell_j'(x_j)(x-x_j)\bigr)\Bigr] \end{aligned}" />
                <p><InlineMath math="x" /> がどの <InlineMath math="x_j" /> とも異なるとき、<InlineMath math="c = (f(x)-H(x))/\pi(x)^2" />、<InlineMath math="g = f - H - c\,\pi^2" /> とおく。<InlineMath math="g" /> は <InlineMath math="n+1" /> 個の点 <InlineMath math="x, x_1, \dots, x_n" /> で <InlineMath math="0" /> になる。ロルの定理で得られる <InlineMath math="n" /> 個の点と、<InlineMath math="g'(x_j) = 0" /> となる <InlineMath math="n" /> 個の点を合わせると、<InlineMath math="g'" /> は <InlineMath math="2n" /> 個の零点をもつ。ロルの定理を繰り返すと <InlineMath math="g^{(2n)}(\eta) = 0" /> となる <InlineMath math="\eta" /> があり、これが主張の式である。<InlineMath math="x = x_j" /> のときは両辺とも <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補間を使うと、求積公式の誤差を表せます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-4 (誤差の公式)">
                <p><InlineMath math="I" /> は有界で、<InlineMath math="f" /> は閉区間上 <InlineMath math="C^{2n}" /> 級とする。<InlineMath math="p_n" /> をモニックにとると、ある点 <InlineMath math="\xi" /> で次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\int_If\,w\,dx - \sum_{j=1}^n\lambda_j\,f(x_j) \\ &= \frac{f^{(2n)}(\xi)}{(2n)!}\,h_n \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>分点に関する <InlineMath math="f" /> のエルミート補間を <InlineMath math="H" /> とする。<InlineMath math="p_n" /> はモニックなので、Lemma 4.4-1 の <InlineMath math="\pi" /> は <InlineMath math="p_n" /> である。求積公式は <InlineMath math="H" /> に正確なので、左辺は <InlineMath math="\int(f-H)w" /> に等しい。<InlineMath math="p_n^2w \ge 0" /> だから、積分の平均値の定理（中間値の定理）により結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">2点の公式で、誤差を具体的に計算します。</p>

            <ContentBox type="example" title="Example 4.4-3 (誤差の大きさ)">
                <p><InlineMath math="n = 2" />、重み <InlineMath math="1" /> では <InlineMath math="\displaystyle h_2 = \int_{-1}^1(x^2-1/3)^2dx = 8/45" /> なので、誤差は <InlineMath math="f^{(4)}(\xi)/135" /> である。<InlineMath math="f = x^4" /> では、積分 <InlineMath math="2/5" /> と近似値 <InlineMath math="2/9" /> の差 <InlineMath math="8/45" /> と一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">点数を増やせば、すべての連続関数で近似値は積分に収束します。</p>

            <ContentBox type="corollary" title="Corollary 4.4-1 (求積公式の収束)">
                <p><InlineMath math="I" /> が有界で <InlineMath math="f" /> が閉区間上連続ならば、<InlineMath math="n" /> 点のガウス型求積公式の値は、<InlineMath math="n \to \infty" /> で <InlineMath math="\displaystyle \int_If\,w\,dx" /> に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> に対し、ワイエルシュトラスの近似定理により、<InlineMath math="|f-q| < \varepsilon" /> となる多項式 <InlineMath math="q" /> をとる。<InlineMath math="2n-1" /> が <InlineMath math="q" /> の次数以上なら、<InlineMath math="q" /> には公式が正確である。重みは正で和が <InlineMath math="\int w" /> なので、誤差は <InlineMath math="2\varepsilon\int w" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">重みがすべて正であることは、数値計算の安定性にとって重要です。関数値の誤差が打ち消し合いによって拡大することがなく、点数を増やしても公式が不安定になりません。</p>
            <p className="leading-relaxed">ガウス型の公式では、分点と重みをあらかじめ計算して表にしておけます。関数の値を分点で求めて重みを掛けて足すだけなので、実際の計算はとても簡単です。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="なぜ精度が高いのか">
                <p>分点と重みを合わせると自由度は <InlineMath math="2n" /> 個です。ガウスの公式は、そのすべてを使って <InlineMath math="2n" /> 次元の空間（<InlineMath math="2n-1" /> 次以下の多項式）を正確に積分します。分点を等間隔に固定する公式では、正確に積分できる次数はおよそ半分にとどまります。また重みが常に正なので、数値的にも安定です。</p>
            </ContentBox>
            <p className="leading-relaxed">直交性という抽象的な性質が、数値計算の実用的な公式を生みました。次節では、直交多項式で一般の関数を展開できることを調べます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>零点は区間内の単根で、隣り合う次数どうしで交錯する（Theorem 4.4-1、Theorem 4.4-2）。</li>
                    <li>零点を分点にする求積公式は、<InlineMath math="2n-1" /> 次まで正確で、重みは正である（Theorem 4.4-3）。</li>
                    <li>誤差は <InlineMath math="f^{(2n)}" /> とノルム <InlineMath math="h_n" /> で表せる（Theorem 4.4-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
