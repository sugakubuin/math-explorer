import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ClosedGraphTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">開写像定理から、2つの便利な定理が従います。逆作用素が自動的に連続になるという定理と、グラフが閉じていれば連続になるという定理です。後者は、作用素の有界性を確かめる手間を大きく減らします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">逆作用素定理</h2>
            <p className="leading-relaxed">全単射な有界作用素では、開写像であることは逆写像の連続性そのものです。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (逆作用素定理（有界逆定理）)">
                <p><InlineMath math="X, Y" /> をバナッハ空間とする。<InlineMath math="T \in B(X,Y)" /> が全単射ならば、<InlineMath math="T^{-1} \in B(Y,X)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T^{-1}" /> は線形である。開集合 <InlineMath math="U \subset X" /> の <InlineMath math="T^{-1}" /> による逆像は <InlineMath math="T(U)" /> であり、開写像定理（Theorem 4.4-1）より開である。よって <InlineMath math="T^{-1}" /> は連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">1つの集合に2つの完備なノルムがある場合に適用します。</p>

            <ContentBox type="corollary" title="Corollary 4.5-1 (比較できる完備ノルムは同値)">
                <p>ベクトル空間 <InlineMath math="X" /> が2つのノルム <InlineMath math="\|\cdot\|_a" />、<InlineMath math="\|\cdot\|_b" /> のどちらでもバナッハ空間であり、</p>
                <BlockMath math="\|x\|_a \le C\|x\|_b" />
                <p>が成り立つならば、2つのノルムは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>恒等写像 <InlineMath math="(X, \|\cdot\|_b) \to (X, \|\cdot\|_a)" /> は有界な全単射なので、Theorem 4.5-1 より逆も有界である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この系の対偶は、完備でないことの判定に使えます。</p>

            <ContentBox type="example" title="Example 4.5-1 (完備でないノルムの検出)">
                <p><InlineMath math="C[0,1]" /> では <InlineMath math="\|f\|_1 \le \|f\|_\infty" /> が成り立つが、2つのノルムは同値でない（Example 1.4-2）。<InlineMath math="\|\cdot\|_\infty" /> は完備なので、Corollary 4.5-1 より <InlineMath math="\|\cdot\|_1" /> は完備でない。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの完備なノルムを比較する方法の応用として、2.4 節で触れたシャウダー基底の部分和を調べます。<InlineMath math="\displaystyle x = \sum \alpha_n e_n" /> に対して <InlineMath math="\displaystyle P_N x = \sum_{n \le N} \alpha_n e_n" /> と書きます。</p>

            <ContentBox type="proposition" title="Proposition 4.5-1 (部分和の作用素の一様有界性)">
                <p>バナッハ空間 <InlineMath math="X" /> のシャウダー基底に対し、部分和の作用素 <InlineMath math="P_N" /> は有界で、次が成り立つ。</p>
                <BlockMath math="\sup_N \|P_N\| < \infty" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P_N x \to x" /> なので <InlineMath math="\displaystyle \|x\|_{\ast} = \sup_N \|P_N x\|" /> は有限で、<InlineMath math="\|x\| \le \|x\|_{\ast}" /> を満たすノルムになる。このノルムが完備であることを示す。<InlineMath math="(x^{(k)})" /> を <InlineMath math="\|\cdot\|_{\ast}" /> のコーシー列とすると、各 <InlineMath math="N" /> で <InlineMath math="P_N x^{(k)}" /> はある <InlineMath math="y_N" /> に収束し、収束は <InlineMath math="N" /> について一様である。差 <InlineMath math="P_n - P_{n-1}" /> を考えると第 <InlineMath math="n" /> 係数も収束するので、極限を <InlineMath math="\alpha_n" /> とすれば <InlineMath math="\displaystyle y_N = \sum_{n \le N} \alpha_n e_n" /> である。任意の <InlineMath math="k" /> で次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \|y_N - y_M\| &\le 2\sup_L \|P_L x^{(k)} - y_L\| \\ &\quad + \|P_N x^{(k)} - P_M x^{(k)}\| \end{aligned}" />
                <p><InlineMath math="k" /> を大きくとって第1項を小さくし、次に <InlineMath math="N, M" /> を大きくすると、<InlineMath math="(y_N)" /> はコーシー列とわかる。その極限を <InlineMath math="x" /> とすれば <InlineMath math="\displaystyle x = \sum \alpha_n e_n" />、<InlineMath math="P_N x = y_N" /> であり、<InlineMath math="\|x^{(k)} - x\|_{\ast} \to 0" /> となる。</p>
                <p>よって2つのノルムはともに完備で比較できる。Corollary 4.5-1 より、定数 <InlineMath math="C" /> があって <InlineMath math="\|x\|_{\ast} \le C\|x\|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">閉グラフ定理</h2>
            <p className="leading-relaxed">作用素の連続性を示すには、<InlineMath math="x_n \to x" /> のとき <InlineMath math="Tx_n" /> が収束することと、極限が <InlineMath math="Tx" /> であることの両方を示す必要があります。閉グラフ定理は、前者を仮定してよいことを述べます。</p>

            <ContentBox type="definition" title="Definition 4.5-1 (グラフと閉作用素)">
                <p>線形作用素 <InlineMath math="T : D(T) \to Y" />（<InlineMath math="D(T)" /> は <InlineMath math="X" /> の部分空間）の<b>グラフ（graph）</b>を</p>
                <BlockMath math="G(T) = \{ (x, Tx) \mid x \in D(T) \}" />
                <p>とする。<InlineMath math="G(T)" /> が直積ノルム空間 <InlineMath math="X \times Y" />（ノルムは <InlineMath math="\|x\| + \|y\|" />）で閉であるとき、<InlineMath math="T" /> を<b>閉作用素（closed operator）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-2 (微分は閉作用素)">
                <p><InlineMath math="X = Y = C[0,1]" />、<InlineMath math="D(T) = C^1[0,1]" />、<InlineMath math="Tf = f'" /> とする。<InlineMath math="f_n \to f" />、<InlineMath math="f_n' \to g" /> がともに一様収束すれば、<InlineMath math="f \in C^1" /> かつ <InlineMath math="f' = g" /> である。よって <InlineMath math="T" /> は閉作用素である。Example 3.1-2 で見たように、<InlineMath math="T" /> は有界でない。</p>
            </ContentBox>
            <p className="leading-relaxed">閉作用素であることは、「<InlineMath math="x_n \to x" /> かつ <InlineMath math="Tx_n \to y" /> ならば <InlineMath math="x \in D(T)" /> で <InlineMath math="Tx = y" />」という条件と同じです。定義域が全体なら、これは有界性を意味します。</p>

            <ContentBox type="theorem" title="Theorem 4.5-2 (閉グラフ定理)">
                <p><InlineMath math="X, Y" /> をバナッハ空間、<InlineMath math="T : X \to Y" /> を全体で定義された線形作用素とする。<InlineMath math="G(T)" /> が閉ならば、<InlineMath math="T" /> は有界である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X \times Y" /> はバナッハ空間で、<InlineMath math="G(T)" /> はその閉部分空間なのでバナッハ空間である。射影 <InlineMath math="P : G(T) \to X" />、<InlineMath math="P(x, Tx) = x" /> は有界な全単射である。Theorem 4.5-1 より <InlineMath math="P^{-1}" /> は有界なので、定数 <InlineMath math="C" /> で <InlineMath math="\|x\| + \|Tx\| \le C\|x\|" /> となる。よって <InlineMath math="\|Tx\| \le C\|x\|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定義域が全体でない場合は、Example 4.5-2 のように閉でも非有界になりえます。応用として、内積と両立する作用素の自動的な有界性を示します。</p>

            <ContentBox type="theorem" title="Theorem 4.5-3 (ヘリンガー＝テプリッツの定理)">
                <p><InlineMath math="T : \ell^2 \to \ell^2" /> を全体で定義された線形作用素とし、すべての <InlineMath math="x, y" /> で</p>
                <BlockMath math="\sum_n (Tx)_n \overline{y_n} = \sum_n x_n \overline{(Ty)_n}" />
                <p>が成り立つとする。このとき <InlineMath math="T" /> は有界である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \langle x, y \rangle = \sum x_n \overline{y_n}" /> と書く。<InlineMath math="x_k \to x" />、<InlineMath math="Tx_k \to z" /> とする。任意の <InlineMath math="y" /> に対し、内積の連続性（コーシー＝シュワルツの不等式）より</p>
                <BlockMath math="\begin{aligned} \langle z, y \rangle &= \lim \langle Tx_k, y \rangle \\ &= \lim \langle x_k, Ty \rangle \\ &= \langle x, Ty \rangle = \langle Tx, y \rangle \end{aligned}" />
                <p>となる。<InlineMath math="y = z - Tx" /> とすると <InlineMath math="\|z - Tx\|^2 = 0" /> なので <InlineMath math="z = Tx" /> である。よってグラフは閉で、Theorem 4.5-2 より <InlineMath math="T" /> は有界である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">閉グラフ定理の典型的な使い方を、もう1つ見ます。</p>

            <ContentBox type="example" title="Example 4.5-3 (射影の連続性)">
                <p>バナッハ空間 <InlineMath math="X" /> が閉部分空間 <InlineMath math="M, N" /> の直和 <InlineMath math="X = M \oplus N" /> であるとする。<InlineMath math="x = m + n" /> に <InlineMath math="Px = m" /> を対応させる射影は有界である。実際、<InlineMath math="x_k \to x" />、<InlineMath math="Px_k \to z" /> ならば、<InlineMath math="z \in M" /> かつ <InlineMath math="\displaystyle x - z = \lim(x_k - Px_k) \in N" /> なので <InlineMath math="Px = z" /> となり、グラフが閉である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="量子力学への含意">
                <p>Theorem 4.5-3 の仮定は、物理量を表す作用素の「対称性」です。量子力学の位置や運動量の作用素は有界でないので、この定理により、ヒルベルト空間全体では定義できません。非有界作用素の定義域を丁寧に扱う必要があるのはこのためで、10.6 節以降で詳しく調べます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>バナッハ空間の間の有界な全単射の逆は有界である（Theorem 4.5-1）。</li>
                    <li>全体で定義されグラフが閉な線形作用素は有界である（Theorem 4.5-2）。</li>
                    <li>対称な作用素が空間全体で定義されていれば有界である（Theorem 4.5-3）。</li>
                    <li>微分作用素は、閉だが有界でない作用素の代表例である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
