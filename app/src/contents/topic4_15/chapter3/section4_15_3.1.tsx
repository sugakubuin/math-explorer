import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4153 } from '../figures/Figures';

export default function Content4_15_3_1() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">大きな群の表現を直接作るのは難しいことがあります。一方、部分群、とくに可換な部分群の表現はよく分かります。そこで、部分群の表現から全体の群の表現を作り出す方法を考えます。これが誘導表現です。逆向きの操作である制限と組にして調べることで、両者の間の深い関係が見えてきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">制限表現と誘導表現</h2>

            <p className="leading-relaxed">制限は単純な操作です。群の表現を、部分群の元についてだけ考えます。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (制限表現)">
                <p><InlineMath math="H" /> を <InlineMath math="G" /> の部分群、<InlineMath math="V" /> を <InlineMath math="G" /> の表現とする。<InlineMath math="\rho" /> を <InlineMath math="H" /> に制限して得られる <InlineMath math="H" /> の表現を<b>制限表現</b>（restriction）といい、<InlineMath math="\mathrm{Res}^G_H V" /> または <InlineMath math="\mathrm{Res}\, V" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (2次表現の巡回部分群への制限)">
                <p><InlineMath math="S_3" /> の 2 次の既約表現 <InlineMath math="W" /> を <InlineMath math="C_3 = \langle (1\,2\,3) \rangle" /> に制限すると、固有値が <InlineMath math="\omega, \omega^2" /> の2つの 1 次の表現の直和になる。既約表現を制限すると、一般には可約になる。</p>
            </ContentBox>

            <p className="leading-relaxed">誘導は、これより工夫が必要です。部分群 <InlineMath math="H" /> の表現 <InlineMath math="W" /> しかないのに、<InlineMath math="H" /> の外の元の作用も定めなければなりません。そこで、群全体の上の <InlineMath math="W" /> に値をもつ関数で、<InlineMath math="H" /> の作用と両立するものを考えます。</p>

            <ContentBox type="definition" title="Definition 3.1-2 (誘導表現)">
                <p><InlineMath math="W" /> を <InlineMath math="H" /> の表現とする。関数の空間</p>
                <BlockMath math="\{ f : G \to W \mid f(hx) = h f(x) \ (h \in H) \}" />
                <p className="mt-2">に、<InlineMath math="(g f)(x) = f(xg)" /> で <InlineMath math="G" /> を作用させた表現を<b>誘導表現</b>（induced representation）といい、<InlineMath math="\mathrm{Ind}^G_H W" /> または <InlineMath math="\mathrm{Ind}\, W" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (両極端の部分群からの誘導)">
                <p><InlineMath math="H = \{e\}" />、<InlineMath math="W = \mathbb{C}" /> のときは、条件がなく、<InlineMath math="\mathrm{Ind}\, W" /> は <InlineMath math="G" /> 上の関数全体である。<InlineMath math="g" /> は <InlineMath math="x" /> でのデルタ関数を <InlineMath math="x g^{-1}" /> でのデルタ関数に移すので、正則表現と同値になる。<InlineMath math="H = G" /> のときは、<InlineMath math="f" /> は <InlineMath math="f(e)" /> で決まり、<InlineMath math="\mathrm{Ind}\, W \cong W" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">剰余類による表示と普遍性</h2>

            <p className="leading-relaxed">関数は、<InlineMath math="H" /> の剰余類ごとに1点の値を決めれば定まります。このことから、誘導表現の次元と、具体的な作用の形が分かります。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (剰余類への分解)">
                <p><InlineMath math="G = t_1 H \cup \cdots \cup t_m H" />（非交和）とする。<InlineMath math="w \in W" /> に対し、<InlineMath math="H" /> の外で <InlineMath math="0" />、<InlineMath math="h \in H" /> で <InlineMath math="f_w(h) = hw" /> となる関数を <InlineMath math="f_w" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="\mathrm{Ind}\, W" /> の元は <InlineMath math="t_1 f_{w_1} + \cdots + t_m f_{w_m}" /> と一意に書ける。特に次が成り立つ。</p>
                <BlockMath math="\dim \mathrm{Ind}^G_H W = [G : H] \, \dim W" />
                <p className="mt-2">(2) <InlineMath math="g t_i = t_j h" />（<InlineMath math="h \in H" />）ならば、次が成り立つ。</p>
                <BlockMath math="g (t_i f_w) = t_j f_{hw}" />
                <p className="mt-2">(3) <InlineMath math="h \in H" /> に対して <InlineMath math="h f_w = f_{hw}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(3) <InlineMath math="(h f_w)(x) = f_w(xh)" /> は、<InlineMath math="x \in H" /> のときだけ <InlineMath math="0" /> でなく、値は <InlineMath math="x h w = f_{hw}(x)" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="(t_i f_w)(x) = f_w(x t_i)" /> は、<InlineMath math="x \in H t_i^{-1}" /> のときだけ <InlineMath math="0" /> でない。右剰余類 <InlineMath math="H t_1^{-1}, \ldots, H t_m^{-1}" /> は <InlineMath math="G" /> の分割である。<InlineMath math="f \in \mathrm{Ind}\, W" /> は、<InlineMath math="H t_i^{-1}" /> 上では1点 <InlineMath math="t_i^{-1}" /> での値で決まるので、<InlineMath math="w_i = f(t_i^{-1})" /> とすれば <InlineMath math="\displaystyle f = \sum_i t_i f_{w_i}" /> と一意に書ける。</p>
                <p className="mt-2">(2) <InlineMath math="g t_i f_w = t_j h f_w = t_j f_{hw}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">命題は、誘導表現が「<InlineMath math="W" /> の写しを剰余類の個数だけ並べ、群の元がその写しを入れ替える」表現であることを示しています。</p>

            <Figure label="Figure 3.1-1" caption={<>誘導表現の構造。部分空間の写しが剰余類の個数だけ並び、群の元がそれらを移し合う。</>}>
                <Fig4153 />
            </Figure>

            <ContentBox type="example" title="Example 3.1-3 (3次巡回群からの誘導)">
                <p><InlineMath math="H = \langle r \rangle" />（<InlineMath math="r = (1\,2\,3)" />）の表現 <InlineMath math="r \mapsto \omega" /> を <InlineMath math="S_3" /> に誘導する。<InlineMath math="s = (1\,2)" /> とし、剰余類の代表を <InlineMath math="e, s" /> にとる。<InlineMath math="w = 1" /> に対する <InlineMath math="f_w" /> を <InlineMath math="f_1" />、<InlineMath math="f_2 = s f_1" /> とすると、これが基底になる。<InlineMath math="s r = r^{-1} s" /> から</p>
                <BlockMath math="r f_1 = \omega f_1, \quad r f_2 = \omega^{-1} f_2" />
                <p className="mt-2">となり、<InlineMath math="s" /> は <InlineMath math="f_1" /> と <InlineMath math="f_2" /> を入れ替える。<InlineMath math="r" /> の固有値は <InlineMath math="\omega, \omega^2" /> なので、これは2次の既約表現 <InlineMath math="W" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">誘導表現は、次の性質で特徴づけられます。具体的な関数の形を忘れて、この性質だけで議論できるようになります。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (誘導表現の普遍性)">
                <p><InlineMath math="V" /> を <InlineMath math="G" /> の表現、<InlineMath math="\varphi : W \to V" /> を <InlineMath math="H" />-準同型とする。このとき、すべての <InlineMath math="w \in W" /> に対して</p>
                <BlockMath math="\Phi(f_w) = \varphi(w)" />
                <p className="mt-2">となる <InlineMath math="G" />-準同型 <InlineMath math="\Phi : \mathrm{Ind}\, W \to V" /> がただ一つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Ind}\, W" /> は <InlineMath math="f_w" /> たちの <InlineMath math="G" /> による像で張られるので、一意性は明らかである。存在については</p>
                <BlockMath math="\Phi \Bigl( \sum_i t_i f_{w_i} \Bigr) = \sum_i t_i \, \varphi(w_i)" />
                <p className="mt-2">と定める。<InlineMath math="g t_i = t_j h" /> のとき</p>
                <BlockMath math="\Phi(g t_i f_w) = t_j \varphi(hw) = t_j h \varphi(w)" />
                <p className="mt-2">であり、右辺は <InlineMath math="g t_i \varphi(w) = g \, \Phi(t_i f_w)" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">普遍性を2回使うと、誘導を段階的に行っても、一度に行っても同じであることが分かります。</p>

            <ContentBox type="corollary" title="Corollary 3.1-1 (誘導の推移律)">
                <p><InlineMath math="K \subset H \subset G" /> を部分群、<InlineMath math="U" /> を <InlineMath math="K" /> の表現とすると、次が成り立つ。</p>
                <BlockMath math="\mathrm{Ind}^G_H \, \mathrm{Ind}^H_K U \cong \mathrm{Ind}^G_K U" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>普遍性を2回使うと、<InlineMath math="u \mapsto f_{f_u}" /> を延長する <InlineMath math="G" />-準同型 <InlineMath math="\mathrm{Ind}^G_K U \to \mathrm{Ind}^G_H \mathrm{Ind}^H_K U" /> が得られる。右辺は <InlineMath math="f_{f_u}" /> の <InlineMath math="G" /> による像で張られるので、これは全射である。両辺の次元はどちらも <InlineMath math="[G : K] \dim U" /> だから同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">こうして、誘導は部分群の列に沿って少しずつ行えることが分かりました。次の節では、制限と誘導が互いに「随伴」の関係にあることを示し、誘導表現の分解を計算する道具にします。</p>

            <ContentBox type="remark" title="群環による表し方">
                <p>誘導表現は、群環を使うと <InlineMath math="\mathbb{C}[G] \otimes_{\mathbb{C}[H]} W" /> と書けます。非可換な環の上のテンソル積を使うと、普遍性はその一般的な性質そのものになります。ここでは、必要な道具を増やさないように、関数の空間として構成しました。</p>
            </ContentBox>

            <p className="leading-relaxed">制限と誘導は、方向が逆の操作ですが、互いに逆の操作ではありません。誘導してから制限すると、もとの表現より大きな表現になります。その中身は、マッキーの定理が教えてくれます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>制限は表現を部分群に限ること、誘導は部分群の表現から全体の表現を作ることである。</li>
                    <li><InlineMath math="\dim \mathrm{Ind}\, W = [G : H] \dim W" /> であり、群の元は <InlineMath math="W" /> の写しを移し合う。</li>
                    <li><InlineMath math="H" />-準同型 <InlineMath math="W \to V" /> は、<InlineMath math="G" />-準同型 <InlineMath math="\mathrm{Ind}\, W \to V" /> に一意に延長される（Theorem 3.1-1）。</li>
                    <li>誘導は推移律を満たす。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
