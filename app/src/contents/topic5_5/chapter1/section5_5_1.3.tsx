import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigCylSums } from '../figures/Figures';

export default function HilbertSpaceWienerProcesses() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">確率的偏微分方程式を駆動するノイズは、時間とともに変動する、関数空間に値をとる確率過程です。例えば、区間 <InlineMath math="(0, \pi)" /> 上の熱方程式に、各時刻・各場所で独立に揺らぐ力を加えるとき、その力の積分 <InlineMath math="W(t, x)" /> は、時間についてはブラウン運動のようで、空間については関数の値をとります。この節では、そのようなノイズを、ヒルベルト空間 <InlineMath math="U" /> 上のウィーナー過程として定義し、構成します。</p>

            <p className="leading-relaxed">共分散にあたる作用素 <InlineMath math="Q" /> が、前の節のようにトレース族ならば、<InlineMath math="U" /> 値の連続な過程として構成できます。一方、空間のすべての方向で同じ強さで揺らぐ白色雑音（<InlineMath math="Q = I" />）は、<InlineMath math="U" /> 値の過程にはなりません。このような場合に備えて、この節の後半で、円柱ウィーナー過程を導入します。以下、確率空間 <InlineMath math="(\Omega, \mathcal{F}, P)" /> とフィルトレーション <InlineMath math="(\mathcal{F}_t)_{t \ge 0}" />（通常の条件を満たすもの）を固定し、<InlineMath math="U" /> を可分な実ヒルベルト空間、<InlineMath math="Q \in L_1^+(U)" />、<InlineMath math="Qe_k = \lambda_k e_k" /> とします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヒルベルト空間上のウィーナー過程</h2>

            <ContentBox type="definition" title="Definition 1.3-1 (Q-ウィーナー過程)">
                <p><InlineMath math="U" /> 値の過程 <InlineMath math="W = (W(t))_{t \ge 0}" /> が、次を満たすとき、<b>Q-ウィーナー過程（Q-Wiener process）</b>という。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="W(0) = 0" /> である。</li>
                    <li><InlineMath math="W" /> の道は、ほとんど確実に連続である。</li>
                    <li><InlineMath math="W" /> は <InlineMath math="(\mathcal{F}_t)" /> に適合し、<InlineMath math="0 \le s < t" /> について、増分 <InlineMath math="W(t) - W(s)" /> は <InlineMath math="\mathcal{F}_s" /> と独立である。</li>
                    <li><InlineMath math="0 \le s < t" /> について、<InlineMath math="W(t) - W(s) \sim N(0, (t - s)Q)" /> である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (有限次元と、空間的に滑らかなノイズ)">
                <p><InlineMath math="U = \mathbb{R}^d" />、<InlineMath math="Q = I" /> なら、<InlineMath math="W" /> は <InlineMath math="d" /> 次元ブラウン運動である。<InlineMath math="Q = \mathrm{diag}(q_1, \ldots, q_d)" /> なら、各成分が、独立で、分散が <InlineMath math="q_k t" /> のブラウン運動である。</p>
                <p><InlineMath math="U = L^2(0, \pi)" /> で、<InlineMath math="e_k(x) = \sqrt{2/\pi}\,\sin kx" />、<InlineMath math="Q e_k = k^{-2} e_k" /> とする。<InlineMath math="\mathrm{Tr}\,Q = \pi^2/6" /> なので、<InlineMath math="E\|W(t)\|^2 = t\pi^2/6" /> である。共分散は、<InlineMath math="\displaystyle E[W(t, x) W(t, y)] = t\displaystyle\sum_k\frac{2}{\pi}\frac{\sin kx \sin ky}{k^2} = t\,\dfrac{\min(x, y)(\pi - \max(x, y))}{\pi}" /> となり、<InlineMath math="W(t, \cdot)/\sqrt{t}" /> は、区間 <InlineMath math="(0, \pi)" /> 上のブラウン橋（両端で 0 に固定されたブラウン運動）である。<InlineMath math="x = \pi/2" /> での分散は、<InlineMath math="\pi/4 \approx 0.785" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理は、Q-ウィーナー過程が、独立なブラウン運動を係数とする展開で、構成できることを示します。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (Q-ウィーナー過程の構成)">
                <p><InlineMath math="(\beta_k)_{k \ge 1}" /> を、<InlineMath math="(\mathcal{F}_t)" /> に適合する、独立な標準ブラウン運動の列とする。このとき、次の級数は、任意の <InlineMath math="T > 0" /> について <InlineMath math="L^2(\Omega; C([0, T]; U))" /> で収束し、極限 <InlineMath math="W" /> は <InlineMath math="Q" />-ウィーナー過程である。</p>
                <BlockMath math="W(t) = \sum_{k=1}^\infty\sqrt{\lambda_k}\,\beta_k(t)\, e_k" />
                <p>逆に、任意の <InlineMath math="Q" />-ウィーナー過程 <InlineMath math="W" /> は、<InlineMath math="\lambda_k > 0" /> の <InlineMath math="k" /> について <InlineMath math="\beta_k(t) = \lambda_k^{-1/2}\langle W(t), e_k \rangle" /> とおくと、この形に書ける。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle W_n(t) = \displaystyle\sum_{k \le n}\sqrt{\lambda_k}\,\beta_k(t)e_k" /> とおく。<InlineMath math="n > m" /> のとき、<InlineMath math="W_n - W_m" /> は、有限次元ベクトル値のブラウン運動（成分の分散が <InlineMath math="\lambda_k t" />）なので、そのノルムは劣マルチンゲールである。ドゥーブの最大不等式（4-19 確率過程論 の Theorem 2.2-2）により、次を得る。</p>
                <BlockMath math="\begin{aligned} &E\sup_{t \le T}\|W_n(t) - W_m(t)\|^2 \\ &\le 4E\|W_n(T) - W_m(T)\|^2 = 4T\sum_{m < k \le n}\lambda_k \end{aligned}" />
                <p>右辺は、<InlineMath math="\mathrm{Tr}\,Q < \infty" /> より <InlineMath math="m, n \to \infty" /> で 0 に収束する。<InlineMath math="C([0, T]; U)" /> は最大値ノルムのバナッハ空間なので、<InlineMath math="(W_n)" /> は <InlineMath math="L^2(\Omega; C([0, T]; U))" /> のコーシー列で、極限 <InlineMath math="W" /> が存在する。部分列では、一様収束がほとんど確実に成り立つので、<InlineMath math="W" /> の道は連続で、<InlineMath math="W(0) = 0" /> である。</p>
                <p>増分 <InlineMath math="W(t) - W(s)" /> は、<InlineMath math="\mathcal{F}_s" /> と独立な、<InlineMath math="W_n" /> の増分の <InlineMath math="L^2" /> 極限である。独立性は極限で保たれる。特性関数は、<InlineMath math="h \in U" /> について次のようになる。</p>
                <BlockMath math="\begin{aligned} &E e^{i\langle W_n(t) - W_n(s), h \rangle} \\ &= \exp\Bigl(-\frac{t - s}{2}\sum_{k \le n}\lambda_k h_k^2\Bigr) \\ &\to \exp\Bigl(-\frac{t - s}{2}\langle Qh, h \rangle\Bigr) \end{aligned}" />
                <p>これは、<InlineMath math="N(0, (t - s)Q)" /> の特性関数である。</p>
                <p>逆。<InlineMath math="\beta_k(t) = \lambda_k^{-1/2}\langle W(t), e_k \rangle" /> は、連続で、独立定常な正規増分をもち、増分の分散が <InlineMath math="t - s" /> なので、ブラウン運動である。異なる <InlineMath math="k, j" /> について、<InlineMath math="\langle W(t) - W(s), e_k \rangle" /> と <InlineMath math="\langle W(t) - W(s), e_j \rangle" /> は、同時に正規分布に従い、共分散が <InlineMath math="(t - s)\langle Qe_k, e_j \rangle = 0" /> なので、独立である。<InlineMath math="\displaystyle W(t) = \displaystyle\sum_k\langle W(t), e_k \rangle e_k" /> なので、展開の形に書ける。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">構成から、Q-ウィーナー過程が <InlineMath math="U" /> 値の連続マルチンゲールであることが、すぐに従います。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (Q-ウィーナー過程のマルチンゲール性)">
                <p><InlineMath math="W" /> を Q-ウィーナー過程とすると、<InlineMath math="W" /> は <InlineMath math="U" /> 値の連続な二乗可積分マルチンゲールで、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &E\|W(t)\|^2 = t\,\mathrm{Tr}\,Q, \\ &E\bigl[\langle W(t), h \rangle \langle W(s), g \rangle\bigr] = (t \wedge s)\langle Qh, g \rangle \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>増分が <InlineMath math="\mathcal{F}_s" /> と独立で平均 0 なので、<InlineMath math="E[W(t) \mid \mathcal{F}_s] = W(s)" /> である。Theorem 1.1-1 のモーメントの式から、<InlineMath math="E\|W(t)\|^2 = t\,\mathrm{Tr}\,Q" /> である。共分散は、<InlineMath math="W(t \wedge s)" /> で共通の部分の分散 <InlineMath math="(t \wedge s)\langle Qh, g \rangle" /> だけが残り、残りは独立で平均 0 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">円柱ウィーナー過程</h2>

            <p className="leading-relaxed">ここまでは、<InlineMath math="Q" /> がトレース族の場合でした。それでは、空間のあらゆる方向で独立に揺らぐノイズ、つまり <InlineMath math="Q = I" /> の場合は、どうなるでしょうか。形式的な展開 <InlineMath math="\displaystyle\sum_k\beta_k(t)e_k" /> は、<InlineMath math="\displaystyle E\|\displaystyle\sum_{k \le n}\beta_k(t)e_k\|^2 = nt \to \infty" /> で、<InlineMath math="U" /> では収束しません。しかし、各方向 <InlineMath math="h \in U" /> に対する成分 <InlineMath math="\langle W(t), h \rangle" /> は、意味をもつ実数値過程です。この成分の族を、過程の定義とします。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (円柱ウィーナー過程)">
                <p>各 <InlineMath math="h \in U" /> に対して、<InlineMath math="(\mathcal{F}_t)" /> に適合する連続な実数値過程 <InlineMath math="W(t)h" /> が定まり、次を満たすとき、<InlineMath math="(W(t))_{t \ge 0}" /> を <InlineMath math="U" /> 上の<b>円柱ウィーナー過程（cylindrical Wiener process）</b>という。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="h \mapsto W(t)h" /> は、ほとんど確実に線形である。</li>
                    <li>各 <InlineMath math="h" /> について、<InlineMath math="W(\cdot)h" /> は、分散が <InlineMath math="\|h\|^2 t" /> のブラウン運動である。</li>
                    <li><InlineMath math="E[W(t)h \cdot W(s)g] = (t \wedge s)\langle h, g \rangle" /> である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-2 (時空白色雑音)">
                <p><InlineMath math="U = L^2(0, \pi)" /> で、<InlineMath math="(\beta_k)" /> を独立な標準ブラウン運動、<InlineMath math="(e_k)" /> を正規直交基底として、<InlineMath math="\displaystyle W(t)h = \displaystyle\sum_k\langle h, e_k \rangle\,\beta_k(t)" /> と定める。<InlineMath math="h = \mathbf{1}_{[a, b]}" /> とすると、<InlineMath math="W(t)\mathbf{1}_{[a, b]}" /> は、分散が <InlineMath math="(b - a)t" /> のブラウン運動である。互いに交わらない区間 <InlineMath math="[a, b]" />、<InlineMath math="[c, d]" /> については、<InlineMath math="\langle \mathbf{1}_{[a, b]}, \mathbf{1}_{[c, d]} \rangle = 0" /> なので、<InlineMath math="W(t)\mathbf{1}_{[a,b]}" /> と <InlineMath math="W(t)\mathbf{1}_{[c,d]}" /> は独立である。</p>
                <p>これが、時空白色雑音を、<InlineMath math="\displaystyle\int_0^t\int_a^b W(ds, dx)" /> と書いたものにあたる。</p>
            </ContentBox>

            <p className="leading-relaxed">円柱ウィーナー過程は、そのままでは <InlineMath math="U" /> 値の過程ではありませんが、より大きなヒルベルト空間 <InlineMath math="U_1" /> に埋め込めば、トレース族の共分散をもつウィーナー過程として実現できます。</p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (円柱ウィーナー過程の実現)">
                <p><InlineMath math="U_1" /> を可分なヒルベルト空間とし、<InlineMath math="J : U \to U_1" /> をヒルベルト＝シュミット作用素とする。<InlineMath math="W" /> を円柱ウィーナー過程とし、<InlineMath math="\displaystyle W(t) = \displaystyle\sum_k\beta_k(t)e_k" />（形式的な級数）と書いたときの <InlineMath math="\beta_k(t) = W(t)e_k" /> をとる。このとき、次の級数は、<InlineMath math="L^2(\Omega; C([0, T]; U_1))" /> で収束し、<InlineMath math="Q_1 = JJ^*" /> に関する <InlineMath math="U_1" /> 上の Q_1-ウィーナー過程である。</p>
                <BlockMath math="W_1(t) = \sum_{k=1}^\infty\beta_k(t)\, Je_k" />
                <p>さらに、<InlineMath math="Q_1 \in L_1^+(U_1)" /> で、<InlineMath math="\langle W_1(t), g \rangle_{U_1} = W(t)(J^*g)" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(f_j)" /> を <InlineMath math="U_1" /> の正規直交基底とすると、<InlineMath math="\displaystyle \mathrm{Tr}\,Q_1 = \displaystyle\sum_j\|J^*f_j\|^2 = \sum_j\sum_k\langle f_j, Je_k \rangle^2 = \sum_k\|Je_k\|^2 = \|J\|_{HS}^2 < \infty" /> である（トーネリの定理）。したがって <InlineMath math="Q_1 \in L_1^+(U_1)" /> で、<InlineMath math="Je_k" /> が <InlineMath math="(\beta_k)" /> の係数である。Theorem 1.3-1 の証明と同様に、ドゥーブの不等式で <InlineMath math="\displaystyle E\displaystyle\sup_{t \le T}\|\sum_{m < k \le n}\beta_k(t)Je_k\|^2 \le 4T\sum_{m < k \le n}\|Je_k\|^2 \to 0" /> が示される。共分散は、<InlineMath math="\displaystyle E[\langle W_1(t), g \rangle \langle W_1(s), g' \rangle] = (t \wedge s)\displaystyle\sum_k\langle Je_k, g \rangle\langle Je_k, g' \rangle = (t \wedge s)\langle J^*g, J^*g' \rangle = (t \wedge s)\langle Q_1 g, g' \rangle" /> なので、<InlineMath math="Q_1" />-ウィーナー過程である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 1.3-2 の主張が実際にどう働くかを、「白色雑音が入る空間」で確かめます。</p>

            <ContentBox type="example" title="Example 1.3-3 (白色雑音が入る空間)">
                <p><InlineMath math="U = L^2(0, \pi)" />、<InlineMath math="e_k = \sqrt{2/\pi}\,\sin kx" /> とし、<InlineMath math="J e_k = k^{-s}e_k" />（<InlineMath math="J" /> は、<InlineMath math="s" /> 次の平滑化作用素）とする。<InlineMath math="\displaystyle \|J\|_{HS}^2 = \displaystyle\sum_k k^{-2s}" /> は、<InlineMath math="s > 1/2" /> のとき有限である。例えば、<InlineMath math="s = 1" /> では <InlineMath math="\pi^2/6 \approx 1.645" />、<InlineMath math="s = 0.75" /> では <InlineMath math="\zeta(1.5) \approx 2.612" /> である。<InlineMath math="s = 1/2" /> では、調和級数なので発散する。</p>
                <p>このとき <InlineMath math="W_1" /> は、負のソボレフ空間にあたる重みつき空間 <InlineMath math="\displaystyle \{u : \displaystyle\sum_k k^{-2s}\langle u, e_k \rangle^2 < \infty\}" /> に値をとる、通常のウィーナー過程である。<InlineMath math="s > 1/2" /> が、1 次元の時空白色雑音の、道の空間に必要な指数である。</p>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<><InlineMath math="\displaystyle\sum_{k \le N}k^{-2s}" /> の部分和（Example 1.3-3）。<InlineMath math="s = 1" />（青）と <InlineMath math="s = 0.75" />（緑）は、それぞれ <InlineMath math="\pi^2/6 = 1.645" />、<InlineMath math="\zeta(1.5) = 2.612" /> に近づく。<InlineMath math="s = 0.5" />（赤）は調和級数で発散し、<InlineMath math="N = 50" /> で <InlineMath math="4.499" /> に達する。</>}>
                <FigCylSums />
            </Figure>

            <p className="leading-relaxed">以上を、前の節の言葉で整理します。</p>

            <ContentBox type="remark" title="Q-ウィーナー過程は、キャメロン＝マーティン空間上の円柱ウィーナー過程">
                <p>Q-ウィーナー過程 <InlineMath math="\displaystyle W(t) = \displaystyle\sum_k\beta_k(t)\bigl(\sqrt{\lambda_k}\,e_k\bigr)" /> の係数のベクトル <InlineMath math="g_k = \sqrt{\lambda_k}\,e_k" /> は、§1.2 のキャメロン＝マーティン空間 <InlineMath math="U_0 = Q^{1/2}U" /> の正規直交基底です。つまり、Q-ウィーナー過程は、<InlineMath math="U_0" /> 上の円柱ウィーナー過程を、より大きな空間 <InlineMath math="U" /> の中で実現したものです。包含写像 <InlineMath math="U_0 \hookrightarrow U" /> は、Proposition 1.2-1 (1) により、ヒルベルト＝シュミット作用素で、これが Theorem 1.3-2 の <InlineMath math="J" /> にあたります。</p>
                <p>この見方は、次の章で、確率積分の被積分関数が、<InlineMath math="U_0" /> からのヒルベルト＝シュミット作用素の空間に属すると考える動機になります。トレース族の <InlineMath math="Q" /> をもつ <InlineMath math="U" /> 上のウィーナー過程と、円柱ウィーナー過程を、同じ枠組みで扱えるからです。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、ウィーナー過程の積分を行うために必要な、ヒルベルト空間値確率変数の基本的な性質を整理します。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>Q-ウィーナー過程は、連続で、独立定常な正規増分 <InlineMath math="N(0, (t - s)Q)" /> をもつ <InlineMath math="U" /> 値過程で、<InlineMath math="Q \in L_1^+(U)" /> のとき、<InlineMath math="\displaystyle W(t) = \displaystyle\sum_k\sqrt{\lambda_k}\,\beta_k(t)\,e_k" /> により構成される。</li>
                    <li><InlineMath math="W" /> は、<InlineMath math="U" /> 値の連続な二乗可積分マルチンゲールで、<InlineMath math="E\|W(t)\|^2 = t\,\mathrm{Tr}\,Q" /> である。</li>
                    <li>円柱ウィーナー過程は、各方向 <InlineMath math="h" /> に対して、分散 <InlineMath math="\|h\|^2 t" /> のブラウン運動 <InlineMath math="W(t)h" /> を対応させるもので、<InlineMath math="U" /> 値の過程としては存在しない（<InlineMath math="\displaystyle E\|\sum_{k \le n}\beta_k e_k\|^2 = nt" />）。</li>
                    <li>ヒルベルト＝シュミット作用素 <InlineMath math="J : U \to U_1" /> を通して、<InlineMath math="U_1" /> 上の <InlineMath math="Q_1 = JJ^*" />-ウィーナー過程として実現できる。1 次元の時空白色雑音は、重み <InlineMath math="k^{-s}" />（<InlineMath math="s > 1/2" />）の空間に入る。</li>
                    <li>Q-ウィーナー過程は、キャメロン＝マーティン空間 <InlineMath math="U_0 = Q^{1/2}U" /> 上の円柱ウィーナー過程と同一視できる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
