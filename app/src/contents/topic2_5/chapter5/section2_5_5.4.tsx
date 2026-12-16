import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_4_1, Fig5_4_2 } from '../figures/Figures';

export default function QuotientSpaceExamples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §5.3 で学んだ商位相と商写像を使うと、線分や正方形を貼り合わせて、円周やトーラスのような「閉じた」図形を作ることができます。
                本節では、貼り合わせで作った商空間が、よく知っている図形と同相であることを、Proposition 5.3-1 と Proposition 5.3-2 を使って確かめます。
                また、実数直線を整数のずれで同一視するという、もう一つの重要な構成も扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線分と正方形の貼り合わせ</h2>

            <p>
                同一視（商をとる操作）によって、基礎的な図形から新しい図形が生まれます。まず、線分の両端を貼り合わせます。
            </p>

            <ContentBox type="example" title="Example 5.4-1 (線分を繋いで円を作る)">
                <p>閉区間 <InlineMath math="[0, 1]" /> の両端点だけを同一視した商空間 <InlineMath math="[0, 1]/\sim" />（<InlineMath math="0 \sim 1" />）は、単位円 <InlineMath math="S^1 \subset \mathbb{R}^2" /> と同相である。</p>
                <p className="mt-2"><InlineMath math="f: [0, 1] \to S^1" />、<InlineMath math="f(t) = (\cos 2\pi t, \sin 2\pi t)" /> は連続な全射であり、<InlineMath math="f(s) = f(t)" /> となるのは <InlineMath math="s = t" /> または <InlineMath math="\{s, t\} = \{0, 1\}" /> のときに限る。したがって <InlineMath math="f" /> が定める同値関係は <InlineMath math="0 \sim 1" /> に他ならない。</p>
                <p className="mt-2"><InlineMath math="f" /> は閉写像である。<InlineMath math="F \subset [0, 1]" /> を閉集合とし、<InlineMath math="t_n \in F" /> について <InlineMath math="f(t_n) \to p \in S^1" /> とする。<InlineMath math="\{t_n\}" /> は有界であるから収束部分列 <InlineMath math="t_{n_k} \to t" /> をもち（ボルツァーノ＝ワイエルシュトラスの定理）、<InlineMath math="F" /> は閉集合であるから <InlineMath math="t \in F" /> である。<InlineMath math="f" /> は連続であるから <InlineMath math="f(t) = \lim f(t_{n_k}) = p" /> であり、<InlineMath math="p \in f(F)" /> である。したがって <InlineMath math="f(F)" /> は、<InlineMath math="\mathbb{R}^2" /> の部分空間 <InlineMath math="S^1" /> の閉集合である。</p>
                <p className="mt-2">Proposition 5.3-1 より <InlineMath math="f" /> は商写像であり、Proposition 5.3-2 より <InlineMath math="[0, 1]/\sim\ \cong S^1" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.4-1" caption={<>線分から円を作る。<InlineMath math="[0,1]" /> の両端 <InlineMath math="0" />、<InlineMath math="1" /> を同一視すると、円周 <InlineMath math="S^1" /> に同相な空間が得られる。</>}>
                <Fig5_4_1 />
            </Figure>

            <p className="leading-relaxed">つぎに、2次元の例を調べます。</p>

            <ContentBox type="example" title="Example 5.4-2 (トーラスとクラインの壺)">
                <p>正方形 <InlineMath math="Q = [0, 1] \times [0, 1]" /> の辺を貼り合わせて得られる、2つの曲面を考える。</p>
                <p className="mt-2">(1) <InlineMath math="(0, t) \sim (1, t)" />、<InlineMath math="(s, 0) \sim (s, 1)" /> で貼り合わせた商空間を <b>トーラス（torus）</b> という。<InlineMath math="g: Q \to S^1 \times S^1" />、<InlineMath math="g(s, t) = (f(s), f(t))" />（<InlineMath math="f" /> は Example 5.4-1 の写像）は連続な全射であり、<InlineMath math="g(s, t) = g(s', t')" /> となることは上の同値関係に他ならない。<InlineMath math="S^1 \times S^1" /> を <InlineMath math="\mathbb{R}^4" /> の部分空間とみなすと、Example 5.4-1 と同様の点列の議論により <InlineMath math="g" /> は閉写像である。よって Proposition 5.3-1 と Proposition 5.3-2 より、トーラスは <InlineMath math="S^1 \times S^1" /> と同相である。</p>
                <p className="mt-2">(2) <InlineMath math="(0, t) \sim (1, 1 - t)" />、<InlineMath math="(s, 0) \sim (s, 1)" /> で貼り合わせた商空間を <b>クラインの壺（Klein bottle）</b> という。左右の辺を、向きを逆にして貼り合わせたものであり、3次元空間の中には自己交差なしには実現できない。</p>
            </ContentBox>

            <Figure label="Figure 5.4-2" caption={<>正方形の辺の貼り合わせ。向きをそろえて貼るとトーラス、左右の辺を逆向きに貼るとクラインの壺が得られる。</>}>
                <Fig5_4_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">実数直線の整数による商</h2>

            <p>
                Example 5.4-1 では線分の端を貼り合わせて円周を作りました。同じ円周は、実数直線全体を「整数だけずれた点どうし」で同一視しても得られます。
                こちらの見方では、商写像が閉写像ではなく開写像であることを用います。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (円周は実数直線の整数による商)">
                <p><InlineMath math="\mathbb{R}" /> 上の同値関係を <InlineMath math="s \sim t \iff s - t \in \mathbb{Z}" /> で定め、その商空間を <InlineMath math="\mathbb{R}/\mathbb{Z}" /> と書く。このとき <InlineMath math="\mathbb{R}/\mathbb{Z}" /> は単位円 <InlineMath math="S^1" /> と同相である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p: \mathbb{R} \to S^1" />、<InlineMath math="p(t) = (\cos 2\pi t, \sin 2\pi t)" /> とおく。<InlineMath math="p" /> は連続な全射であり、<InlineMath math="p(s) = p(t) \iff s - t \in \mathbb{Z}" /> である。<InlineMath math="p" /> が開写像であることを示せば、Proposition 5.3-1 より <InlineMath math="p" /> は商写像であり、Proposition 5.3-2 より <InlineMath math="\mathbb{R}/\mathbb{Z} \cong S^1" /> が従う。</p>
                <p className="mt-2">まず、2点の距離を計算する。加法定理より</p>
                <BlockMath math="\begin{aligned} |p(s) - p(t)|^2 &= 2 - 2\cos 2\pi(s - t) \\ &= 4\sin^2 \pi(s - t) \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="0 \le x \le \pi/2" /> で <InlineMath math="\sin x \ge (2/\pi) x" /> であるから、<InlineMath math="|s - t| \le 1/2" /> ならば <InlineMath math="|p(s) - p(t)| \ge 4|s - t|" /> である。</p>
                <p className="mt-2"><InlineMath math="O \subset \mathbb{R}" /> を開集合とし、<InlineMath math="t_0 \in O" /> をとる。<InlineMath math="(t_0 - \delta, t_0 + \delta) \subset O" /> をみたす <InlineMath math="0 < \delta \le 1/2" /> をとる。<InlineMath math="q \in S^1" /> が <InlineMath math="|q - p(t_0)| < 4\delta" /> をみたすとする。<InlineMath math="p" /> は周期 1 の全射であるから、<InlineMath math="q = p(s)" />、<InlineMath math="|s - t_0| \le 1/2" /> となる <InlineMath math="s" /> がある。上の不等式より <InlineMath math="4|s - t_0| \le |q - p(t_0)| < 4\delta" /> であるから、<InlineMath math="s \in (t_0 - \delta, t_0 + \delta) \subset O" /> である。よって、<InlineMath math="S^1" /> の開集合 <InlineMath math="S^1 \cap B(p(t_0), 4\delta)" /> は <InlineMath math="p(O)" /> に含まれる。<InlineMath math="p(O)" /> の各点についてこれが成り立つので、<InlineMath math="p(O)" /> は <InlineMath math="S^1" /> の開集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                同じ方法で、平面を整数格子のずれで同一視すると、トーラスが得られます。
            </p>

            <ContentBox type="example" title="Example 5.4-3 (平面の整数格子による商とトーラス)">
                <p><InlineMath math="\mathbb{R}^2" /> 上の同値関係を <InlineMath math="(s, t) \sim (s', t') \iff (s - s', t - t') \in \mathbb{Z}^2" /> で定め、商空間を <InlineMath math="\mathbb{R}^2/\mathbb{Z}^2" /> と書く。<InlineMath math="q: \mathbb{R}^2 \to S^1 \times S^1" />、<InlineMath math="q(s, t) = (p(s), p(t))" />（<InlineMath math="p" /> は Proposition 5.4-1 の写像）は、Theorem 5.2-1 より連続な全射であり、<InlineMath math="q(s, t) = q(s', t')" /> となることは上の同値関係に他ならない。</p>
                <p className="mt-2"><InlineMath math="q" /> は開写像である。開集合 <InlineMath math="U, V \subset \mathbb{R}" /> について <InlineMath math="q(U \times V) = p(U) \times p(V)" /> は開集合であり、<InlineMath math="\mathbb{R}^2" /> の開集合はこの形の集合の和集合である（Proposition 5.2-1）。和集合の像は像の和集合であるから、開集合の像は開集合である。</p>
                <p className="mt-2">Proposition 5.3-1 と Proposition 5.3-2 より <InlineMath math="\mathbb{R}^2/\mathbb{Z}^2 \cong S^1 \times S^1" /> であり、Example 5.4-2 と合わせると、<InlineMath math="\mathbb{R}^2/\mathbb{Z}^2" /> はトーラスと同相であることが確認できる。</p>
            </ContentBox>

            <p>
                実数直線の整数による商は、後の分野で重要な役割を果たします。その背景に触れておきます。
            </p>

            <ContentBox type="remark" title="群による商と被覆空間">
                <p>
                    <InlineMath math="\mathbb{R}/\mathbb{Z}" /> は、整数全体の加法群 <InlineMath math="\mathbb{Z}" /> が平行移動 <InlineMath math="t \mapsto t + n" /> によって <InlineMath math="\mathbb{R}" /> に作用するとき、その軌道（同じ点に移り合う点の集まり）を1点とみなした空間です。
                    写像 <InlineMath math="p: \mathbb{R} \to S^1" /> は、円周の各点の近くでは <InlineMath math="\mathbb{R}" /> の互いに交わらない開区間の和と見える、という性質をもちます。このような写像を被覆写像といい、位相幾何学で円周の基本群を計算する際の出発点になります。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「商空間の例」の内容を、次にまとめます。次の第6章では「分離公理」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>商写像による同定を用いると、<InlineMath math="[0, 1]/\sim" /> が円周と、正方形の貼り合わせがトーラスと同相であることが示される。</li>
                    <li>同一視の仕方を変えると、クラインの壺のように3次元空間に埋め込めない曲面も得られる。</li>
                    <li><InlineMath math="p(t) = (\cos 2\pi t, \sin 2\pi t)" /> は開写像であり、<InlineMath math="\mathbb{R}/\mathbb{Z}" /> は円周と同相である。同様に <InlineMath math="\mathbb{R}^2/\mathbb{Z}^2" /> はトーラスと同相である。</li>
                    <li>商空間の同定では、連続な全射が開写像または閉写像であることを確かめ、同値関係が一致することを確認すればよい。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
