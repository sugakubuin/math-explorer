import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigH62 } from '../figures/Figures';

export default function WaveletBases() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、多重解像度解析（MRA）の入れ子の空間 <InlineMath math="V_j" /> と、スケーリング関数 <InlineMath math="\varphi" /> を調べました。<InlineMath math="V_j" /> は解像度 <InlineMath math="2^{-j}" /> での近似に対応するので、<InlineMath math="V_{j+1}" /> と <InlineMath math="V_j" /> の差が、解像度を 1 段階上げたときに加わる細部の情報です。この差の空間の正規直交基底を作る関数が、ウェーブレット（小さな波）です。</p>

            <p className="leading-relaxed">この節では、<InlineMath math="V_0" /> と <InlineMath math="V_1" /> の直交補空間 <InlineMath math="W_0" /> の基底を与えるウェーブレット <InlineMath math="\psi" /> を、フィルター <InlineMath math="m_0" /> から構成し、<InlineMath math="\{\psi_{j,k}\}" /> が <InlineMath math="L^2(\mathbb{R})" /> の正規直交基底になることを示します。さらに、近似係数と細部係数を、2 つのフィルターの畳み込みと間引きで計算する高速アルゴリズムを導きます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ウェーブレットの構成</h2>

            <ContentBox type="definition" title="Definition 6.2-1 (ウェーブレット空間とウェーブレット)">
                <p>MRA <InlineMath math="\{V_j\}" /> に対し、<InlineMath math="W_j" /> を、<InlineMath math="V_j" /> の <InlineMath math="V_{j+1}" /> における直交補空間とする。すなわち、次が成り立つ。</p>
                <BlockMath math="V_{j+1} = V_j \oplus W_j, \qquad W_j \perp V_j" />
                <p><InlineMath math="\{\psi(\cdot - k)\}_{k \in \mathbb{Z}}" /> が <InlineMath math="W_0" /> の正規直交基底となる関数 <InlineMath math="\psi \in W_0" /> を、<b>ウェーブレット</b>（<b>マザーウェーブレット</b>）という。<InlineMath math="\psi_{j,k}(x) = 2^{j/2}\psi(2^jx - k)" /> とおく。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (ハールのウェーブレット)">
                <p>ハールの MRA では、<InlineMath math="V_1" /> の元は、長さ <InlineMath math="1/2" /> の区間で定数で、<InlineMath math="V_0" /> の元は、長さ <InlineMath math="1" /> の区間で定数である。<InlineMath math="V_0" /> に直交する部分は、各単位区間 <InlineMath math="[k, k + 1)" /> で、平均が 0 となる関数である。この空間は、次の <InlineMath math="\psi" /> の整数平行移動で張られる。</p>
                <BlockMath math="\begin{aligned}\psi(x) &= \mathbf{1}_{[0, 1/2)}(x) - \mathbf{1}_{[1/2, 1)}(x) \\ &= \varphi(2x) - \varphi(2x - 1)\end{aligned}" />
                <p><InlineMath math="\|\psi\|_2 = 1" /> で、<InlineMath math="\psi(\cdot - k)" /> は台が重ならないので、正規直交である。</p>
            </ContentBox>

            <p className="leading-relaxed">ウェーブレットは、スケーリング関数のフィルター <InlineMath math="m_0" /> から、次のように具体的に作れます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (ウェーブレットの構成)">
                <p><InlineMath math="\{V_j\}" /> を MRA、<InlineMath math="\varphi" /> をスケーリング関数、<InlineMath math="m_0" /> を Proposition 6.1-1 のフィルターとする。<InlineMath math="\psi" /> を次で定める。</p>
                <BlockMath math="\hat{\psi}(\xi) = -e^{-i\xi/2}\,\overline{m_0\!\left(\frac{\xi}{2} + \pi\right)}\,\hat{\varphi}\!\left(\frac{\xi}{2}\right)" />
                <p>このとき、<InlineMath math="\{\psi(\cdot - k)\}_k" /> は <InlineMath math="W_0" /> の正規直交基底で、<InlineMath math="\{\psi_{j,k}\}_{j, k \in \mathbb{Z}}" /> は <InlineMath math="L^2(\mathbb{R})" /> の正規直交基底である。</p>
            </ContentBox>

            <p className="leading-relaxed">証明の方針です。<InlineMath math="\hat{\psi}" /> が <InlineMath math="m_0" /> から作られているので、2 スケール関係 <InlineMath math="\hat{\varphi}(2\eta) = m_0(\eta)\hat{\varphi}(\eta)" /> と QMF 条件を、<InlineMath math="\eta = \xi/2" /> で組み合わせます。すると、整数移動の正規直交性と、<InlineMath math="V_0" /> との直交性が確かめられます。</p>

            <ContentBox type="proof" title="Proof">
                <p>記号 <InlineMath math="\eta = \xi/2" /> とおき、<InlineMath math="\hat{\psi}(2\eta) = -e^{-i\eta}\overline{m_0(\eta + \pi)}\hat{\varphi}(\eta)" /> と、<InlineMath math="\hat{\varphi}(2\eta) = m_0(\eta)\hat{\varphi}(\eta)" /> を使う。</p>
                <p><b>(i) 正規直交性。</b> <InlineMath math="2\eta + 2\pi k" /> で評価し、<InlineMath math="k" /> の偶奇で分けると、Theorem 6.1-1 の <InlineMath math="\displaystyle \sum_l|\hat{\varphi}(\eta + \pi k + 2\pi l)|^2 = 1" /> により、次を得る。</p>
                <BlockMath math="\sum_k|\hat{\psi}(2\eta + 2\pi k)|^2 = |m_0(\eta + \pi)|^2 + |m_0(\eta)|^2 = 1" />
                <p className="mt-2">Corollary 6.1-1（QMF 条件）が最後の等号を与える。Theorem 6.1-1 により、<InlineMath math="\{\psi(\cdot - k)\}" /> は正規直交系である。</p>
                <p><b>(ii) <InlineMath math="V_0" /> との直交性。</b> 同じ分解で、<InlineMath math="\hat{\psi}\overline{\hat{\varphi}}" /> の周期化の和を調べる。<InlineMath math="k" /> が偶数の項は <InlineMath math="-e^{-i\eta}\,\overline{m_0(\eta + \pi)m_0(\eta)}" />、奇数の項は <InlineMath math="+e^{-i\eta}\,\overline{m_0(\eta)m_0(\eta + \pi)}" /> に、それぞれ重み 1 が掛かるので、和は 0 である。これは、<InlineMath math="\langle\psi, \varphi(\cdot - k)\rangle = 0" />（すべての <InlineMath math="k" />）と同値である。</p>
                <p><b>(iii) <InlineMath math="V_1 = V_0 \oplus \overline{\operatorname{span}}\{\psi(\cdot - k)\}" />。</b> <InlineMath math="V_1" /> の正規直交基底 <InlineMath math="\{\sqrt{2}\varphi(2x - k)\}" /> のフーリエ変換は、周期関数 <InlineMath math="e^{-ik\eta}" /> と <InlineMath math="\hat{\varphi}(\eta)" /> の積で表され、<InlineMath math="V_1" /> の元は、<InlineMath math="2\pi" /> 周期関数 <InlineMath math="a(\eta)" /> により <InlineMath math="a(\eta)\hat{\varphi}(\eta)" /> と書ける。<InlineMath math="\varphi(\cdot - k)" /> と <InlineMath math="\psi(\cdot - k)" /> の像は、<InlineMath math="\eta \in [0, \pi)" /> ごとに、<InlineMath math="(m_0(\eta), m_0(\eta + \pi))" /> と、<InlineMath math="(-e^{-i\eta}\overline{m_0(\eta + \pi)},\; e^{-i\eta}\overline{m_0(\eta)})" /> の 2 つのベクトルを作り、(i)、(ii) により、これは <InlineMath math="\mathbb{C}^2" /> の正規直交基底（ユニタリ行列）である。したがって、<InlineMath math="V_1" /> の任意の元が、<InlineMath math="\varphi(\cdot - k)" /> と <InlineMath math="\psi(\cdot - k)" /> の展開で表される。</p>
                <p><b>(iv) 全体の完全性。</b> <InlineMath math="W_j = \overline{\operatorname{span}}\{\psi_{j,k}\}_k" />（スケール条件）で、<InlineMath math="V_{J} = V_{-J} \oplus W_{-J} \oplus \dots \oplus W_{J - 1}" /> である。<InlineMath math="J \to \infty" /> で、<InlineMath math="V_{-J} \to \{0\}" />、<InlineMath math="V_J \to L^2" />（MRA の完全性）なので、<InlineMath math="\displaystyle L^2 = \bigoplus_jW_j" /> を得る。<InlineMath math="\{\psi_{j,k}\}" /> は、各 <InlineMath math="W_j" /> の正規直交基底なので、全体の正規直交基底である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 6.2-1 のウェーブレットの構成を、ハールの場合に、具体的に確かめます。</p>

            <ContentBox type="example" title="Example 6.2-2 (ハールの場合の確認)">
                <p><InlineMath math="m_0(\xi) = \dfrac{1 + e^{-i\xi}}{2}" />、<InlineMath math="\hat{\varphi}(\xi) = \dfrac{1 - e^{-i\xi}}{i\xi}" /> に対し、<InlineMath math="m_0(\xi/2 + \pi) = \dfrac{1 - e^{-i\xi/2}}{2}" /> なので、次を得る。</p>
                <BlockMath math="\begin{aligned}\hat{\psi}(\xi) &= -e^{-i\xi/2}\cdot\frac{1 - e^{i\xi/2}}{2}\cdot\frac{1 - e^{-i\xi/2}}{i\xi/2} \\ &= \frac{(1 - e^{-i\xi/2})^2}{i\xi}\end{aligned}" />
                <p>これは、<InlineMath math="\psi = \mathbf{1}_{[0, 1/2)} - \mathbf{1}_{[1/2, 1)}" /> のフーリエ変換 <InlineMath math="\dfrac{(1 - e^{-i\xi/2}) - (e^{-i\xi/2} - e^{-i\xi})}{i\xi}" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">ウェーブレットは、振動する関数であり、その平均は 0 になります。この性質を、スケーリング関数の仮定から導きます。</p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (ウェーブレットの平均値)">
                <p><InlineMath math="\varphi \in L^1(\mathbb{R})" /> かつ <InlineMath math="\hat{\varphi}(0) \neq 0" /> とする。このとき、<InlineMath math="\hat{\psi}(0) = 0" />、すなわち、次が成り立つ。</p>
                <BlockMath math="\int_{\mathbb{R}}\psi(x)\, dx = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>QMF 条件で、<InlineMath math="|m_0(0)|^2 + |m_0(\pi)|^2 = 1" /> である。<InlineMath math="\hat{\varphi}(2\eta) = m_0(\eta)\hat{\varphi}(\eta)" /> に <InlineMath math="\eta = 0" /> を代入し、<InlineMath math="\hat{\varphi}(0) \neq 0" /> から <InlineMath math="m_0(0) = 1" /> を得る。よって <InlineMath math="m_0(\pi) = 0" /> で、<InlineMath math="\hat{\psi}(0) = -\overline{m_0(\pi)}\hat{\varphi}(0) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="f(x) = x" /> を、ハール基底で実際に展開して、係数の様子を見ます。</p>

            <ContentBox type="example" title={<span>Example 6.2-3 (ハール基底による <InlineMath math="f(x) = x" /> の展開)</span>}>
                <p><InlineMath math="f(x) = x" />（<InlineMath math="[0, 1)" /> 上、その外では 0）を、ハールの基底で展開する。まず、<InlineMath math="\displaystyle \langle f, \varphi\rangle = \displaystyle \int_0^1x\, dx = \dfrac{1}{2}" /> である。長さ <InlineMath math="L = 2^{-j}" /> の区間 <InlineMath math="[k2^{-j}, (k + 1)2^{-j})" /> で、左半分の積分から右半分の積分を引くと、<InlineMath math="-\dfrac{L}{2}\cdot\dfrac{L}{2} = -\dfrac{L^2}{4}" /> なので、<InlineMath math="c_{j,k} = \langle f, \psi_{j,k}\rangle = -2^{-3j/2 - 2}" />（<InlineMath math="j \ge 0" />、<InlineMath math="0 \le k < 2^j" />）である。パーセヴァルの等式を確かめる。</p>
                <BlockMath math="\|f\|_2^2 = \frac{1}{3}, \qquad \langle f, \varphi\rangle^2 + \sum_{j \ge 0}2^j\cdot2^{-3j - 4} = \frac{1}{4} + \frac{1}{16}\cdot\frac{4}{3} = \frac{1}{3}" />
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<><InlineMath math="f(x) = x" /> のハール近似 <InlineMath math="P_0f, P_1f, P_2f" />（Example 6.2-3 のデータ。<InlineMath math="P_jf" /> は各区間での平均）</>}>
                <FigH62 />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">高速ウェーブレット変換</h2>

            <p className="leading-relaxed">近似係数 <InlineMath math="a_{j,k} = \langle f, \varphi_{j,k}\rangle" /> と、細部係数 <InlineMath math="d_{j,k} = \langle f, \psi_{j,k}\rangle" /> は、2 つのフィルターで計算できます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (マラの分解と再構成)">
                <p><InlineMath math="h_l" /> を実数列とし、<InlineMath math="g_l = (-1)^lh_{1 - l}" /> とおく。<InlineMath math="a_{j,k} = \langle f, \varphi_{j,k}\rangle" />、<InlineMath math="d_{j,k} = \langle f, \psi_{j,k}\rangle" /> に対し、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}a_{j,k} &= \sum_lh_l\,a_{j + 1, 2k + l}, \\ d_{j,k} &= \sum_lg_l\,a_{j + 1, 2k + l}\end{aligned}" />
                <p>逆に、次の再構成の式が成り立つ。</p>
                <BlockMath math="a_{j + 1, n} = \sum_kh_{n - 2k}\,a_{j,k} + \sum_kg_{n - 2k}\,d_{j,k}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2 スケール関係 <InlineMath math="\displaystyle \varphi(x) = \sqrt{2}\sum_lh_l\varphi(2x - l)" /> を、<InlineMath math="x" /> を <InlineMath math="2^jx - k" /> に置き換えて、<InlineMath math="2^{j/2}" /> を掛けると、<InlineMath math="\displaystyle \varphi_{j,k} = \sum_lh_l\varphi_{j + 1, 2k + l}" /> を得る。<InlineMath math="\langle f, \cdot\rangle" /> をとれば、第 1 式を得る。Theorem 6.2-1 の <InlineMath math="\hat{\psi}" /> の式を、係数で書き直すと、<InlineMath math="\displaystyle \psi(x) = \sqrt{2}\sum_lg_l\varphi(2x - l)" />、<InlineMath math="g_l = (-1)^l\overline{h_{1 - l}}" /> で、同様に第 2 式を得る。再構成の式は、<InlineMath math="V_{j + 1} = V_j \oplus W_j" /> の正規直交基底での展開 <InlineMath math="\displaystyle \varphi_{j + 1, n} = \sum_k\bigl(h_{n - 2k}\varphi_{j,k} + g_{n - 2k}\psi_{j,k}\bigr)" /> の係数を取り出すことで得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 6.2-2（マラの分解と再構成）を、ハールのフィルターで確かめます。</p>

            <ContentBox type="example" title="Example 6.2-4 (ハールの分解)">
                <p>ハールでは <InlineMath math="h_0 = h_1 = \dfrac{1}{\sqrt{2}}" />、<InlineMath math="g_0 = \dfrac{1}{\sqrt{2}}" />、<InlineMath math="g_1 = -\dfrac{1}{\sqrt{2}}" /> なので、細かい係数 <InlineMath math="a_{1,\cdot} = (4, 2, 6, 8)" /> に対し、次を得る。</p>
                <BlockMath math="\begin{aligned}a_{0,\cdot} &= \frac{(4 + 2,\,6 + 8)}{\sqrt{2}} = (3\sqrt{2},\,7\sqrt{2}), \\ d_{0,\cdot} &= \frac{(4 - 2,\,6 - 8)}{\sqrt{2}} = (\sqrt{2},\,-\sqrt{2})\end{aligned}" />
                <p>エネルギーは、<InlineMath math="16 + 4 + 36 + 64 = 120" /> と、<InlineMath math="18 + 98 + 2 + 2 = 120" /> で、保存される。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、この分解の計算量と、高速フーリエ変換との関係を述べます。</p>

            <ContentBox type="remark" title="ウェーブレットと計算量">
                <p>分解の式は、長さ <InlineMath math="N" /> の係数列に対し、フィルターの長さを <InlineMath math="L" /> とすれば、約 <InlineMath math="2LN" /> 回の演算で済みます。これを、段階的に <InlineMath math="J" /> 回くり返しても、全体で <InlineMath math="O(N)" /> 回です。高速フーリエ変換の <InlineMath math="O(N\log N)" /> より速いことが、ウェーブレット変換が信号圧縮（JPEG 2000 など）で使われる理由の 1 つです。</p>
                <p>次の節では、ハールより滑らかで、コンパクトな台をもつウェーブレットを構成します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、MRA からウェーブレットの正規直交基底を構成し、高速な分解の式を導きました。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ウェーブレット <InlineMath math="\psi" /> は、<InlineMath math="V_1 \ominus V_0 = W_0" /> の正規直交基底を作る関数で、<InlineMath math="\hat{\psi}(\xi) = -e^{-i\xi/2}\overline{m_0(\xi/2 + \pi)}\hat{\varphi}(\xi/2)" /> で与えられる（Theorem 6.2-1）。</li>
                    <li><InlineMath math="\{\psi_{j,k}\}" /> は <InlineMath math="L^2(\mathbb{R})" /> の正規直交基底で、<InlineMath math="\int\psi = 0" /> である（Proposition 6.2-1）。</li>
                    <li>近似係数と細部係数は、フィルター <InlineMath math="h" />、<InlineMath math="g" /> の畳み込みと間引きで、計算できる（Theorem 6.2-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
