import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigP25 } from '../figures/Figures';

export default function EllipticEigenvalues() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">楕円型作用素の固有値問題 <InlineMath math="Lu = \lambda u" />（<InlineMath math="u = 0" /> on <InlineMath math="\partial\Omega" />）は、振動する膜の固有振動数や、熱の拡散の減衰率を決めます。有限次元の対称行列には、直交する固有ベクトルの基底がありますが、微分作用素は無限次元で、固有値が連続的に現れることもあります。しかし、有界領域でディリクレ条件を課すと、固有値は離散的に並び、固有関数が完全な基底をなします。この節では、これを、レリッヒ＝コンドラショフのコンパクト性（§1.5）とヒルベルト空間のスペクトル定理から示します。</p>

            <p className="leading-relaxed">この節では、<InlineMath math="a_{ij} = a_{ji}" />、<InlineMath math="b_i = 0" />、<InlineMath math="c \ge 0" /> とし、<InlineMath math="\Omega" /> は有界な開集合とします。<InlineMath math="B" /> は対称で、<InlineMath math="H_0^1(\Omega)" /> 上で有界かつ強圧的です（Proposition 1.7-1）。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">固有値と固有関数</h2>

            <ContentBox type="definition" title="Definition 2.5-1 (ディリクレ固有値問題)">
                <p><InlineMath math="\lambda \in \mathbb{R}" /> が <InlineMath math="L" /> の<b>固有値</b>であるとは、<InlineMath math="u \in H_0^1(\Omega)" />、<InlineMath math="u \ne 0" /> で、すべての <InlineMath math="v \in H_0^1(\Omega)" /> について、次が成り立つものが存在することをいう。</p>
                <BlockMath math="B[u, v] = \lambda\,(u, v)_{L^2}" />
                <p>このとき、<InlineMath math="u" /> を <InlineMath math="\lambda" /> に対する<b>固有関数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-1 (区間と正方形の固有値)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="L = -d^2/dx^2" /> では、<InlineMath math="u_k = \sqrt{2}\sin k\pi x" /> が、固有値 <InlineMath math="\lambda_k = k^2\pi^2" />（<InlineMath math="k = 1, 2, \dots" />）の固有関数である。実際、<InlineMath math="u_k \in H_0^1" /> で、<InlineMath math="v \in H_0^1" /> について、<InlineMath math="\displaystyle \int u_k'v' = k^2\pi^2\int u_kv" /> が、部分積分から成り立つ。</p>
                <p><InlineMath math="\Omega = (0, 1)^2" />、<InlineMath math="L = -\Delta" /> では、<InlineMath math="u_{km}(x, y) = 2\sin k\pi x\,\sin m\pi y" /> が、固有値 <InlineMath math="\pi^2(k^2 + m^2)" /> の固有関数である。たとえば、<InlineMath math="\lambda = 5\pi^2" /> には、<InlineMath math="(k, m) = (1, 2)" /> と <InlineMath math="(2, 1)" /> の 2 つが対応し、重複度は <InlineMath math="2" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.5-1" caption={<>区間 <InlineMath math="(0, 1)" /> の固有関数 <InlineMath math="\sin k\pi x" />（<InlineMath math="k = 1, 2, 3" />。Example 2.5-1。<InlineMath math="k" /> が大きいほど、節の数が増える）</>}>
                <FigP25 />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">固有関数による基底</h2>

            <ContentBox type="theorem" title="Theorem 2.5-1 (固有値問題のスペクトル分解)">
                <p>固有値は、すべて正で、次のように並べられる。</p>
                <BlockMath math="0 < \lambda_1 \le \lambda_2 \le \lambda_3 \le \cdots \to \infty" />
                <p>各固有値の重複度は有限である。対応する固有関数 <InlineMath math="w_k" /> を、<InlineMath math="(w_k, w_l)_{L^2} = \delta_{kl}" /> となるように選べる。このとき、<InlineMath math="\{w_k\}" /> は <InlineMath math="L^2(\Omega)" /> の正規直交基底で、<InlineMath math="\{w_k/\sqrt{\lambda_k}\}" /> は、<InlineMath math="B" /> を内積とする <InlineMath math="H_0^1(\Omega)" /> の正規直交基底である。</p>
            </ContentBox>

            <p className="leading-relaxed">証明の方針です。弱解を返す作用素 <InlineMath math="S" /> は、<InlineMath math="H_0^1" /> から <InlineMath math="L^2" /> へのコンパクト埋め込み（Theorem 1.5-1）のおかげで、<InlineMath math="L^2" /> のコンパクトな作用素になります。コンパクトで対称な作用素の固有値と固有ベクトルの理論から、固有値の列と、正規直交基底が得られます。</p>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \in L^2" /> に対し、Theorem 2.2-1 の弱解を <InlineMath math="Sf = u" /> とおく。<InlineMath math="S" /> は <InlineMath math="L^2 \to H_0^1" /> の有界作用素で、<InlineMath math="\iota: H_0^1 \to L^2" /> はコンパクト（Theorem 1.5-1）なので、<InlineMath math="\iota \circ S" /> は、<InlineMath math="L^2" /> のコンパクト作用素である。以下、これも <InlineMath math="S" /> と書く。</p>
                <p><InlineMath math="S" /> は自己共役である。実際、<InlineMath math="u = Sf" />、<InlineMath math="w = Sg" /> について、<InlineMath math="(Sf, g) = (u, g) = B[w, u] = B[u, w] = (f, w) = (f, Sg)" /> である。<InlineMath math="S" /> は正である。<InlineMath math="(Sf, f) = B[u, u] > 0" />（<InlineMath math="f \ne 0" /> なら <InlineMath math="u \ne 0" />）で、単射でもある。</p>
                <p>コンパクト自己共役作用素のスペクトル定理（ヒルベルト＝シュミットの展開定理、4-1 関数解析 の Theorem 9.3-2）により、<InlineMath math="S" /> の正の固有値 <InlineMath math="\mu_1 \ge \mu_2 \ge \dots \to 0" />（重複度有限）と、<InlineMath math="L^2" /> の正規直交系 <InlineMath math="\{w_k\}" /> があり、<InlineMath math="S" /> の単射性により、<InlineMath math="\{w_k\}" /> は完全である。<InlineMath math="Sw_k = \mu_kw_k" /> は、<InlineMath math="L(\mu_kw_k) = w_k" />、すなわち <InlineMath math="B[w_k, v] = \mu_k^{-1}(w_k, v)" /> と同値なので、<InlineMath math="\lambda_k = 1/\mu_k" /> は <InlineMath math="L" /> の固有値で、<InlineMath math="\lambda_k \to \infty" /> である。逆に、<InlineMath math="L" /> の固有値 <InlineMath math="\lambda" /> に対し、固有関数は <InlineMath math="S" /> の固有関数である。</p>
                <p><InlineMath math="B[w_k, w_l] = \lambda_k(w_k, w_l) = \lambda_k\delta_{kl}" /> なので、<InlineMath math="\{w_k/\sqrt{\lambda_k}\}" /> は <InlineMath math="B" /> について正規直交である。完全性は、<InlineMath math="v \in H_0^1" /> が <InlineMath math="B[v, w_k] = 0" />（すべての <InlineMath math="k" />）ならば、<InlineMath math="\lambda_k(v, w_k) = 0" /> で、<InlineMath math="\{w_k\}" /> の完全性により <InlineMath math="v = 0" /> となることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">各固有値は、レイリー商の最小値として特徴づけられます。これは、固有値を、具体的な関数を代入して上から評価する方法を与えます。</p>

            <ContentBox type="theorem" title="Theorem 2.5-2 (レイリー商による特徴づけ)">
                <p>次が成り立つ。</p>
                <BlockMath math="\lambda_1 = \min_{v \in H_0^1\setminus\{0\}}\frac{B[v, v]}{\|v\|_{L^2}^2}, \qquad \lambda_k = \min_{\substack{v \in H_0^1\setminus\{0\} \\ v \perp w_1, \dots, w_{k-1}}}\frac{B[v, v]}{\|v\|_{L^2}^2}" />
                <p>最小値は、それぞれ <InlineMath math="w_1" /> と <InlineMath math="w_k" /> でとられる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v \in H_0^1" /> を、Theorem 2.5-1 の基底で、<InlineMath math="\displaystyle v = \displaystyle \sum_kc_kw_k" />（<InlineMath math="c_k = (v, w_k)" />）と展開する。<InlineMath math="B" /> について正規直交な基底での展開なので、<InlineMath math="\displaystyle B[v, v] = \displaystyle \sum_k\lambda_kc_k^2" /> で、<InlineMath math="\|v\|_2^2 = \displaystyle \sum c_k^2" /> である。<InlineMath math="\lambda_1 \le \lambda_2 \le \cdots" /> により、<InlineMath math="B[v, v] \ge \lambda_1\sum c_k^2" /> で、<InlineMath math="v = w_1" /> で等号である。等号は、<InlineMath math="\lambda_k > \lambda_1" /> をみたす <InlineMath math="k" /> で <InlineMath math="c_k = 0" /> のとき、すなわち、<InlineMath math="v" /> が <InlineMath math="\lambda_1" /> の固有空間に属するときに限って成り立つので、レイリー商を最小にする関数は、固有関数である。<InlineMath math="v \perp w_1, \dots, w_{k-1}" /> のときは、和が <InlineMath math="k" /> 番目から始まり、<InlineMath math="B[v, v] \ge \lambda_k\|v\|_2^2" /> で、<InlineMath math="v = w_k" /> で等号である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例で、上からの評価を確かめます。</p>

            <ContentBox type="example" title="Example 2.5-2 (試験関数による評価)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="L = -d^2/dx^2" />（<InlineMath math="\lambda_1 = \pi^2 \approx 9.8696" />）とし、試験関数 <InlineMath math="v = x(1 - x) \in H_0^1" /> を代入する。<InlineMath math="\displaystyle \int_0^1v'^2dx = \int_0^1(1 - 2x)^2dx = \dfrac{1}{3}" />、<InlineMath math="\displaystyle \int_0^1v^2dx = \int_0^1x^2(1 - x)^2dx = \dfrac{1}{30}" /> なので、次を得る。</p>
                <BlockMath math="\lambda_1 \le \frac{1/3}{1/30} = 10" />
                <p>真の値 <InlineMath math="\pi^2 \approx 9.8696" /> との差は、約 <InlineMath math="1.3\%" /> にすぎない。この方法（レイリー＝リッツ法）は、複雑な領域の固有値を数値的に評価するときに使われる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第 1 固有値の性質</h2>

            <p className="leading-relaxed">第 1 固有値には、符号に関する特別な性質があります。</p>

            <ContentBox type="theorem" title="Theorem 2.5-3 (第 1 固有値の単純性と第 1 固有関数の符号)">
                <p><InlineMath math="L = -\Delta" /> とし、<InlineMath math="\Omega" /> を連結とする。第 1 固有値 <InlineMath math="\lambda_1" /> は単純（重複度 <InlineMath math="1" />）で、対応する固有関数は、<InlineMath math="\Omega" /> 全体で符号が変わらず、<InlineMath math="0" /> にならない。</p>
            </ContentBox>

            <p className="leading-relaxed">証明の方針です。第 1 固有関数 <InlineMath math="w" /> の絶対値 <InlineMath math="|w|" /> も、同じレイリー商の値をもつので、最小元になり、固有関数です。このことから、<InlineMath math="w" /> が符号を変えないことと、固有空間が 1 次元であることを導きます。</p>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w" /> を <InlineMath math="\lambda_1" /> の固有関数とする。<InlineMath math="|w| \in H_0^1" /> で <InlineMath math="\nabla|w| = \operatorname{sgn}(w)\nabla w" />（Proposition 1.3-1 から従う）なので、<InlineMath math="\|\nabla|w|\|_2 = \|\nabla w\|_2" />、<InlineMath math="\||w|\|_2 = \|w\|_2" /> で、<InlineMath math="|w|" /> もレイリー商を最小にする。最小元は固有関数なので（Theorem 2.5-2 の等号の議論）、<InlineMath math="-\Delta|w| = \lambda_1|w| \ge 0" /> が弱い意味で成り立つ。右辺 <InlineMath math="\lambda_1|w|" /> が <InlineMath math="H^1" /> に属することから、Theorem 2.3-2 を <InlineMath math="m = 0, 1, 2, \dots" /> と順に使うと、<InlineMath math="|w| \in H^m_{\mathrm{loc}}" />（すべての <InlineMath math="m" />）が従い、埋め込み定理（Theorem 1.4-4）により、<InlineMath math="|w| \in C^\infty(\Omega)" /> である。</p>
                <p><InlineMath math="-|w|" /> は、<InlineMath math="\Delta(-|w|) = \lambda_1|w| \ge 0" /> をみたす。つまり、<InlineMath math="L(-|w|) \le 0" /> で、強最大値原理（Theorem 2.4-2）により、<InlineMath math="-|w|" /> が内点で最大値 <InlineMath math="0" /> をとれば、<InlineMath math="-|w| \equiv 0" /> となるので、<InlineMath math="w \not\equiv 0" /> である限り、<InlineMath math="|w| > 0" /> である。したがって、<InlineMath math="w" /> は連続で <InlineMath math="0" /> にならず、<InlineMath math="\Omega" /> が連結なので、符号が一定である。</p>
                <p><InlineMath math="\lambda_1" /> の固有空間の 2 つの固有関数 <InlineMath math="w, \tilde{w}" /> が、どちらも符号が一定ならば、積分 <InlineMath math="\displaystyle \int w\tilde{w}\,dx \ne 0" /> なので、直交しない。固有空間に、直交する 2 つの元があれば、それぞれが符号一定でなければならず、矛盾する。よって、固有空間は 1 次元である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最後に、固有関数展開が、方程式を具体的に解く方法を与えることを、例で確かめます。</p>

            <ContentBox type="example" title="Example 2.5-3 (固有関数展開による解)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="-u'' = 1" />、<InlineMath math="u(0) = u(1) = 0" /> の解を、<InlineMath math="\displaystyle u = \displaystyle \sum_k\dfrac{(f, w_k)}{\lambda_k}w_k" />（<InlineMath math="f = 1" />）で展開する。<InlineMath math="\displaystyle (f, w_k) = \displaystyle \int_0^1\sqrt{2}\sin k\pi x\,dx = \dfrac{\sqrt{2}(1 - \cos k\pi)}{k\pi}" /> は、<InlineMath math="k" /> が奇数のとき <InlineMath math="\dfrac{2\sqrt{2}}{k\pi}" />、偶数のとき <InlineMath math="0" /> である。したがって、次を得る。</p>
                <BlockMath math="u(x) = \sum_{k\text{ 奇数}}\frac{4}{k^3\pi^3}\sin k\pi x" />
                <p><InlineMath math="x = 1/2" /> では、<InlineMath math="\sin\dfrac{k\pi}{2} = (-1)^{(k-1)/2}" /> なので、<InlineMath math="u\bigl(\tfrac{1}{2}\bigr) = \dfrac{4}{\pi^3}\Bigl(1 - \dfrac{1}{27} + \dfrac{1}{125} - \cdots\Bigr) = \dfrac{4}{\pi^3}\cdot\dfrac{\pi^3}{32} = \dfrac{1}{8}" /> で、これは、Example 2.1-1 の解 <InlineMath math="\dfrac{x(1 - x)}{2}" /> の <InlineMath math="x = 1/2" /> での値 <InlineMath math="\dfrac{1}{8}" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、固有値の分布が、領域の形について何を教えるかを述べます。</p>

            <ContentBox type="remark" title="固有値の漸近分布と領域の形">
                <p>固有値の個数 <InlineMath math="N(\lambda) = \#\{k : \lambda_k \le \lambda\}" /> は、ワイルの漸近公式 <InlineMath math="N(\lambda) \sim \dfrac{\omega_n|\Omega|}{(2\pi)^n}\lambda^{n/2}" /> に従います（<InlineMath math="\omega_n" /> は単位球の体積）。固有値のスペクトルから、領域の体積が分かります。また、同じ体積の領域の中で、<InlineMath math="\lambda_1" /> が最小となるのは球であること（ファーバー＝クラーン不等式）が知られています。「太鼓の形は聞こえるか」という問題（カッツ）は、固有値の集合が、領域の形を決定するかを問います。</p>
                <p>次の章では、この固有関数の基底を使って、熱方程式と波動方程式の弱解を構成します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、楕円型作用素の固有値問題を、コンパクト作用素の理論で解きました。</p>

            <ContentBox type="note" title="§2.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>固有値は、<InlineMath math="0 < \lambda_1 \le \lambda_2 \le \cdots \to \infty" /> と並び、固有関数 <InlineMath math="\{w_k\}" /> は <InlineMath math="L^2" /> の正規直交基底をなす（Theorem 2.5-1）。証明は、解作用素 <InlineMath math="S" /> のコンパクト性と自己共役性による。</li>
                    <li>固有値は、レイリー商の最小値として特徴づけられる（Theorem 2.5-2）。</li>
                    <li><InlineMath math="-\Delta" /> で、連結な領域の第 1 固有値は単純で、第 1 固有関数は符号が一定である（Theorem 2.5-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
