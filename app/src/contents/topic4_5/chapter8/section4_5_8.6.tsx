import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ADMM() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">大規模な問題では、変数を分けて、小さな部分問題を交互に解きたくなります。交互方向乗数法は、制約の乗数を更新しながらこれを実現する方法です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">2つの項が別々の変数をもつようにすると、それぞれの部分問題は単純になります。変数の間の関係は、制約として残し、乗数と2次の罰則で少しずつ満たすようにします。</p>
            <p className="leading-relaxed">分散して計算する場合にも、この分離の構造が役立ちます。各部分問題を別々の計算機で解き、乗数の更新で情報を調整できます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">アルゴリズムの構成</h2>
            <p className="leading-relaxed"><InlineMath math="f \in \Gamma_0(\mathbb{R}^n)" />、<InlineMath math="g \in \Gamma_0(\mathbb{R}^m)" /> とし、<InlineMath math="Ax + Bz = c" /> のもとで <InlineMath math="f(x) + g(z)" /> を最小化します。</p>

            <ContentBox type="definition" title="Definition 8.6-1 (ADMM)">
                <p><InlineMath math="\rho > 0" /> に対し、拡張ラグランジュ関数を</p>
                <BlockMath math="\begin{aligned} L_\rho(x,z,y) &= f(x) + g(z) \\ &\quad + \langle y, Ax + Bz - c\rangle \\ &\quad + \frac{\rho}{2}\|Ax + Bz - c\|^2 \end{aligned}" />
                <p>と定める。<InlineMath math="x" />、<InlineMath math="z" /> の順に <InlineMath math="L_\rho" /> を最小化し、次いで <InlineMath math="y" /> を <InlineMath math="y + \rho(Ax + Bz - c)" /> に更新する反復を<b>交互方向乗数法（alternating direction method of multipliers、ADMM）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.6-1 (ラッソ)">
                <p><InlineMath math="\|Dx - b\|^2/2 + \lambda\|z\|_1" />、<InlineMath math="x - z = 0" /> とする。<InlineMath math="x" /> の更新は連立1次方程式</p>
                <BlockMath math="(D^\top D + \rho I)x = D^\top b + \rho z - y" />
                <p>を解くことで、<InlineMath math="z" /> の更新は <InlineMath math="x + y/\rho" /> へのしきい値 <InlineMath math="\lambda/\rho" /> のソフトしきい値処理である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">各反復では、一方の変数、もう一方の変数、乗数の順に更新します。同時に解くのではなく交互に解くことが、部分問題を簡単にする鍵です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">収束定理</h2>
            <p className="leading-relaxed"><InlineMath math="\rho = 0" /> のラグランジュ関数 <InlineMath math="L_0" /> が鞍点をもつことを仮定します。</p>

            <ContentBox type="theorem" title="Theorem 8.6-1 (ADMMの収束)">
                <p><InlineMath math="L_0" /> が鞍点 <InlineMath math="(\bar{x},\bar{z},\bar{y})" /> をもち、各部分問題が解をもつとする。残差 <InlineMath math="r_k = Ax_k + Bz_k - c" /> と目的値 <InlineMath math="p_k = f(x_k) + g(z_k)" /> は、次を満たす。</p>
                <BlockMath math="r_k \to 0, \qquad p_k \to \bar{p}" />
                <p>ここで <InlineMath math="\bar{p} = f(\bar{x}) + g(\bar{z})" /> は最適値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>1回の更新を、<InlineMath math="(x,z,y)" /> から <InlineMath math="(x',z',y')" /> と書き、<InlineMath math="r' = Ax' + Bz' - c" />、<InlineMath math="h = B(z' - z)" /> とする。<InlineMath math="x'" /> の最適性より、<InlineMath math="x'" /> は <InlineMath math="f(x) + \langle y' - \rho h, Ax\rangle" /> を最小にし、<InlineMath math="z'" /> の最適性より、<InlineMath math="z'" /> は <InlineMath math="g(z) + \langle y', Bz\rangle" /> を最小にする。<InlineMath math="\bar{x}, \bar{z}" /> と比べて足し、<InlineMath math="A\bar{x} + B\bar{z} = c" /> を使うと</p>
                <BlockMath math="\begin{aligned} p' - \bar{p} &\le -\langle y', r'\rangle \\ &\quad - \rho\langle h, -r' + B(z' - \bar{z})\rangle \end{aligned}" />
                <p>である。鞍点の不等式からは <InlineMath math="\bar{p} - p' \le \langle\bar{y}, r'\rangle" /> を得る。2式を足し、<InlineMath math="y' = y + \rho r'" /> を使って整理すると、</p>
                <BlockMath math="V(z,y) = \frac1\rho\|y - \bar{y}\|^2 + \rho\|B(z - \bar{z})\|^2" />
                <p>は <InlineMath math="V(z',y') \le V(z,y) - \rho\|r' - h\|^2" /> を満たす。さらに2回目以降は、<InlineMath math="z" /> も <InlineMath math="g + \langle y, B\cdot\rangle" /> の最小点なので、2つの最小性を足して <InlineMath math="\langle y' - y, h\rangle \le 0" />、すなわち <InlineMath math="\langle r', h\rangle \le 0" /> となる。したがって</p>
                <BlockMath math="\begin{aligned} V(z',y') &\le V(z,y) \\ &\quad - \rho\|r'\|^2 - \rho\|h\|^2 \end{aligned}" />
                <p>である。よって <InlineMath math="r_k \to 0" />、<InlineMath math="B(z_{k+1} - z_k) \to 0" /> で、<InlineMath math="y_k" /> と <InlineMath math="Bz_k" /> は有界である。上の2つの不等式の右辺が <InlineMath math="0" /> に収束するので、<InlineMath math="p_k \to \bar{p}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">収束の定理では、目的関数の値と制約の残差が最適な状態に近づくことが保証されます。行列の条件が弱いと、変数そのものは収束しないこともある点に注意してください。</p>
            <p className="leading-relaxed">停止の判定には、制約の残差と反復の変化量の両方を使うのが一般的です。</p>
            <p className="leading-relaxed">どちらも小さくなれば、解に近いと判断できます。実装では、許容誤差を事前に決めておきます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ダグラス＝ラクフォード法との関係</h2>
            <p className="leading-relaxed"><InlineMath math="A = I" />、<InlineMath math="B = -I" />、<InlineMath math="c = 0" /> の場合、ADMMは前節の方法と同じものです。</p>

            <ContentBox type="theorem" title="Theorem 8.6-2 (ADMMとダグラス＝ラクフォード法)">
                <p><InlineMath math="f, g \in \Gamma_0(\mathbb{R}^n)" />、制約を <InlineMath math="x = z" /> とする。<InlineMath math="s_k = x_{k+1} + y_k/\rho" /> とおくと、<InlineMath math="s_k" /> は <InlineMath math="A = \partial f" />、<InlineMath math="B = \partial g" />、<InlineMath math="\gamma = 1/\rho" /> のダグラス＝ラクフォード法の反復になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>この場合の更新は、次のように書ける。</p>
                <BlockMath math="\begin{aligned} x_{k+1} &= \mathrm{prox}_{f/\rho}(z_k - y_k/\rho), \\ z_{k+1} &= \mathrm{prox}_{g/\rho}(x_{k+1} + y_k/\rho), \\ y_{k+1} &= y_k + \rho(x_{k+1} - z_{k+1}) \end{aligned}" />
                <p>第2、第3の式より <InlineMath math="z_{k+1} = \mathrm{prox}_{g/\rho}s_k" />、<InlineMath math="y_{k+1} = \rho(s_k - z_{k+1})" /> である。よって <InlineMath math="x_{k+2} = \mathrm{prox}_{f/\rho}(2z_{k+1} - s_k)" /> で</p>
                <BlockMath math="s_{k+1} = s_k + x_{k+2} - z_{k+1}" />
                <p>となる。これは Theorem 8.5-3 の反復の形である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがってこの場合は、解があれば Theorem 8.5-3 より、<InlineMath math="z_k" /> と <InlineMath math="y_k" /> そのものも収束します。</p>

            <ContentBox type="remark" title="分散最適化">
                <p>データを多数の計算機に分けて持つ場合、ADMMでは各計算機が自分の部分問題を解き、結果を集めて平均や射影を取ります。1回の通信で小さなベクトルを交換するだけで済むので、統計や機械学習の大規模計算で広く使われています。</p>
            </ContentBox>
            <p className="leading-relaxed">本章のアルゴリズムは、単調作用素の理論で統一的に理解できました。凸解析の道具が、実際の計算方法と直接結びついていることを確認してください。</p>

            <ContentBox type="note" title="§8.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ADMMは、拡張ラグランジュ関数を変数ごとに交互に最小化し、乗数を更新する（Definition 8.6-1）。</li>
                    <li>鞍点があれば、残差は <InlineMath math="0" /> に、目的値は最適値に収束する（Theorem 8.6-1）。</li>
                    <li>制約が <InlineMath math="x = z" /> の場合は、ダグラス＝ラクフォード法と一致する（Theorem 8.6-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
