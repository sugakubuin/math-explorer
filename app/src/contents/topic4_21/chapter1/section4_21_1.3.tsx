import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421b } from '../figures/Figures';

export default function TuringMachines() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の2節では、関数の作り方によって計算可能性を定めました。この節では、まったく別の方向から定義します。紙と鉛筆で計算する人の動作を、できるだけ単純な部品に分けるという方向です。チューリングが1936年に導入した考え方です。</p>

            <p className="leading-relaxed">計算する人は、紙の上の記号を見て、書き換え、視線を少し動かします。頭の中の状態は有限種類しかありません。これだけの装置で、再帰関数がすべて計算できることを確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">チューリング機械の定義</h2>

            <p className="leading-relaxed">1マスに1記号を書けるテープと、それを読み書きするヘッドを持つ機械を考えます。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (チューリング機械)">
                <p><b>チューリング機械</b>（Turing machine）は、有限個の状態の集合 <InlineMath math="Q" />、初期状態 <InlineMath math="q_0 \in Q" />、空白記号 <InlineMath math="0" /> を含む有限個のテープ記号の集合 <InlineMath math="\Gamma" />、そして次の部分関数 <InlineMath math="\delta" />（<b>遷移関数</b>）の組である。</p>
                <BlockMath math="\delta : Q \times \Gamma \rightharpoonup Q \times \Gamma \times \{ L, R \}" />
                <p className="mt-2">テープは両方向に無限で、空白でないマスは有限個とする。テープの内容、ヘッドの位置、状態の組を<b>時点表示</b>（configuration）という。状態 <InlineMath math="q" /> で記号 <InlineMath math="a" /> を読み、<InlineMath math="\delta(q, a) = (q', a', D)" /> ならば、そのマスを <InlineMath math="a'" /> に書き換え、ヘッドを <InlineMath math="D" /> の向きに1マス動かし、状態を <InlineMath math="q'" /> にする。<InlineMath math="\delta(q, a)" /> が定義されないとき、機械は<b>停止</b>する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (1を探して延長する機械)">
                <p><InlineMath math="\Gamma = \{ 0, 1 \}" /> とし、<InlineMath math="\delta(q_0, 1) = (q_0, 1, R)" />、<InlineMath math="\delta(q_0, 0) = (q_1, 1, R)" /> とする。<InlineMath math="111" /> の左端から始めると、状態 <InlineMath math="q_0" /> で3回右へ進み、4マス目の空白に <InlineMath math="1" /> を書いて <InlineMath math="q_1" /> に移る。<InlineMath math="q_1" /> の遷移はないので停止し、テープは <InlineMath math="1111" /> になる。</p>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<>上の機械の計算。上段が開始時、下段が停止時のテープとヘッド</>}>
                <Fig421b />
            </Figure>

            <p className="leading-relaxed">関数を計算させるには、入力と出力の表し方を決めておく必要があります。自然数は <InlineMath math="1" /> を並べて表します。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (チューリング計算可能)">
                <p>入力 <InlineMath math="(x_1, \dots, x_n)" /> は、<InlineMath math="1" /> を <InlineMath math="x_i + 1" /> 個並べた塊を <InlineMath math="0" /> 1個で区切って書き、左端の <InlineMath math="1" /> にヘッドを置いた時点表示で表す。機械 <InlineMath math="M" /> がこの時点表示から停止するとき、停止時のテープにある <InlineMath math="1" /> の個数を出力とする。こうして定まる部分関数を <InlineMath math="M" /> が<b>計算する</b>という。ある機械で計算できる部分関数を<b>チューリング計算可能</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-2 (後者関数と加法)">
                <p>入力 <InlineMath math="x" /> には <InlineMath math="1" /> が <InlineMath math="x + 1" /> 個あるので、ただちに停止する機械は後者関数を計算する。加法では、区切りの <InlineMath math="0" /> を <InlineMath math="1" /> に書き換えると <InlineMath math="1" /> が <InlineMath math="x + y + 3" /> 個並ぶので、続けて左端の <InlineMath math="1" /> を3個消せばよい。<InlineMath math="x = 1, y = 2" /> なら <InlineMath math="11 0 111" /> から <InlineMath math="111111" /> を経て <InlineMath math="111" /> となり、出力は <InlineMath math="3" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">レジスタ機械</h2>

            <p className="leading-relaxed">チューリング機械を直接設計するのは手間がかかります。そこで、自然数を入れる箱を操作する機械を中継点にします。</p>

            <ContentBox type="definition" title="Definition 1.3-3 (レジスタ機械)">
                <p><b>レジスタ機械</b>（register machine）は、自然数を保持するレジスタ <InlineMath math="r_0, r_1, \dots" /> と、番号の付いた有限個の命令の列からなる。命令は次の2種類である。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathrm{inc}(i, k)" />：<InlineMath math="r_i" /> を1増やして命令 <InlineMath math="k" /> へ進む。</li>
                    <li><InlineMath math="\mathrm{dec}(i, k, l)" />：<InlineMath math="r_i" /> が正なら1減らして命令 <InlineMath math="k" /> へ、<InlineMath math="0" /> なら命令 <InlineMath math="l" /> へ進む。</li>
                </ul>
                <p className="mt-2">命令 <InlineMath math="0" /> から始め、存在しない番号の命令へ進んだら停止する。入力を <InlineMath math="r_1, \dots, r_n" /> に置き、他を <InlineMath math="0" /> にして実行し、停止時の <InlineMath math="r_0" /> を出力とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (足し算のプログラム)">
                <p>命令 <InlineMath math="0" /> を <InlineMath math="\mathrm{dec}(1, 1, 2)" />、命令 <InlineMath math="1" /> を <InlineMath math="\mathrm{inc}(0, 0)" />、命令 <InlineMath math="2" /> を <InlineMath math="\mathrm{dec}(2, 3, 4)" />、命令 <InlineMath math="3" /> を <InlineMath math="\mathrm{inc}(0, 2)" /> とする。前半で <InlineMath math="r_1" /> の中身を <InlineMath math="r_0" /> に移し、後半で <InlineMath math="r_2" /> の中身を移す。命令 <InlineMath math="4" /> はないので停止し、<InlineMath math="r_0 = x + y" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">命令が2種類しかなくても、表現力は十分にあります。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (再帰関数の実行)">
                <p>すべての部分再帰関数は、レジスタ機械で計算できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>作業用のレジスタは、いくらでも新しいものを使える。まず、<InlineMath math="r_i" /> の値を保ったまま <InlineMath math="r_j" /> に写すプログラムは、<InlineMath math="r_j" /> を空にし、<InlineMath math="r_i" /> を減らしながら <InlineMath math="r_j" /> と作業用レジスタを増やし、作業用レジスタから <InlineMath math="r_i" /> へ戻せば作れる。以下、部分プログラムは入力を壊さず、作業用レジスタを使う前に空にするとする。</p>
                <p className="mt-2">基本関数は、定数 <InlineMath math="0" /> の出力、写して1増やす、指定のレジスタを写す、で計算できる。合成 <InlineMath math="h(g_1, \dots, g_m)" /> は、各 <InlineMath math="g_i" /> の部分プログラムを順に実行して結果を別々のレジスタに置き、それらを入力として <InlineMath math="h" /> の部分プログラムを実行する。</p>
                <p className="mt-2">原始再帰は、結果用のレジスタに <InlineMath math="g(\vec{x})" /> を求め、カウンタ <InlineMath math="t = 0" /> から始めて、<InlineMath math="t < y" /> の間、結果を <InlineMath math="h(\vec{x}, t, \cdot)" /> の値に置き換えて <InlineMath math="t" /> を増やす。最小化は、<InlineMath math="t = 0" /> から <InlineMath math="g(\vec{x}, t)" /> を順に計算し、<InlineMath math="0" /> になった時点の <InlineMath math="t" /> を出力する。ある段で部分プログラムが停止しなければ全体も停止しないので、定義されない場合の約束とも一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">残るのは、レジスタ機械をチューリング機械で模倣することです。テープの上にレジスタの中身を並べて書きます。</p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (チューリング機械による模倣)">
                <p>レジスタ機械で計算できる部分関数は、チューリング計算可能である。とくに、すべての部分再帰関数はチューリング計算可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>プログラムが使うレジスタを <InlineMath math="r_0, \dots, r_m" /> とする。テープには、各 <InlineMath math="r_i" /> を <InlineMath math="1" /> が <InlineMath math="r_i + 1" /> 個の塊で表し、<InlineMath math="0" /> 1個で区切って順に並べる。最初に入力の左へ <InlineMath math="r_0" /> の塊 <InlineMath math="1 0" /> を書き足し、右へ未使用レジスタの塊を書き足して、この形を整える。</p>
                <p className="mt-2">命令 <InlineMath math="\mathrm{inc}(i, k)" /> では、区切りを数えながら第 <InlineMath math="i" /> の塊の末尾へ行き、そこから右の内容全体を1マス右へずらして空いたマスに <InlineMath math="1" /> を書き、左端へ戻る。ずらす操作は、直前に読んだ記号を状態に記憶しながら右へ進めばできる。命令 <InlineMath math="\mathrm{dec}(i, k, l)" /> では、第 <InlineMath math="i" /> の塊の長さが1なら命令 <InlineMath math="l" /> の状態群へ移る。2以上なら <InlineMath math="1" /> を1個消して右側を1マス左へ詰め、命令 <InlineMath math="k" /> の状態群へ移る。</p>
                <p className="mt-2">停止すべきときは、<InlineMath math="r_0" /> の塊以外を消し、<InlineMath math="1" /> を1個消して停止する。残る <InlineMath math="1" /> の個数は <InlineMath math="r_0" /> である。以上は有限個の状態と遷移で書ける。後半は前の定理と合わせて得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで、関数の作り方による定義から、機械による定義への一方向が示せました。逆向き、つまりチューリング機械で計算できる関数が部分再帰関数であることは、次の節で機械そのものを数に符号化して示します。</p>

            <ContentBox type="remark" title="変種によらない">
                <p>テープを複数本にする、2次元にする、記号を増やすといった変更をしても、計算できる関数の類は変わりません。どの変種も、1本のテープの機械で1ステップずつ模倣できるからです。定義の細部によらず同じ類が現れることは、この定義が自然であることの証拠とされます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の定理は、部分再帰関数という組み立ての定義が、機械という動作の定義の中に収まることを示しました。</p>

            <p className="leading-relaxed">この節で用意した2種類の機械は、次の節の符号化の対象になります。要点を整理します。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>チューリング機械は、有限の状態とテープ上の局所的な読み書きで計算を表す。</li>
                    <li>レジスタ機械は、すべての部分再帰関数を計算できる。</li>
                    <li>レジスタ機械はチューリング機械で模倣できるので、部分再帰関数はチューリング計算可能である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
