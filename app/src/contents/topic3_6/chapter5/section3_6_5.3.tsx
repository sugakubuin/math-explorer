import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PhysicalApplications() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ここまでは未知関数が 1 つの場合を扱いました。現実の力学系では、質点の位置を表すのに複数の座標が必要です。この節では、作用の停留から運動方程式を導くハミルトンの原理を多自由度の系に適用し、正準方程式も多自由度に拡張します。最後に、磁場中の荷電粒子を例に、正準運動量と通常の運動量の違いを見ます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多自由度の力学系</h2>

            <p className="leading-relaxed">
                力学では独立変数を時刻 <InlineMath math="t" /> とし、導関数を <InlineMath math="\dot{q} = dq/dt" /> と書きます。系の配置を表す変数の組 <InlineMath math="q = (q_1, \ldots, q_n)" /> を<b>一般化座標</b>、<InlineMath math="n" /> を自由度といいます。
            </p>

            <ContentBox type="definition" title="Definition 5.3-1 (ハミルトンの原理)">
                <p>運動エネルギー <InlineMath math="T" /> と位置エネルギー <InlineMath math="V" /> をもつ力学系に対し、<InlineMath math="L = T - V" /> を<b>ラグランジアン</b>、</p>
                <BlockMath math="S[q] = \int_{t_0}^{t_1}L(t, q, \dot{q})\,dt" />
                <p>を<b>作用（action）</b>という。両端の配置 <InlineMath math="q(t_0)" />、<InlineMath math="q(t_1)" /> を固定したとき、実際の運動は <InlineMath math="S" /> の停留曲線、すなわち 連立 E-L 方程式（Proposition 2.3-1）</p>
                <BlockMath math="\frac{d}{dt}L_{\dot{q}_k} = L_{q_k} \quad (k = 1, \ldots, n)" />
                <p>の解である、という原理を<b>ハミルトンの原理（Hamilton's principle）</b>または最小作用の原理という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (中心力場の質点)">
                <p>平面内で、原点からの距離だけに依存するポテンシャル <InlineMath math="V(r)" /> の中を動く質量 <InlineMath math="m" /> の質点を極座標 <InlineMath math="(r, \theta)" /> で表す。速度の 2 乗は <InlineMath math="\dot{r}^2 + r^2\dot{\theta}^2" /> なので</p>
                <BlockMath math="L = \frac{m}{2}(\dot{r}^2 + r^2\dot{\theta}^2) - V(r)" />
                <p>である。<InlineMath math="r" /> と <InlineMath math="\theta" /> の E-L 方程式は</p>
                <BlockMath math="\begin{aligned} m\ddot{r} &= mr\dot{\theta}^2 - V'(r), \\ \frac{d}{dt}(mr^2\dot{\theta}) &= 0 \end{aligned}" />
                <p>である。<InlineMath math="L" /> は <InlineMath math="\theta" /> を含まないので、角運動量 <InlineMath math="mr^2\dot{\theta}" /> が保存される。第 1 式の <InlineMath math="mr\dot{\theta}^2" /> は遠心力の項である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                正準方程式も多自由度に拡張できます。<InlineMath math="p_k = L_{\dot{q}_k}" /> を <InlineMath math="\dot{q}" /> について解くには、ヘッセ行列 <InlineMath math="L_{\dot{q}\dot{q}} = (L_{\dot{q}_j\dot{q}_k})" /> が正則であることが必要です。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (多自由度の正準方程式)">
                <p><InlineMath math="L(t, q, v)" />（<InlineMath math="v \in \mathbb{R}^n" />）は <InlineMath math="C^2" /> 級で、ヘッセ行列 <InlineMath math="L_{vv}" /> は正定値とし、各 <InlineMath math="(t, q)" /> について <InlineMath math="v \mapsto L_v(t, q, v)" /> は <InlineMath math="\mathbb{R}^n" /> から開集合 <InlineMath math="U_{t,q}" /> への全単射とする。その逆写像を <InlineMath math="v = \psi(t, q, p)" /> とし</p>
                <BlockMath math="H(t, q, p) = \sum_{k=1}^n p_k\psi_k - L(t, q, \psi)" />
                <p>とおく。<InlineMath math="q \in C^2" /> に対し <InlineMath math="p_k = L_{\dot{q}_k}(t, q, \dot{q})" /> とすると、E-L 方程式は</p>
                <BlockMath math="\begin{aligned} \dot{q}_k &= H_{p_k}, \\ \dot{p}_k &= -H_{q_k} \quad (k = 1, \ldots, n) \end{aligned}" />
                <p>と同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L_v" /> のヤコビ行列 <InlineMath math="L_{vv}" /> は正則なので、逆関数定理から <InlineMath math="\psi" /> は <InlineMath math="C^1" /> 級である。<InlineMath math="L_{v_j}(t, q, \psi) = p_j" /> に注意して <InlineMath math="H" /> を微分すると</p>
                <BlockMath math="\begin{aligned} H_{p_k} &= \psi_k + \sum_j\big(p_j - L_{v_j}\big)\frac{\partial\psi_j}{\partial p_k} = \psi_k, \\ H_{q_k} &= -L_{q_k} + \sum_j\big(p_j - L_{v_j}\big)\frac{\partial\psi_j}{\partial q_k} \\ &= -L_{q_k} \end{aligned}" />
                <p>である。<InlineMath math="p = L_v(t, q, \dot{q})" /> は <InlineMath math="\dot{q} = \psi(t, q, p) = H_p" /> と同値なので第 1 式は常に成り立ち、第 2 式 <InlineMath math="\dot{p}_k = -H_{q_k} = L_{q_k}" /> は E-L 方程式 <InlineMath math="\frac{d}{dt}L_{\dot{q}_k} = L_{q_k}" /> そのものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                中心力場の問題をハミルトン形式で書き直すと、角運動量の保存を使って問題を 1 自由度に帰着できます。
            </p>

            <ContentBox type="example" title="Example 5.3-2 (中心力場のハミルトニアンと有効ポテンシャル)">
                <p>Example 5.3-1 で <InlineMath math="p_r = L_{\dot{r}} = m\dot{r}" />、<InlineMath math="p_\theta = L_{\dot{\theta}} = mr^2\dot{\theta}" /> なので</p>
                <BlockMath math="H = \frac{p_r^2}{2m} + \frac{p_\theta^2}{2mr^2} + V(r)" />
                <p>である。<InlineMath math="H" /> は <InlineMath math="\theta" /> を含まないので <InlineMath math="\dot{p}_\theta = -H_\theta = 0" /> で、<InlineMath math="p_\theta = \ell" /> は定数である。すると <InlineMath math="r" /> の運動は、有効ポテンシャル</p>
                <BlockMath math="V_{\mathrm{eff}}(r) = \frac{\ell^2}{2mr^2} + V(r)" />
                <p>の中の 1 自由度の運動になる。万有引力 <InlineMath math="V = -k/r" />（<InlineMath math="k > 0" />）では <InlineMath math="V_{\mathrm{eff}}' = -\ell^2/(mr^3) + k/r^2" /> が 0 になる <InlineMath math="r = \ell^2/(mk)" /> で <InlineMath math="V_{\mathrm{eff}}" /> が最小になり、この半径の円軌道が存在する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">解析力学との関係</h2>

            <p className="leading-relaxed">
                ラグランジアンは必ずしも「運動エネルギー − 位置エネルギー」の形とは限りません。速度に依存する力である磁場中のローレンツ力も、適切なラグランジアンから導けます。このとき、正準運動量は通常の運動量（質量 × 速度）と一致しなくなります。
            </p>

            <ContentBox type="example" title="Example 5.3-3 (一様磁場中の荷電粒子)">
                <p>電荷 <InlineMath math="e" />、質量 <InlineMath math="m" /> の粒子が、平面に垂直な一様磁場 <InlineMath math="B" /> の中を平面内で運動するとき、ラグランジアンは</p>
                <BlockMath math="L = \frac{m}{2}(\dot{x}^2 + \dot{y}^2) + \frac{eB}{2}(x\dot{y} - y\dot{x})" />
                <p>である。正準運動量は</p>
                <BlockMath math="\begin{aligned} p_x &= m\dot{x} - \frac{eB}{2}y, \\ p_y &= m\dot{y} + \frac{eB}{2}x \end{aligned}" />
                <p>で、ベクトルポテンシャル <InlineMath math="A = \frac{B}{2}(-y, x)" /> を用いると <InlineMath math="p = mv + eA" /> と書ける。<InlineMath math="mv" /> を運動学的運動量といい、正準運動量とは <InlineMath math="eA" /> だけ異なる。<InlineMath math="L_x = \frac{eB}{2}\dot{y}" />、<InlineMath math="L_y = -\frac{eB}{2}\dot{x}" /> なので、E-L 方程式は</p>
                <BlockMath math="\begin{aligned} m\ddot{x} &= eB\dot{y}, \\ m\ddot{y} &= -eB\dot{x} \end{aligned}" />
                <p>となり、ローレンツ力 <InlineMath math="e\,v \times B" /> による運動方程式である。<InlineMath math="w = \dot{x} + i\dot{y}" /> とおくと <InlineMath math="\dot{w} = -i\omega w" />、<InlineMath math="\omega = eB/m" /> なので、速度ベクトルは角振動数 <InlineMath math="eB/m" />（サイクロトロン角振動数）で回転し、粒子は円運動をする。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ハミルトン形式は、運動方程式の書き換えにとどまりません。変数 <InlineMath math="(q, p)" /> を正準方程式の形を保ったまま取り替える正準変換の理論へと発展し、現代物理学の基礎になっています。
            </p>

            <ContentBox type="remark" title="ハミルトン＝ヤコビ方程式と量子力学">
                <p>正準変換をうまく選んで方程式を自明な形にしようとすると、作用 <InlineMath math="S(t, q)" /> についての偏微分方程式</p>
                <BlockMath math="\partial_tS + H(t, q, \nabla_qS) = 0" />
                <p>が得られます。これを<b>ハミルトン＝ヤコビ方程式</b>といいます。光線と波面の関係（幾何光学）や、量子力学の波動関数 <InlineMath math="e^{iS/\hbar}" /> の半古典近似は、この方程式に基づきます。相空間の幾何構造は、シンプレクティック幾何学として整理され、物理への応用は数理物理学で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「物理への応用」について見てきました。最後に、要点をまとめておきます。次の §5.4 では「正準変換とハミルトン＝ヤコビ方程式」を扱います。
            </p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ハミルトンの原理: 運動は作用 <InlineMath math="S = \int(T - V)\,dt" /> の停留曲線である。</li>
                    <li><InlineMath math="L_{\dot{q}\dot{q}}" /> が正定値なら、多自由度でも E-L 方程式は正準方程式と同値である。</li>
                    <li>中心力場では角運動量が保存され、有効ポテンシャル <InlineMath math="\ell^2/(2mr^2) + V(r)" /> の 1 自由度の問題に帰着する。</li>
                    <li>磁場中では正準運動量 <InlineMath math="mv + eA" /> が運動学的運動量 <InlineMath math="mv" /> と異なる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
