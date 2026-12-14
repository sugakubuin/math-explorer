import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DoublyPeriodicFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ここから、本トピックの主役である楕円関数を定義します。整関数には二重周期をもつものがないので、極を許した有理型関数を考えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">二重周期をもつ正則関数は、基本領域の上で有界になるため定数しかありません。そこで、極を許します。この定義のもとでどのような関数があるのかを、順に調べていきます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">楕円関数</h2>

            <ContentBox type="definition" title="Definition 2.3-1 (楕円関数)">
                <p><InlineMath math="\mathbb{C}" /> 上の有理型関数 <InlineMath math="f" /> が、すべての <InlineMath math="\omega \in \Lambda" /> と <InlineMath math="z" /> に対して</p>
                <BlockMath math="f(z + \omega) = f(z)" />
                <p>を満たすとき、<InlineMath math="f" /> を格子 <InlineMath math="\Lambda" /> に関する<b>楕円関数（elliptic function）</b>、または<b>二重周期関数</b>という。その全体を <InlineMath math="\mathcal{K}(\Lambda)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (定数と導関数)">
                <p>定数関数は楕円関数である。<InlineMath math="f \in \mathcal{K}(\Lambda)" /> なら、<InlineMath math="f(z + \omega) = f(z)" /> を微分して <InlineMath math="f' \in \mathcal{K}(\Lambda)" /> となる。定数でない例は、第1章の <InlineMath math="\mathrm{sn}" />（格子 <InlineMath math="4K\mathbb{Z} + 2iK'\mathbb{Z}" />）である。</p>
            </ContentBox>
            <p className="leading-relaxed">条件は基底の2つの周期について確かめれば十分です。代数的な構造は次の通りです。</p>

            <p className="leading-relaxed">この同一視により、平面の上の周期関数の問題は、コンパクトな曲面の上の有理型関数の問題に言い換えられます。どちらの見方も使えるようにしておきましょう。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (楕円関数体)">
                <p><InlineMath math="\mathcal{K}(\Lambda)" /> は微分で閉じた体で、複素トーラス <InlineMath math="\mathbb{C}/\Lambda" /> の有理型関数体と同一視できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>周期性は和、積、<InlineMath math="0" /> でない関数による商、微分で保たれる。楕円関数 <InlineMath math="f" /> は剰余類で値が定まるので <InlineMath math="\mathbb{C}/\Lambda" /> の関数 <InlineMath math="F" /> を定め、局所座標が <InlineMath math="\pi" /> の逆であることから <InlineMath math="F" /> は有理型である。逆に <InlineMath math="F" /> が有理型なら <InlineMath math="F \circ \pi" /> は楕円関数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、複素解析のコンパクトリーマン面の理論がそのまま使えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定義では、与えられた格子を周期にもつことを要求しました。関数の側から見て、周期がもっと多いことはありうるのか、またどのような集まりになるのかを確認します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">周期の全体</h2>
            <p className="leading-relaxed">一般の有理型関数について、周期がどれだけありうるかを確認します。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (周期群の離散性)">
                <p>定数でない有理型関数 <InlineMath math="f" /> の周期の全体 <InlineMath math="G = \{\omega : f(z + \omega) = f(z)\}" /> は、<InlineMath math="\mathbb{C}" /> の離散部分群である。したがって <InlineMath math="G" /> は <InlineMath math="\{0\}" />、<InlineMath math="\omega\mathbb{Z}" />、格子のいずれかである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> は明らかに部分群である。離散でないとすると、<InlineMath math="0" /> でない周期の列 <InlineMath math="\omega_n \to 0" /> がある。<InlineMath math="f" /> が正則な点 <InlineMath math="z_0" /> をとると <InlineMath math="f(z_0 + \omega_n) = f(z_0)" /> だから、<InlineMath math="f - f(z_0)" /> の零点が <InlineMath math="z_0" /> に集積する。一致の定理より <InlineMath math="f" /> は定数となり矛盾する。後半は Theorem 2.1-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">3つの場合は、それぞれ実際に起こります。</p>

            <ContentBox type="example" title="Example 2.3-2 (周期群の3つの型)">
                <p><InlineMath math="f = z" /> の周期群は <InlineMath math="\{0\}" />、<InlineMath math="f = e^z" /> では <InlineMath math="2\pi i\mathbb{Z}" />、<InlineMath math="f = \mathrm{sn}" /> では <InlineMath math="4K\mathbb{Z} + 2iK'\mathbb{Z}" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">周期群の形がわかりました。最後に、楕円関数の全体を見通しよくする分解を準備します。</p>

            <p className="leading-relaxed">楕円関数を調べるときには、偶関数と奇関数に分けると見通しがよくなります。</p>

            <ContentBox type="proposition" title="Proposition 2.3-2 (偶部と奇部)">
                <p><InlineMath math="\Lambda" /> に関する楕円関数 <InlineMath math="f" /> は、偶の楕円関数と奇の楕円関数の和にただ1通りに分解できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Lambda" /> は <InlineMath math="-\omega" /> を含むので <InlineMath math="f(-z)" /> も楕円関数である。<InlineMath math="f_{\pm}(z) = (f(z) \pm f(-z))/2" /> とおけばよい。一意性は、偶かつ奇の関数が <InlineMath math="0" /> だけであることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この分解は、第3章で楕円関数をすべて決定するときに使います。</p>

            <ContentBox type="remark" title="存在は自明でない">
                <p>定数でない楕円関数が本当にあるかは、定義からはわかりません。平行移動の和 <InlineMath math="\displaystyle \sum_{\omega}(z - \omega)^{-n}" /> を考えると、<InlineMath math="n \ge 3" /> なら収束して楕円関数になりますが、<InlineMath math="n = 2" /> では収束の工夫が必要です。第3章の <InlineMath math="\wp" /> 関数は、この工夫の結果です。</p>
            </ContentBox>
            <p className="leading-relaxed">楕円関数の全体は、四則演算と微分で閉じた体をなします。ただし、定数以外の元が実際にあることは、まだ示していません。次節で性質を調べ、第3章で構成します。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>格子の元をすべて周期にもつ有理型関数を楕円関数という（Definition 2.3-1）。</li>
                    <li>楕円関数の全体は、トーラスの有理型関数体と同じである（Proposition 2.3-1）。</li>
                    <li>定数でない有理型関数の周期の階数は高々 <InlineMath math="2" /> である（Theorem 2.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
