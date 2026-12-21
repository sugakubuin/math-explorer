import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_4_1 } from '../figures/Figures';

export default function QuantumInformationOutlook() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">これまでの情報理論は、情報を、古典的な確率変数として扱ってきました。ところが、原子や光子のような量子系の状態は、確率分布では表しきれません。量子力学では、系の状態を、複素ベクトル空間の行列（密度行列）で表し、確率分布のエントロピーや KL ダイバージェンスに当たる量が、行列のエントロピーなどに拡張されます。</p>

            <p className="leading-relaxed">この節では、有限次元の量子系だけを扱い、密度行列、フォン・ノイマンエントロピー、量子相対エントロピーの 3 つを導入します。古典の理論との対応を見るのが目的で、量子通信の全体像は、末尾の備考で紹介するにとどめます。この節では、対数は 2 を底とします（単位はビット）。また、複素行列 <InlineMath math="A" /> に対して、<InlineMath math="A^\dagger" /> は、成分の複素共役をとって転置した行列（随伴行列）、<InlineMath math="\mathrm{tr}\, A" /> は、対角成分の和（トレース）を表します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">密度行列とフォン・ノイマンエントロピー</h2>

            <ContentBox type="definition" title="Definition 6.4-1 (密度行列)">
                <p><InlineMath math="d" /> 次元の複素ベクトル空間 <InlineMath math="\mathbb{C}^d" /> の量子系の状態を表す <InlineMath math="d \times d" /> 複素行列 <InlineMath math="\rho" /> で、次の 3 条件を満たすものを<b>密度行列</b>（density matrix）という。</p>
                <BlockMath math="\rho^\dagger = \rho, \qquad \rho \ge 0, \qquad \mathrm{tr}\, \rho = 1" />
                <p>ここで、<InlineMath math="\rho \ge 0" /> は、すべてのベクトル <InlineMath math="v" /> について <InlineMath math="v^\dagger \rho v \ge 0" /> が成り立つこと（半正定値）を表す。単位ベクトル <InlineMath math="|\psi\rangle" /> の射影 <InlineMath math="|\psi\rangle\langle\psi|" /> の形の密度行列を<b>純粋状態</b>、それ以外を<b>混合状態</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (量子ビットの密度行列)">
                <p><InlineMath math="d = 2" /> の系（量子ビット）で、基底を <InlineMath math="|0\rangle = (1, 0)^T" />、<InlineMath math="|1\rangle = (0, 1)^T" /> とする。<InlineMath math="p \in [0, 1]" /> に対し、次の行列は密度行列である。</p>
                <BlockMath math="\rho = \begin{pmatrix} p & 0 \\ 0 & 1 - p \end{pmatrix}" />
                <p>エルミートで、固有値 <InlineMath math="p, 1 - p" /> が 0 以上で、トレースが 1 だからである。これは、確率 <InlineMath math="p" /> で <InlineMath math="|0\rangle" />、確率 <InlineMath math="1 - p" /> で <InlineMath math="|1\rangle" /> を取る、古典的な確率分布に対応する。<InlineMath math="p = 1" /> なら純粋状態 <InlineMath math="|0\rangle\langle 0|" />、<InlineMath math="0 < p < 1" /> なら混合状態である。また、<InlineMath math="|+\rangle = (|0\rangle + |1\rangle)/\sqrt{2}" /> の射影は、全成分が <InlineMath math="1/2" /> の行列で、これも純粋状態である。</p>
            </ContentBox>

            <p className="leading-relaxed">古典の確率分布のエントロピーを、密度行列に拡張するには、行列の固有値を使います。そのために、エルミート行列は、直交するベクトルの方向に分解できるという事実（スペクトル分解）が必要になります。この事実は、線形代数学の標準的な定理ですが、この教材の前提科目では証明していないので、ここで示しておきます。</p>

            <ContentBox type="lemma" title="Lemma 6.4-1 (エルミート行列のスペクトル分解)">
                <p><InlineMath math="A" /> が <InlineMath math="d \times d" /> のエルミート行列（<InlineMath math="A^\dagger = A" />）ならば、<InlineMath math="\mathbb{C}^d" /> の正規直交基底 <InlineMath math="u_1, \ldots, u_d" /> と実数 <InlineMath math="\lambda_1, \ldots, \lambda_d" /> が存在して、次が成り立つ。</p>
                <BlockMath math="A u_i = \lambda_i u_i \quad (i = 1, \ldots, d)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d" /> についての帰納法で示す。<InlineMath math="d = 1" /> は明らかである。<InlineMath math="d \ge 2" /> とする。特性多項式 <InlineMath math="\det(A - \lambda I)" /> は、<InlineMath math="d \ge 1" /> 次の複素係数の多項式なので、代数学の基本定理（1-1 線形代数学I §6.2）により、複素数の根 <InlineMath math="\lambda_1" /> をもつ。対応する固有ベクトルを、長さ 1 にとって <InlineMath math="u_1" /> とする。</p>
                <p className="mt-2">固有値は実数である。実際、<InlineMath math="\lambda_1 = u_1^\dagger A u_1" /> で、その複素共役は <InlineMath math="(u_1^\dagger A u_1)^\dagger = u_1^\dagger A^\dagger u_1 = u_1^\dagger A u_1" /> なので、<InlineMath math="\lambda_1" /> は自分自身の複素共役に等しく、実数である。</p>
                <p className="mt-2">次に、<InlineMath math="u_1" /> に直交するベクトル全体を <InlineMath math="W" /> とする。<InlineMath math="w \in W" /> ならば、<InlineMath math="u_1^\dagger (A w) = (A u_1)^\dagger w = \lambda_1 u_1^\dagger w = 0" /> なので、<InlineMath math="A w \in W" /> である。したがって、<InlineMath math="A" /> は、<InlineMath math="(d - 1)" /> 次元の空間 <InlineMath math="W" /> の上のエルミート変換とみなせ、帰納法の仮定により、<InlineMath math="W" /> の正規直交基底 <InlineMath math="u_2, \ldots, u_d" /> で、固有ベクトルからなるものがとれる。これに <InlineMath math="u_1" /> を加えたものが、求める基底である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">密度行列は、エルミートで、固有値が 0 以上、和が 1 です（固有値の和はトレースに等しい）。つまり、固有値 <InlineMath math="\lambda_1, \ldots, \lambda_d" /> は、確率分布をなします。この固有値の分布のエントロピーを、状態のエントロピーとして定めます。</p>

            <ContentBox type="definition" title="Definition 6.4-2 (フォン・ノイマンエントロピー)">
                <p>密度行列 <InlineMath math="\rho" /> の固有値を <InlineMath math="\lambda_1, \ldots, \lambda_d" /> とするとき、<InlineMath math="\rho" /> の<b>フォン・ノイマンエントロピー</b>（von Neumann entropy）を、次で定める（<InlineMath math="0 \log 0 = 0" /> とする）。</p>
                <BlockMath math="S(\rho) = -\mathrm{tr}\, \rho \log \rho = -\sum_{i=1}^{d} \lambda_i \log \lambda_i" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-2 (量子ビットのエントロピー)">
                <p>固有値が <InlineMath math="(3/4, 1/4)" /> の密度行列のエントロピーは、次のとおりである。</p>
                <BlockMath math="S(\rho) = -\tfrac{3}{4} \log \tfrac{3}{4} - \tfrac{1}{4} \log \tfrac{1}{4} \approx 0.811" />
                <p>純粋状態は、固有値が <InlineMath math="(1, 0)" /> なので <InlineMath math="S = 0" /> である。完全に混ざった状態 <InlineMath math="\rho = I/2" />（固有値 <InlineMath math="(1/2, 1/2)" />）は <InlineMath math="S = 1" /> で、量子ビットのエントロピーの最大値である。</p>
            </ContentBox>


            <p className="leading-relaxed">エントロピーの値の範囲について、次の命題が成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (エントロピーの範囲)">
                <p><InlineMath math="d \times d" /> の密度行列 <InlineMath math="\rho" /> について、次が成り立つ。</p>
                <BlockMath math="0 \le S(\rho) \le \log d" />
                <p>左の等号は、<InlineMath math="\rho" /> が純粋状態のときに限り、右の等号は、<InlineMath math="\rho = I/d" /> のときに限り成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>固有値の分布 <InlineMath math="(\lambda_1, \ldots, \lambda_d)" /> は確率分布なので、Proposition 1.1-1 により、そのエントロピーは、<InlineMath math="0 \le S(\rho) \le \log d" /> を満たす。左の等号は、ある固有値が 1 で、他が 0 のとき、すなわち <InlineMath math="\rho = |u_1\rangle\langle u_1|" /> が純粋状態のときに限る。右の等号は、すべての固有値が <InlineMath math="1/d" /> のとき、すなわち、エルミート行列 <InlineMath math="\rho" /> が、Lemma 6.4-1 の基底で <InlineMath math="I/d" /> と同じ形になるとき（<InlineMath math="\rho = I/d" />）に限る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">古典と量子の違いが、はっきり現れる例を見ます。2 つの純粋状態 <InlineMath math="|0\rangle" /> と <InlineMath math="|+\rangle" /> を、確率 <InlineMath math="1/2" /> ずつで混ぜた状態は、古典の 2 つの選択肢を 1 ビットで区別できるのに対し、量子では、エントロピーが 1 ビットよりずっと小さくなります。これは、2 つの状態が、互いに直交しておらず、完全には区別できないことを反映しています。</p>

            <ContentBox type="example" title="Example 6.4-3 (直交しない状態の混合)">
                <p><InlineMath math="\rho = \tfrac{1}{2} |0\rangle\langle 0| + \tfrac{1}{2} |+\rangle\langle +|" /> を考える。<InlineMath math="|0\rangle\langle 0| = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}" />、<InlineMath math="|+\rangle\langle +| = \tfrac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}" /> なので、次のとおりである。</p>
                <BlockMath math="\rho = \begin{pmatrix} 3/4 & 1/4 \\ 1/4 & 1/4 \end{pmatrix}" />
                <p>トレースは 1 で、固有値は、特性方程式 <InlineMath math="\lambda^2 - \lambda + 1/8 = 0" /> の解 <InlineMath math="\lambda = \tfrac{1}{2}\bigl(1 \pm \tfrac{1}{\sqrt{2}}\bigr) \approx 0.854,\ 0.146" /> である。したがって、エントロピーは、次のとおりである。</p>
                <BlockMath math="S(\rho) = -0.854 \log 0.854 - 0.146 \log 0.146 \approx 0.601" />
                <p>どちらの状態かを表すラベルの古典的なエントロピーは 1 ビットなので、<InlineMath math="S(\rho) = 0.601 < 1" /> である。2 つの状態が直交していれば、固有値が <InlineMath math="(1/2, 1/2)" /> になり、<InlineMath math="S(\rho) = 1" /> になる。</p>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>Example 6.4-3 の 2 つの状態の、ブロッホ球の断面（<InlineMath math="xz" /> 平面）での表示。純粋状態は円周上の点、混合状態は円の内部の点で表される。<InlineMath math="|0\rangle" /> は <InlineMath math="(0, 1)" />、<InlineMath math="|+\rangle" /> は <InlineMath math="(1, 0)" /> で、それらを <InlineMath math="1/2" /> ずつ混ぜた状態は、長さ <InlineMath math="1/\sqrt{2} \approx 0.707" /> のベクトル <InlineMath math="(0.5, 0.5)" /> の点である。</>}>
                <Fig6_4_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">量子相対エントロピー</h2>

            <ContentBox type="definition" title="Definition 6.4-3 (量子相対エントロピー)">
                <p>密度行列 <InlineMath math="\rho" /> と、固有値がすべて正の密度行列 <InlineMath math="\sigma" /> に対し、<b>量子相対エントロピー</b>（quantum relative entropy）を、次で定める。</p>
                <BlockMath math="D(\rho \,\|\, \sigma) = \mathrm{tr}\, \rho \log \rho - \mathrm{tr}\, \rho \log \sigma" />
                <p>ここで、エルミート行列 <InlineMath math="A" /> の固有値分解 <InlineMath math="\displaystyle A = \sum_i \lambda_i |u_i\rangle\langle u_i|" /> に対し、<InlineMath math="\displaystyle \log A = \sum_i (\log \lambda_i) |u_i\rangle\langle u_i|" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-4 (対角行列の場合は古典の KL ダイバージェンス)">
                <p><InlineMath math="\rho = \mathrm{diag}(p_1, \ldots, p_d)" />、<InlineMath math="\sigma = \mathrm{diag}(q_1, \ldots, q_d)" /> と、同じ基底で対角になる場合、<InlineMath math="\log \sigma = \mathrm{diag}(\log q_1, \ldots, \log q_d)" /> なので、次のとおりである。</p>
                <BlockMath math="D(\rho \,\|\, \sigma) = \sum_{i=1}^{d} p_i \log \frac{p_i}{q_i} = D(p \,\|\, q)" />
                <p>つまり、量子相対エントロピーは、古典の KL ダイバージェンスの拡張になっている。</p>
            </ContentBox>

            <p className="leading-relaxed">古典の KL ダイバージェンスは、0 以上で、等号は 2 つの分布が等しいときに限りました（Theorem 1.2-1）。同じことが、量子の場合にも成り立ちます。ただし、2 つの行列が、同じ基底で対角にならないので、証明に、一工夫が必要です。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (クラインの不等式)">
                <p>密度行列 <InlineMath math="\rho" /> と、固有値がすべて正の密度行列 <InlineMath math="\sigma" /> について、次が成り立つ。</p>
                <BlockMath math="D(\rho \,\|\, \sigma) \ge 0" />
                <p>等号が成り立つのは、<InlineMath math="\rho = \sigma" /> のときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 6.4-1 により、<InlineMath math="\displaystyle \rho = \sum_i \lambda_i |u_i\rangle\langle u_i|" />、<InlineMath math="\displaystyle \sigma = \sum_j \mu_j |v_j\rangle\langle v_j|" />（<InlineMath math="\{u_i\}, \{v_j\}" /> は正規直交基底、<InlineMath math="\lambda_i \ge 0" />、<InlineMath math="\mu_j > 0" />）と書ける。<InlineMath math="c_{ij} = |\langle u_i | v_j \rangle|^2" /> とおくと、<InlineMath math="\{v_j\}" /> が正規直交基底であることから <InlineMath math="\displaystyle \sum_j c_{ij} = \|u_i\|^2 = 1" />、<InlineMath math="\{u_i\}" /> が正規直交基底であることから <InlineMath math="\displaystyle \sum_i c_{ij} = 1" /> である。</p>
                <p className="mt-2">トレースを、基底 <InlineMath math="\{u_i\}" /> で計算すると、<InlineMath math="\displaystyle \mathrm{tr}\, \rho \log \rho = \sum_i \lambda_i \ln \lambda_i" /> である（この証明では自然対数を使い、最後に底を戻す）。また、<InlineMath math="\displaystyle \mathrm{tr}\, \rho \log \sigma = \sum_i \lambda_i \langle u_i | \ln \sigma | u_i \rangle = \sum_{i, j} c_{ij} \lambda_i \ln \mu_j" /> である。したがって、次を得る。</p>
                <BlockMath math="D(\rho \,\|\, \sigma) = \sum_{i, j} c_{ij}\, \lambda_i \ln \frac{\lambda_i}{\mu_j}" />
                <p>ここで、不等式 <InlineMath math="\lambda \ln (\lambda/\mu) \ge \lambda - \mu" />（<InlineMath math="\lambda \ge 0" />、<InlineMath math="\mu > 0" />；<InlineMath math="\ln x \le x - 1" /> に <InlineMath math="x = \mu/\lambda" /> を代入し、両辺に <InlineMath math="-\lambda" /> をかける。<InlineMath math="\lambda = 0" /> のときは、両辺とも <InlineMath math="-\mu" /> 以上で成り立つ）を使うと、次のようになる。</p>
                <BlockMath math="D(\rho \,\|\, \sigma) \ge \sum_{i, j} c_{ij} (\lambda_i - \mu_j) = \sum_i \lambda_i - \sum_j \mu_j = 1 - 1 = 0" />
                <p>等号が成り立つなら、<InlineMath math="c_{ij} > 0" /> のすべての組で、不等式 <InlineMath math="\lambda \ln(\lambda/\mu) \ge \lambda - \mu" /> が等号になり、<InlineMath math="\lambda_i = \mu_j" /> が成り立つ。このとき、各 <InlineMath math="v_j" /> について調べる。<InlineMath math="\displaystyle v_j = \sum_i \langle u_i | v_j \rangle u_i" /> で、<InlineMath math="\langle u_i | v_j \rangle \ne 0" /> となる <InlineMath math="i" /> では <InlineMath math="\lambda_i = \mu_j" /> なので、<InlineMath math="\displaystyle \rho v_j = \sum_i \lambda_i \langle u_i | v_j \rangle u_i = \mu_j v_j = \sigma v_j" /> である。これがすべての <InlineMath math="j" /> で成り立つので、<InlineMath math="\rho = \sigma" /> である。逆に <InlineMath math="\rho = \sigma" /> なら、<InlineMath math="D = 0" /> は明らかである。底を 2 に戻しても、<InlineMath math="\ln" /> との差は、正の定数倍だけなので、結論は変わらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">クラインの不等式を、具体的な状態で確かめます。</p>

            <ContentBox type="example" title="Example 6.4-5 (完全に混ざった状態との比較)">
                <p><InlineMath math="\rho = \mathrm{diag}(3/4, 1/4)" />、<InlineMath math="\sigma = I/2" /> の場合、<InlineMath math="\log \sigma = -I" /> なので、<InlineMath math="\mathrm{tr}\, \rho \log \sigma = -1" /> である。したがって、次が成り立つ。</p>
                <BlockMath math="D(\rho \,\|\, \sigma) = -S(\rho) + 1 = 1 - 0.811 = 0.189" />
                <p>一般に、<InlineMath math="\sigma = I/d" /> のとき、<InlineMath math="D(\rho \,\|\, I/d) = \log d - S(\rho)" /> で、Theorem 6.4-1 から Proposition 6.4-1 の右の不等式 <InlineMath math="S(\rho) \le \log d" /> が再び得られる。</p>
            </ContentBox>


            <p className="leading-relaxed">量子情報理論への展望を、補足します。</p>

            <ContentBox type="remark" title="量子情報理論への展望">
                <p>量子情報理論では、古典の理論の各概念に、量子版の対応物があります。通信路容量は、量子ビットの通信路について、ホレボ限界（情報を、量子状態に載せて送るとき、受信側が取り出せる古典情報の量の上限）で与えられます。ホレボ限界は、フォン・ノイマンエントロピーを使って、<InlineMath math="\displaystyle S\bigl(\sum_x p_x \rho_x\bigr) - \sum_x p_x S(\rho_x)" /> と書けます。また、量子には、古典にない現象として、量子もつれ（エンタングルメント）があります。2 つの系の複合状態では、全体の状態が純粋なのに、各部分系は混合状態になり、全体のエントロピーより、部分系のエントロピーの方が大きくなることがあります。古典の確率分布では、<InlineMath math="H(X, Y) \ge H(X)" /> でしたから、これは量子に固有の振る舞いです。この展望は、証明なしの紹介です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、密度行列を導入し、フォン・ノイマンエントロピーと量子相対エントロピーを、古典の量の拡張として定義しました。また、量子相対エントロピーが 0 以上であること（クラインの不等式）を、古典の場合の不等式 <InlineMath math="\ln x \le x - 1" /> に帰着して示しました。これで、この教材で扱った情報理論の概念は、すべて出そろいました。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>量子系の状態は密度行列（エルミート、半正定値、トレース 1）で表される。純粋状態と混合状態がある（Definition 6.4-1）。</li>
                    <li>エルミート行列は、正規直交な固有ベクトルの基底をもつ（Lemma 6.4-1）。</li>
                    <li>フォン・ノイマンエントロピー <InlineMath math="S(\rho)" /> は、固有値の分布のエントロピーで、<InlineMath math="0 \le S \le \log d" />（Definition 6.4-2、Proposition 6.4-1）。</li>
                    <li>量子相対エントロピーは 0 以上で、等号は <InlineMath math="\rho = \sigma" /> のときに限る（Theorem 6.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
