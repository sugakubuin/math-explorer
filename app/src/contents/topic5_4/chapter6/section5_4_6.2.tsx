import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ShortTimeExistence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、リッチフローの定義と、いくつかの解を見ました。しかし、任意の初期計量から出発する解が、少なくとも短い時間は存在して、ただ一つに定まるかどうかは、まだ示していません。熱方程式のように、線形で放物型の方程式なら、解の存在と一意性は標準的な理論から従いますが、リッチフローは、そのままでは放物型の方程式になっていません。</p>

            <p className="leading-relaxed">この節では、まず、リッチ曲率の線形化を計算して、リッチフローが放物型でない理由を示します。次に、デタークの方法で、方程式を、計量の微分同相の分だけ修正して、強放物型にします。最後に、この修正した方程式の解から、もとのリッチフローの短時間解を作り、一意性を、第 4 章の調和写像の熱流を使って示します。以下、<InlineMath math="M" /> は閉じた多様体、<InlineMath math="\tilde g" /> は <InlineMath math="M" /> 上に固定した計量（参照計量）です。<InlineMath math="\tilde\nabla" />、<InlineMath math="\tilde\Gamma" /> は、その接続とクリストッフェル記号を表します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リッチフローは放物型でない</h2>

            <p className="leading-relaxed">計量の微小な変化 <InlineMath math="h" /> に対する、リッチ曲率の変化を求めます。</p>

            <ContentBox type="lemma" title="Lemma 6.2-1 (リッチ曲率の線形化)">
                <p>計量 <InlineMath math="g" /> を <InlineMath math="g + \varepsilon h" /> に変えたときのリッチ曲率の微分は、次で与えられる。</p>
                <BlockMath math="\begin{aligned}D\mathrm{Ric}(h)_{ij} = \frac12\Bigl(&-\nabla^k\nabla_kh_{ij} - \nabla_i\nabla_j\,\mathrm{tr}\,h\\ &+ \nabla^k\nabla_ih_{jk} + \nabla^k\nabla_jh_{ik}\Bigr)\end{aligned}" />
                <p>ただし、共変微分の順序を交換したときに生じる曲率の項は、<InlineMath math="h" /> について <InlineMath math="0" /> 階の項として、含めない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。Lemma 6.1-1 の証明と同様に、<InlineMath math="\dot\Gamma^k_{ij} = \frac12g^{kl}(\nabla_ih_{jl} + \nabla_jh_{il} - \nabla_lh_{ij})" /> はテンソルで、<InlineMath math="D\mathrm{Ric}(h)_{jk} = \nabla_i\dot\Gamma^i_{jk} - \nabla_j\dot\Gamma^i_{ik}" /> である。<InlineMath math="\dot\Gamma^i_{jk}" /> を代入すると、<InlineMath math="\nabla_i\dot\Gamma^i_{jk} = \frac12(\nabla^l\nabla_jh_{kl} + \nabla^l\nabla_kh_{jl} - \nabla^l\nabla_lh_{jk})" /> で、<InlineMath math="\dot\Gamma^i_{ik} = \frac12\nabla_k\mathrm{tr}\,h" /> なので、<InlineMath math="\nabla_j\dot\Gamma^i_{ik} = \frac12\nabla_j\nabla_k\mathrm{tr}\,h" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最高階の項（2 階の微分の項）だけを取り出して、その符号（シンボル）を調べると、リッチフローが放物型でない理由が分かります。</p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (リッチフローの線形化は強放物型でない)">
                <p><InlineMath math="D(-2\mathrm{Ric})" /> の最高階のシンボルは、余ベクトル <InlineMath math="\xi" /> に対し、対称テンソル <InlineMath math="h" /> を、次のテンソルに写す。</p>
                <BlockMath math="\begin{aligned}\sigma_\xi(h)_{ij} &= |\xi|^2h_{ij} + \xi_i\xi_j\,\mathrm{tr}\,h\\ &\quad - \xi_i\xi^kh_{kj} - \xi_j\xi^kh_{ki}\end{aligned}" />
                <p>任意の <InlineMath math="\eta" /> に対して、<InlineMath math="h = \xi\otimes\eta + \eta\otimes\xi" /> のとき、<InlineMath math="\sigma_\xi(h) = 0" /> である。したがって、シンボルは単射ではなく、リッチフローは強放物型ではない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 6.2-1 の 2 階の項で、<InlineMath math="\nabla \to \xi" /> と置き換えて、<InlineMath math="-2" /> 倍すると、前半の式を得る。<InlineMath math="h_{ij} = \xi_i\eta_j + \xi_j\eta_i" /> とすると、<InlineMath math="\mathrm{tr}\,h = 2\xi\cdot\eta" />、<InlineMath math="\xi^kh_{kj} = |\xi|^2\eta_j + (\xi\cdot\eta)\xi_j" /> である。これらを代入すると、<InlineMath math="|\xi|^2(\xi_i\eta_j + \xi_j\eta_i) + 2(\xi\cdot\eta)\xi_i\xi_j - \xi_i\bigl(|\xi|^2\eta_j + (\xi\cdot\eta)\xi_j\bigr) - \xi_j\bigl(|\xi|^2\eta_i + (\xi\cdot\eta)\xi_i\bigr) = 0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">簡単な場合で、シンボルが <InlineMath math="0" /> になる様子を確かめましょう。</p>

            <ContentBox type="example" title="Example 6.2-1 (シンボルの核)">
                <p><InlineMath math="n = 2" /> で、<InlineMath math="\xi = (1, 0)" />、<InlineMath math="\eta = (0, 1)" /> とすると、<InlineMath math="h = \begin{pmatrix}0 & 1\\1 & 0\end{pmatrix}" /> で、<InlineMath math="\mathrm{tr}\,h = 0" />、<InlineMath math="\xi^kh_{kj} = (0, 1)" /> である。<InlineMath math="|\xi|^2h = h" /> で、<InlineMath math="\xi_i\xi^kh_{kj} = \begin{pmatrix}0 & 1\\0 & 0\end{pmatrix}" />、その転置は <InlineMath math="\begin{pmatrix}0 & 0\\1 & 0\end{pmatrix}" /> なので、<InlineMath math="\sigma_\xi(h) = h - h = 0" /> である。この <InlineMath math="h" /> は、<InlineMath math="\xi\otimes\eta + \eta\otimes\xi" /> の形で、平坦な計量 <InlineMath math="\delta" /> に対するベクトル場 <InlineMath math="X" /> のリー微分 <InlineMath math="\mathcal{L}_X\delta = \partial_iX_j + \partial_jX_i" /> の形をしている。実際、<InlineMath math="\delta" /> を微分同相 <InlineMath math="\varphi_s" /> で引き戻した計量は、すべて平坦でリッチ曲率が <InlineMath math="0" /> なので、<InlineMath math="D\mathrm{Ric}(\mathcal{L}_X\delta) = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">計量を微分同相で動かしても、リッチ曲率は変わらない（引き戻される）ので、この方向は、方程式の対称性（微分同相不変性）に由来します。これを取り除く方法が、デタークの方法です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">デタークの方法</h2>

            <p className="leading-relaxed">方程式に、微分同相で生じるリー微分の項を足して、微分同相不変性による退化をなくします。</p>

            <ContentBox type="definition" title="Definition 6.2-1 (リッチ＝デタルク・フロー)">
                <p>計量の族 <InlineMath math="g(t)" /> が、次を満たすとき、<b>リッチ＝デタルク・フロー（Ricci–DeTurck flow）</b>であるという。</p>
                <BlockMath math="\frac{\partial g}{\partial t} = -2\,\mathrm{Ric}(g) + \mathcal{L}_Wg, \qquad W^k = g^{ij}\bigl(\Gamma^k_{ij} - \tilde\Gamma^k_{ij}\bigr)" />
                <p>ここで、<InlineMath math="\Gamma" /> は <InlineMath math="g" />、<InlineMath math="\tilde\Gamma" /> は参照計量 <InlineMath math="\tilde g" /> のクリストッフェル記号で、<InlineMath math="W" /> は <InlineMath math="g" /> と <InlineMath math="\tilde g" /> から決まるベクトル場である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-2 (球面ではリッチフローと一致する)">
                <p>単位球面の計量 <InlineMath math="g_0" /> を参照計量 <InlineMath math="\tilde g = g_0" /> にとり、<InlineMath math="g(t) = c(t)g_0" /> とする。定数倍では、クリストッフェル記号は変わらず、<InlineMath math="\Gamma = \tilde\Gamma" /> なので、<InlineMath math="W = 0" /> である。したがって、リッチ＝デタルク・フローは、リッチフローと同じ式 <InlineMath math="c' = -2(n-1)" /> に帰着し、<InlineMath math="g(t) = (1 - 2(n-1)t)g_0" /> はその解である。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="W" /> の符号は、恒等写像 <InlineMath math="(M, g) \to (M, \tilde g)" /> の調和写像テンソル場（第 4 章）と関係し、これが、一意性の証明の鍵になります。</p>

            <ContentBox type="proposition" title="Proposition 6.2-2 (リッチ＝デタルク・フローは強放物型)">
                <p>リッチ＝デタルク・フローの右辺の線形化は、最高階の項が <InlineMath math="\nabla^k\nabla_kh_{ij}" />（<InlineMath math="= \Delta h_{ij}" />）に一致する。したがって、方程式は、強放物型の準線形方程式である。さらに、恒等写像 <InlineMath math="\mathrm{id}: (M, g) \to (M, \tilde g)" /> の、第 4 章の意味でのテンション場 <InlineMath math="\tau(\mathrm{id})" /> について、<InlineMath math="W = -\tau(\mathrm{id})" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="W_j = g_{jk}g^{ab}(\Gamma^k_{ab} - \tilde\Gamma^k_{ab})" /> の線形化は、最高階では <InlineMath math="\delta W_j = g^{ab}\delta\Gamma_{jab} = \nabla^ah_{aj} - \frac12\nabla_j\mathrm{tr}\,h" /> なので、<InlineMath math="\mathcal{L}_Wg" /> の最高階は、<InlineMath math="\nabla_i(\mathrm{div}\,h)_j + \nabla_j(\mathrm{div}\,h)_i - \nabla_i\nabla_j\mathrm{tr}\,h" /> である。一方、Lemma 6.2-1 により、<InlineMath math="-2D\mathrm{Ric}(h)" /> の最高階は、<InlineMath math="\Delta h_{ij} + \nabla_i\nabla_j\mathrm{tr}\,h - \nabla_i(\mathrm{div}\,h)_j - \nabla_j(\mathrm{div}\,h)_i" /> である。両者の和は <InlineMath math="\Delta h_{ij}" /> である。</p>
                <p>座標では、写像 <InlineMath math="f" /> のテンション場は <InlineMath math="\tau(f)^k = g^{ij}\bigl(\partial_i\partial_jf^k - \Gamma^l_{ij}\partial_lf^k + \tilde\Gamma^k_{ab}\partial_if^a\partial_jf^b\bigr)" /> で、<InlineMath math="f = \mathrm{id}" /> では、<InlineMath math="\tau(\mathrm{id})^k = g^{ij}(-\Gamma^k_{ij} + \tilde\Gamma^k_{ij}) = -W^k" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">短時間存在と一意性</h2>

            <p className="leading-relaxed">強放物型の方程式には、短時間の解の存在と一意性を保証する標準的な理論があります。これを、リッチ＝デタルク・フローに適用し、微分同相で戻すことで、もとのリッチフローの解を得ます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (ハミルトンの短時間存在と一意性)">
                <p>閉じた多様体 <InlineMath math="M" /> 上の任意のリーマン計量 <InlineMath math="g_0" /> に対し、<InlineMath math="\varepsilon > 0" /> と、リッチフロー <InlineMath math="g(t)" />（<InlineMath math="t \in [0, \varepsilon)" />）で <InlineMath math="g(0) = g_0" /> となるものが存在する。この解は一意的で、<InlineMath math="t > 0" /> で滑らかである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。参照計量を <InlineMath math="\tilde g = g_0" /> とする。</p>
                <p>(存在) リッチ＝デタルク・フローは、Proposition 6.2-2 により強放物型の準線形方程式で、初期値 <InlineMath math="\hat g(0) = g_0" /> から出発する解 <InlineMath math="\hat g(t)" /> が、短時間、一意的に存在して、滑らかである（非線形放物型方程式の標準理論）。次に、ベクトル場の族 <InlineMath math="-W(t)" />（<InlineMath math="W(t)" /> は <InlineMath math="\hat g(t)" /> から決まる）が生成する、微分同相の族 <InlineMath math="\varphi_t" />（<InlineMath math="\partial_t\varphi_t = -W(t)\circ\varphi_t" />、<InlineMath math="\varphi_0 = \mathrm{id}" />）をとり、<InlineMath math="g(t) = \varphi_t^*\hat g(t)" /> とおく。このとき、<InlineMath math="\partial_tg = \varphi_t^*\bigl(\partial_t\hat g + \mathcal{L}_{-W}\hat g\bigr) = \varphi_t^*(-2\mathrm{Ric}(\hat g)) = -2\mathrm{Ric}(g)" /> で、リッチフローである。</p>
                <p>(一意性) <InlineMath math="g(t)" /> を、初期値 <InlineMath math="g_0" /> のリッチフローとする。各時刻の計量 <InlineMath math="g(t)" /> から <InlineMath math="\tilde g" /> への、調和写像の熱流（第 4 章の Eells–Sampson の熱流の、時間とともに動く計量版）<InlineMath math="\partial_t\varphi_t = \tau_{g(t), \tilde g}(\varphi_t)" />、<InlineMath math="\varphi_0 = \mathrm{id}" /> の解 <InlineMath math="\varphi_t" /> をとる。<InlineMath math="\hat g(t) = (\varphi_t^{-1})^*g(t)" /> とおくと、<InlineMath math="\hat g(t)" /> は、リッチ＝デタルク・フローになる。リッチ＝デタルク・フローの解は一意的なので、<InlineMath math="\hat g(t)" /> は一意に定まり、したがって、<InlineMath math="g(t) = \varphi_t^*\hat g(t)" /> も、<InlineMath math="\varphi_t" /> の一意性から、一意に定まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面の解が、定数倍の形の解として、ただ一つに定まる様子を確かめましょう。</p>

            <ContentBox type="example" title="Example 6.2-3 (球面の一意性)">
                <p>単位球面 <InlineMath math="S^3" /> から出発する解は、Theorem 6.2-1 により一意的である。Example 6.1-1 の <InlineMath math="g(t) = (1 - 4t)g_0" /> はリッチフローなので、これが唯一の解である。たとえば、<InlineMath math="t = 0.1" /> では <InlineMath math="g(0.1) = 0.6\,g_0" /> で、<InlineMath math="t \to T = 0.25" /> で、解は存在しなくなる。</p>
            </ContentBox>

            <p className="leading-relaxed">解が延長できない場合に、何が起きているかを述べたのが、次の定理です。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (最大存在時間と曲率の爆発)">
                <p><InlineMath math="g(t)" />（<InlineMath math="t \in [0, T)" />）を、閉じた多様体上の、延長できない（最大の）リッチフローとする。<InlineMath math="T < \infty" /> ならば、次が成り立つ。</p>
                <BlockMath math="\lim_{t\to T}\ \max_M|\mathrm{Rm}(g(t))|_{g(t)} = \infty" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。曲率が <InlineMath math="[0, T)" /> で有界で、<InlineMath math="|\mathrm{Rm}| \le K" /> とすると、<InlineMath math="\partial_tg = -2\mathrm{Ric}" /> から、<InlineMath math="e^{-2(n-1)Kt}g_0 \le g(t) \le e^{2(n-1)Kt}g_0" /> となり、計量は <InlineMath math="t \to T" /> で、一様に同値な計量に収束する。さらに、曲率の発展方程式（§6.3 の形）に、放物型のシャウダー評価を使うと、曲率の高階の微分 <InlineMath math="|\nabla^m\mathrm{Rm}|" /> も有界になる。したがって、<InlineMath math="g(t)" /> は、<InlineMath math="t \to T" /> で、滑らかな計量 <InlineMath math="g(T)" /> に収束する。Theorem 6.2-1 を <InlineMath math="g(T)" /> を初期値として適用すると、解が <InlineMath math="T" /> を超えて延長でき、最大性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面で、曲率が実際に爆発する様子を、数値で見ておきましょう。</p>

            <ContentBox type="example" title="Example 6.2-4 (球面での曲率の爆発)">
                <p>単位球面 <InlineMath math="S^n" /> の、リッチフロー <InlineMath math="g(t) = c\,g_0" />（<InlineMath math="c = 1 - 2(n-1)t" />）では、断面曲率は <InlineMath math="1/c" /> で、<InlineMath math="|\mathrm{Rm}|_g^2 = \dfrac{2n(n-1)}{c^2}" /> である。<InlineMath math="n = 3" /> では、<InlineMath math="|\mathrm{Rm}| = \dfrac{\sqrt{12}}{c} = \dfrac{3.464}{c}" /> で、<InlineMath math="t = 0.1" />（<InlineMath math="c = 0.6" />）で <InlineMath math="5.774" />、<InlineMath math="t = 0.2" />（<InlineMath math="c = 0.2" />）で <InlineMath math="17.32" /> で、<InlineMath math="t \to T = 0.25" /> で無限大に発散する。Theorem 6.2-2 の主張どおり、<InlineMath math="T" /> は最大存在時間で、曲率は <InlineMath math="T" /> に向けて爆発する。</p>
            </ContentBox>

            <p className="leading-relaxed">以上の結果から、リッチフローは、曲率が有界な間は延長でき、特異点は、曲率の爆発とともに生じることが分かりました。</p>

            <ContentBox type="remark" title="熱方程式との共通点と相違点">
                <p>熱方程式と同じく、リッチフローの解は、初期値が滑らかなら、<InlineMath math="t > 0" /> で滑らかで、時間を逆向きにたどることは一般にできません。実際、<InlineMath math="t < 0" /> の向きでは、方程式は放物型の性質を失い、任意の計量から過去に向かう解が存在するとは限りません。この非可逆性のため、特異点の形成（§6.4）が、解の延長の問題として現れます。一方、熱方程式と違って、方程式が非線形であるため、計量の曲率が、自分自身の増加を引き起こす項（§6.1 の <InlineMath math="2|\mathrm{Ric}|^2" />）をもち、有限時間で曲率が爆発することがあります（Example 6.2-4）。</p>
            </ContentBox>

            <p className="leading-relaxed">以上の結果から、リッチフローは、曲率が有界な間は延長でき、特異点は、曲率の爆発とともに生じることが分かりました。</p>

            <ContentBox type="remark" title="解の滑らかさと逆向きの時間">
                <p>Theorem 6.2-1 の解は、初期値 <InlineMath math="g_0" /> が滑らかでなくても、連続的な場合には、<InlineMath math="t > 0" /> で滑らかになります（熱方程式と同様の平滑化効果）。一方、時間を逆向きにすると、方程式は放物型の性質を失い、リッチフローを過去に遡る解は、一般に存在しません。たとえば、平坦でない計量から、<InlineMath math="t < 0" /> に向かって延長できるとは限りません。この非可逆性が、熱方程式との共通点であり、リッチフローでは、特異点の形成（§6.4）に関わります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、リッチフローが、そのままでは放物型でないものの、デタークの方法で短時間の存在と一意性が示されることを見ました。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>リッチフローは、微分同相不変性のため、線形化のシンボルが <InlineMath math="h = \xi\otimes\eta + \eta\otimes\xi" /> の方向で <InlineMath math="0" /> になり、強放物型でない。</li>
                    <li>デタークの方法では、<InlineMath math="\mathcal{L}_Wg" />（<InlineMath math="W = -\tau(\mathrm{id})" />）を加えたリッチ＝デタルク・フローが強放物型になる。</li>
                    <li>任意の初期計量に対して、短時間のリッチフローが存在し、一意で、<InlineMath math="t > 0" /> で滑らかである。一意性の証明には、調和写像の熱流を使う。</li>
                    <li>最大存在時間 <InlineMath math="T < \infty" /> ならば、曲率は <InlineMath math="T" /> に向けて爆発する。球面では、<InlineMath math="|\mathrm{Rm}| = \sqrt{2n(n-1)}/c" /> である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
